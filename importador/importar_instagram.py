"""
Importa las publicaciones de una descarga de datos de Instagram a «El ajuar de Teresa».

Cada publicación se convierte en una mesa «por revisar»: en la app aparece un aviso
para que decida, una a una, cuáles son mesas y cuáles no.

Uso:
    python importador/importar_instagram.py RUTA_DESCARGA [--prueba] [--solo-portada] [--limite N]

    RUTA_DESCARGA  carpeta descomprimida o el .zip que envía Instagram
    --prueba       no sube nada: solo cuenta publicaciones, fotos y espacio aproximado
    --solo-portada sube solo la primera foto de cada publicación
    --limite N     importa solo las N publicaciones más recientes (para probar)

Se puede ejecutar varias veces: las publicaciones ya importadas se saltan.
Necesita Pillow:  python -m pip install pillow
"""
import argparse, getpass, hashlib, io, json, re, sys, tempfile, time, unicodedata, uuid, zipfile
from datetime import datetime
from pathlib import Path
from urllib import request, error, parse

try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Falta Pillow. Instálalo con:  python -m pip install pillow")

RAIZ = Path(__file__).resolve().parent.parent
LADO_MAX, CALIDAD = 1600, 80          # igual que las fotos que se suben desde la app
LADO_MINI, CALIDAD_MINI = 600, 70     # miniatura para las listas (ruta_mini.jpg)
EXT_FOTO = {".jpg", ".jpeg", ".png", ".webp", ".heic", ".gif"}

PALABRAS_MESA = [  # cuantas más aparezcan en el texto, antes sale en la revisión
    "mesa", "mesas", "vajilla", "plato", "platos", "bajoplato", "copa", "copas", "vaso", "mantel",
    "manteleria", "servilleta", "servilleteros", "cuberteria", "cubiertos", "centro de mesa", "porcelana",
    "loza", "ceramica", "cristaleria", "candelabro", "velas", "flores", "invitados", "comida", "cena",
    "almuerzo", "desayuno", "merienda", "brunch", "aperitivo", "navidad", "nochebuena", "nochevieja",
    "reyes", "cumpleanos", "aniversario", "celebracion", "pascua", "tablescape", "tablesetting",
    "tabledecor", "mesapuesta", "mesabonita", "decoraciondemesa", "mesasbonitas", "tablescapes",
]


# ---------------------------------------------------------------- lectura de la descarga
def arreglar_texto(s):
    """Instagram guarda el texto UTF-8 mal codificado (Ã± en vez de ñ). Lo corrige."""
    if not s:
        return ""
    try:
        return s.encode("latin-1").decode("utf-8")
    except (UnicodeEncodeError, UnicodeDecodeError):
        return s


def abrir_descarga(ruta):
    ruta = Path(ruta)
    if ruta.is_file() and ruta.suffix.lower() == ".zip":
        destino = Path(tempfile.mkdtemp(prefix="instagram_"))
        print(f"Descomprimiendo {ruta.name}…")
        with zipfile.ZipFile(ruta) as z:
            z.extractall(destino)
        return destino
    if ruta.is_dir():
        return ruta
    sys.exit(f"No encuentro la descarga en: {ruta}")


def leer_publicaciones(raiz):
    archivos = sorted(raiz.rglob("posts_*.json")) or sorted(raiz.rglob("posts.json"))
    if not archivos:
        sys.exit("No encuentro el archivo de publicaciones (posts_1.json). "
                 "¿Pediste la descarga en formato JSON e incluiste «Contenido / Publicaciones»?")
    publicaciones = []
    for arch in archivos:
        datos = json.loads(arch.read_text(encoding="utf-8"))
        if isinstance(datos, dict):  # formatos antiguos
            datos = datos.get("photos") or datos.get("media") or next(iter(datos.values()), [])
        for p in datos:
            medios = p.get("media") or ([p] if p.get("uri") else [])
            if not medios:
                continue
            ts = p.get("creation_timestamp") or medios[0].get("creation_timestamp") or 0
            texto = arreglar_texto(p.get("title") or medios[0].get("title") or "")
            fotos = []
            for m in medios:
                uri = m.get("uri", "")
                f = (raiz / uri) if uri else None
                if f and f.suffix.lower() in EXT_FOTO:
                    if not f.exists():  # a veces la ruta es relativa a otra carpeta
                        candidatos = list(raiz.rglob(Path(uri).name))
                        f = candidatos[0] if candidatos else None
                    if f:
                        fotos.append(f)
            huella = hashlib.sha1(f"{ts}|{medios[0].get('uri', '')}".encode()).hexdigest()[:16]
            publicaciones.append({"id": "ig:" + huella, "ts": ts, "texto": texto, "fotos": fotos})
    publicaciones.sort(key=lambda p: p["ts"], reverse=True)
    return publicaciones


