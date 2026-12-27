# El ajuar de Teresa · Guía de puesta en marcha

Una web app para el iPhone de tu madre: se instala como un icono más en la pantalla de inicio y guarda todo (datos y fotos) en Supabase, con copia de seguridad y acceso desde varios dispositivos.

Tiempo estimado: unos 20–30 minutos, una sola vez.

---

## 1. Crear la base de datos en Supabase (gratis)

1. Entra en <https://supabase.com> y regístrate (puedes usar **Continue with GitHub**).
2. Pulsa **New project**:
   - Nombre: `vajillas`
   - Contraseña de la base de datos: genera una y guárdala (no la necesitarás en la app).
   - Región: **West EU (Ireland)** o la más cercana.
   - Espera 1–2 minutos a que se cree.
3. En el menú izquierdo, abre **SQL Editor** → **New query**.
4. Copia todo el contenido de [supabase/esquema.sql](supabase/esquema.sql), pégalo y pulsa **Run**. Debe decir *Success*.

### Crear las cuentas (tu madre y tú)

5. Menú izquierdo → **Authentication** → **Users** → **Add user** → **Create new user**.
   - Pon el correo de tu madre y una contraseña fácil de recordar para ella.
   - Marca **Auto Confirm User**.
   - Repite para crear tu propia cuenta si quieres entrar tú también.

### Cerrar la puerta a desconocidos (importante)

6. **Authentication** → **Sign In / Providers** (o *Providers* → *Email*) → desactiva **Allow new users to sign up** y guarda.
   Así nadie más puede crearse una cuenta: solo las que creaste tú en el paso 5.

### Copiar las claves

7. **Project Settings** (engranaje) → **API** (o **Data API**):
   - Copia la **Project URL** (algo como `https://abcdefgh.supabase.co`).
   - Copia la clave **anon public** (empieza por `eyJ…` o `sb_publishable_…`).
8. Abre [config.js](config.js) y pégalas:

   ```js
   export const CONFIG = {
     SUPABASE_URL: 'https://abcdefgh.supabase.co',
     SUPABASE_ANON_KEY: 'eyJhbGciOi…',
   };
   ```

   > La clave *anon* es pública por diseño: lo que protege los datos es el inicio de sesión y las reglas del esquema. **Nunca** pongas aquí la clave `service_role`.

---

## 2. Publicar la web en GitHub Pages

1. En GitHub, crea un repositorio nuevo, por ejemplo `vajillas` (puede ser **público**; los datos y fotos no están en el repositorio, están en Supabase).
2. Sube el contenido de esta carpeta. Desde PowerShell, dentro de la carpeta:

   ```powershell
   git init
   ```
   ```powershell
   git add .
   ```
   ```powershell
   git commit -m "Primera versión"
   ```
   ```powershell
   git branch -M main
   ```
   ```powershell
   git remote add origin https://github.com/TU_USUARIO/vajillas.git
   ```
   ```powershell
   git push -u origin main
   ```

3. En el repositorio: **Settings** → **Pages** → *Source*: **Deploy from a branch** → Branch: `main`, carpeta `/ (root)` → **Save**.
4. En un minuto estará en `https://TU_USUARIO.github.io/vajillas/`. Ábrela en el ordenador y comprueba que puedes entrar con tu cuenta.

Para actualizar la app más adelante basta con `git add .`, `git commit -m "..."` y `git push`.

---

## 3. Instalarla en el iPhone de tu madre

1. En su iPhone, abre **Safari** (tiene que ser Safari) y ve a `https://TU_USUARIO.github.io/vajillas/`.
2. Pulsa el botón **Compartir** (cuadrado con flecha hacia arriba) → **Añadir a pantalla de inicio** → **Añadir**.
3. Abre la app desde el nuevo icono, «Ajuar», y entra con su correo y contraseña. **Solo tendrá que hacerlo una vez.**

> Importante: el inicio de sesión se hace dentro del icono instalado, no en Safari. Si entró antes en Safari, tendrá que volver a entrar una vez dentro de la app.

---

## Cómo se usa (para enseñárselo)

- **Colección** — todas sus piezas con foto. *Añadir una pieza*: hacer la foto, ponerle nombre, tocar qué es y su tamaño o clase (platos grandes o medianos, copas de agua o de vino…), cuántas hay, dónde está y los colores. El buscador encuentra por nombre, color, marca, tipo o lugar (por ejemplo: «azul copas»).
- **Mis vajillas** (dentro de Colección) — para juntar las piezas que van a juego. Se puede elegir la vajilla al registrar cada pieza, o crearla después y marcar todas sus piezas de una vez. Al apuntar una mesa, la vajilla entera se añade con un toque.
- **Mesas** — cada vez que monta una mesa: fotos, qué celebraba, fecha, quién vino y qué piezas usó (se eligen tocándolas). Desde cada pieza se ve en qué mesas la usó y cuándo fue la última vez.
- **Lugares** — muebles, armarios o cajas. Al tocar uno, ve todo lo que hay guardado ahí. Con **Cambio de armario** mueve de golpe lo que sale y lo que entra (por ejemplo, al acabar la Navidad); cada vajilla se marca entera con un toque. La app recuerda dónde estaba cada cosa, y en la ficha de la vajilla sale un botón para llevarla otra vez a ese sitio.

## Detalles técnicos

- Sin instalación ni compilación: HTML, CSS y JavaScript puros ([index.html](index.html), [estilos.css](estilos.css), [app.js](app.js)).
- Si `config.js` está vacío, la app funciona en **modo prueba** (datos solo en el navegador). Útil para probar cambios en local:
  `python -m http.server 8765` y abrir <http://localhost:8765>.
- Las fotos se reducen en el propio iPhone a 1600 px antes de subirse (unos 200–400 KB cada una) y se guarda además una miniatura de unos 50 KB para que las listas vayan rápidas. El plan gratis de Supabase da 1 GB de fotos (≈ 3.000 fotos) y 500 MB de base de datos.
- **Aviso del plan gratuito:** Supabase pausa los proyectos gratuitos tras 7 días **sin ningún uso**. Si tu madre la usa con regularidad no pasa nada; si se pausa, se reactiva con un clic desde el panel de Supabase sin perder datos.
- **Copia de seguridad automática en la nube:** cada noche, GitHub Actions copia los datos y todas las fotos al repositorio privado `guille514/vajillas-copias`. No depende de ningún ordenador y de paso mantiene activo el proyecto de Supabase. Si falla, GitHub avisa por correo. Necesita el secreto `SUPABASE_SECRET_KEY` en ese repositorio; los detalles están en su README.
- Los iconos se regeneran con `python herramientas/generar_iconos.py .`
