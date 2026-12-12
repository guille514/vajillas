"""
Copia de seguridad de «Mis Vajillas»: datos (JSON) y fotos.

Primera vez (pide correo y contraseña una sola vez; NO se guarda la contraseña):
    python herramientas/copia_seguridad.py --entrar

Después se ejecuta sola cada día (tarea programada de Windows) o a mano:
    python herramientas/copia_seguridad.py

Destino: OneDrive\\Copias Mis Vajillas (o Documentos si no hay OneDrive)
    datos\\AAAA-MM-DD.json   una foto fija diaria de todos los datos (se guardan las 60 últimas)
    fotos\\...               todas las fotos; solo se descargan las nuevas
De paso mantiene activo el proyecto de Supabase (el plan gratuito se pausa tras 7 días sin uso).
"""
import getpass, json, os, re, sys, time, traceback
from datetime import datetime
from pathlib import Path
from urllib import request, error, parse

RAIZ = Path(__file__).resolve().parent.parent
SESION = Path.home() / ".mis-vajillas" / "sesion.json"
DESTINO = Path(os.environ.get("OneDrive") or Path.home() / "Documents") / "Copias Mis Vajillas"
TABLAS = ["ubicaciones", "piezas", "mesas", "inspiraciones", "deseos"]
CONSERVAR = 60


def leer_config():
    txt = (RAIZ / "config.js").read_text(encoding="utf-8")
    return (re.search(r"SUPABASE_URL:\s*'([^']+)'", txt).group(1).rstrip("/"),
            re.search(r"SUPABASE_ANON_KEY:\s*'([^']+)'", txt).group(1))


URL, CLAVE = leer_config()


def pedir(metodo, ruta, cuerpo=None, token=None, cabeceras=None, crudo=False):
    h = {"apikey": CLAVE, **(cabeceras or {})}
    if token:
        h["Authorization"] = f"Bearer {token}"
    if cuerpo is not None:
        cuerpo = json.dumps(cuerpo).encode()
        h["Content-Type"] = "application/json"
    req = request.Request(URL + ruta, data=cuerpo, headers=h, method=metodo)
    try:
        with request.urlopen(req, timeout=120) as r:
            datos = r.read()
            return datos if crudo else (json.loads(datos) if datos else None)
    except error.HTTPError as e:
        raise RuntimeError(f"{metodo} {ruta} → {e.code}: {e.read().decode(errors='replace')[:300]}")


def guardar_sesion(datos):
    SESION.parent.mkdir(parents=True, exist_ok=True)
    SESION.write_text(json.dumps({"refresh_token": datos["refresh_token"]}), encoding="utf-8")


def entrar():
    print("Entra con tu cuenta de Mis Vajillas (solo esta vez):")
    email = input("  Correo: ").strip()
    datos = pedir("POST", "/auth/v1/token?grant_type=password",
                  {"email": email, "password": getpass.getpass("  Contraseña (no se ve al escribir): ")})
    guardar_sesion(datos)
    print("Sesión guardada. Ya puedes hacer copias sin volver a escribir la contraseña.")


def token_actual():
    if not SESION.exists():
        raise RuntimeError("Falta iniciar sesión: ejecuta  python herramientas/copia_seguridad.py --entrar")
    refresco = json.loads(SESION.read_text(encoding="utf-8"))["refresh_token"]
    datos = pedir("POST", "/auth/v1/token?grant_type=refresh_token", {"refresh_token": refresco})
    guardar_sesion(datos)  # Supabase cambia el token de renovación en cada uso
    return datos["access_token"]


def leer_tabla(tabla, token):
    filas, desde = [], 0
    while True:
        lote = pedir("GET", f"/rest/v1/{tabla}?select=*&order=created_at", token=token,
                     cabeceras={"Range": f"{desde}-{desde + 999}"})
        filas += lote
        if len(lote) < 1000:
            return filas
        desde += 1000


def copia():
    token = token_actual()
    datos = {"fecha_copia": datetime.now().isoformat(timespec="seconds")}
    for t in TABLAS:
        try:
            datos[t] = leer_tabla(t, token)
        except RuntimeError as e:
            if "42P01" in str(e) or "does not exist" in str(e):  # tabla aún no creada
                datos[t] = []
            else:
                raise
    carpeta_datos = DESTINO / "datos"
    carpeta_datos.mkdir(parents=True, exist_ok=True)
    (carpeta_datos / f"{datetime.now():%Y-%m-%d}.json").write_text(
        json.dumps(datos, ensure_ascii=False, indent=1), encoding="utf-8")
    for viejo in sorted(carpeta_datos.glob("*.json"))[:-CONSERVAR]:
        viejo.unlink()

    rutas = {f for t in TABLAS for fila in datos[t] for f in (fila.get("fotos") or [])}
    nuevas = 0
    for ruta in sorted(rutas):
        local = DESTINO / "fotos" / Path(*ruta.split("/"))
        if local.exists():
            continue
        local.parent.mkdir(parents=True, exist_ok=True)
        contenido = pedir("GET", "/storage/v1/object/authenticated/fotos/" + parse.quote(ruta), token=token, crudo=True)
        local.write_bytes(contenido)
        nuevas += 1
    resumen = (f"{datetime.now():%d/%m/%Y %H:%M}  OK · {len(datos['piezas'])} piezas, {len(datos['mesas'])} mesas, "
               f"{len(rutas)} fotos ({nuevas} nuevas)")
    return resumen


def main():
    if "--entrar" in sys.argv:
        return entrar()
    DESTINO.mkdir(parents=True, exist_ok=True)
    registro, error_txt = DESTINO / "registro.txt", DESTINO / "ULTIMO_ERROR.txt"
    try:
        resumen = copia()
        error_txt.unlink(missing_ok=True)
    except Exception as e:
        resumen = f"{datetime.now():%d/%m/%Y %H:%M}  ERROR · {e}"
        error_txt.write_text(resumen + "\n\n" + traceback.format_exc(), encoding="utf-8")
    with registro.open("a", encoding="utf-8") as f:
        f.write(resumen + "\n")
    print(resumen)
    print(f"Copia en: {DESTINO}")


if __name__ == "__main__":
    main()