# ---------------------------------------------------------------- preparación
def normal(s):
    return "".join(c for c in unicodedata.normalize("NFD", s.lower()) if unicodedata.category(c) != "Mn")


def relevancia(texto):
    t = normal(texto)
    return sum(t.count(p) for p in PALABRAS_MESA)


def titulo_de(texto, fecha):
    linea = next((l.strip() for l in texto.splitlines() if re.sub(r"[#@]\S+", "", l).strip()), "")
    linea = re.sub(r"[#@]\S+", "", linea).strip(" .-·|")
    if not linea:
        return f"Publicación del {fecha.day} de {MESES[fecha.month - 1]} de {fecha.year}"
    if len(linea) > 70:
        linea = linea[:70].rsplit(" ", 1)[0] + "…"
    return linea


MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
         "agosto", "septiembre", "octubre", "noviembre", "diciembre"]


def comprimir(ruta, lado=LADO_MAX, calidad=CALIDAD):
    with Image.open(ruta) as img:
        img = ImageOps.exif_transpose(img).convert("RGB")
        img.thumbnail((lado, lado))
        buf = io.BytesIO()
        img.save(buf, "JPEG", quality=calidad, optimize=True)
        return buf.getvalue()


# ---------------------------------------------------------------- Supabase
def leer_config():
    import os
    if os.environ.get("VAJILLAS_URL_PRUEBAS"):  # solo para pruebas con un servidor simulado
        return os.environ["VAJILLAS_URL_PRUEBAS"].rstrip("/"), "clave-de-pruebas"
    txt = (RAIZ / "config.js").read_text(encoding="utf-8")
    url = re.search(r"SUPABASE_URL:\s*'([^']+)'", txt)
    clave = re.search(r"SUPABASE_ANON_KEY:\s*'([^']+)'", txt)
    if not (url and clave):
        sys.exit("config.js no tiene la dirección y la clave de Supabase.")
    return url.group(1).rstrip("/"), clave.group(1)


class Supabase:
    def __init__(self, url, clave):
        self.url, self.clave, self.token, self.refresco, self.caduca = url, clave, None, None, 0

    def _pedir(self, metodo, ruta, cuerpo=None, cabeceras=None, autenticado=True):
        if autenticado and time.time() > self.caduca - 120:
            self._renovar()
        h = {"apikey": self.clave, **(cabeceras or {})}
        if autenticado:
            h["Authorization"] = f"Bearer {self.token}"
        if isinstance(cuerpo, (dict, list)):
            cuerpo = json.dumps(cuerpo).encode()
            h.setdefault("Content-Type", "application/json")
        req = request.Request(self.url + ruta, data=cuerpo, headers=h, method=metodo)
        try:
            with request.urlopen(req, timeout=120) as r:
                datos = r.read()
                return json.loads(datos) if datos else None
        except error.HTTPError as e:
            raise RuntimeError(f"{metodo} {ruta} → {e.code}: {e.read().decode(errors='replace')[:300]}")

    def _sesion(self, datos):
        self.token, self.refresco = datos["access_token"], datos["refresh_token"]
        self.caduca = time.time() + datos.get("expires_in", 3600)

    def entrar(self, email, clave):
        self._sesion(self._pedir("POST", "/auth/v1/token?grant_type=password",
                                 {"email": email, "password": clave}, autenticado=False))

    def _renovar(self):
        self._sesion(self._pedir("POST", "/auth/v1/token?grant_type=refresh_token",
                                 {"refresh_token": self.refresco}, autenticado=False))

    def ya_importadas(self):
        ids, desde = set(), 0
        while True:
            filas = self._pedir("GET", "/rest/v1/mesas?select=origen_id&origen_id=not.is.null&order=id",
                                cabeceras={"Range": f"{desde}-{desde + 999}"})
            ids.update(f["origen_id"] for f in filas)
            if len(filas) < 1000:
                return ids
            desde += 1000

    def subir_foto(self, archivo, carpeta):
        base = f"instagram/{carpeta}/{uuid.uuid4()}"
        for ruta, datos in ((base + ".jpg", comprimir(archivo)),
                            (base + "_mini.jpg", comprimir(archivo, LADO_MINI, CALIDAD_MINI))):
            self._pedir("POST", "/storage/v1/object/fotos/" + parse.quote(ruta), datos,
                        {"Content-Type": "image/jpeg"})
        return base + ".jpg"

    def crear_mesa(self, fila):
        self._pedir("POST", "/rest/v1/mesas", fila, {"Prefer": "return=minimal"})


def fotos_txt(n):
    return "1 foto" if n == 1 else f"{n} fotos"


# ---------------------------------------------------------------- programa
def main():
    ap = argparse.ArgumentParser(description="Importa publicaciones de Instagram a El ajuar de Teresa.")
    ap.add_argument("descarga")
    ap.add_argument("--prueba", action="store_true")
    ap.add_argument("--solo-portada", action="store_true")
    ap.add_argument("--limite", type=int)
    args = ap.parse_args()

    pubs = leer_publicaciones(abrir_descarga(args.descarga))
    if args.limite:
        pubs = pubs[: args.limite]
    for p in pubs:
        if args.solo_portada:
            p["fotos"] = p["fotos"][:1]
    n_fotos = sum(len(p["fotos"]) for p in pubs)
    probables = sum(1 for p in pubs if relevancia(p["texto"]) > 0)
    print(f"\n{len(pubs)} publicaciones · {n_fotos} fotos · {probables} parecen de mesas por su texto")

    if args.prueba:
        muestra = [f for p in pubs for f in p["fotos"]][:25]
        if muestra:
            media = sum(len(comprimir(f)) + len(comprimir(f, LADO_MINI, CALIDAD_MINI)) for f in muestra) / len(muestra)
            print(f"Espacio aproximado tras reducir las fotos: {media * n_fotos / 1e6:.1f} MB "
                  f"(de 1.000 MB del plan gratuito)")
        print("\nEjemplos de cómo quedarán (las más probables primero):")
        for p in sorted(pubs, key=lambda p: -relevancia(p["texto"]))[:5]:
            f = datetime.fromtimestamp(p["ts"])
            print(f"  · {f:%d/%m/%Y}  «{titulo_de(p['texto'], f)}»  ({fotos_txt(len(p['fotos']))})")
        print("\nModo prueba: no se ha subido nada.")
        return

    sb = Supabase(*leer_config())
    print("\nEntra con tu cuenta de El ajuar de Teresa:")
    email = input("  Correo: ").strip()
    sb.entrar(email, getpass.getpass("  Contraseña (no se ve al escribir): "))
    hechas = sb.ya_importadas()
    pendientes = [p for p in pubs if p["id"] not in hechas]
    print(f"\n{len(pubs) - len(pendientes)} ya estaban importadas. Importando {len(pendientes)}…\n")

    errores = 0
    for i, p in enumerate(pendientes, 1):
        fecha = datetime.fromtimestamp(p["ts"])
        try:
            rutas = [sb.subir_foto(f, fecha.year) for f in p["fotos"]]
            sb.crear_mesa({
                "titulo": titulo_de(p["texto"], fecha), "fecha": fecha.date().isoformat(),
                "notas": p["texto"] or None, "fotos": rutas,
                "publicada_at": fecha.date().isoformat(), "revision": "pendiente",
                "relevancia": relevancia(p["texto"]), "origen_id": p["id"],
            })
            print(f"  [{i}/{len(pendientes)}] {fecha:%d/%m/%Y} · {fotos_txt(len(rutas))}")
        except Exception as e:  # sigue con las demás; al repetir se reintentan solo las que fallaron
            errores += 1
            print(f"  [{i}/{len(pendientes)}] ERROR: {e}")
    print(f"\nTerminado: {len(pendientes) - errores} importadas, {errores} con error."
          + ("  Vuelve a ejecutar el mismo comando para reintentar las que fallaron." if errores else ""))


if __name__ == "__main__":
    main()
