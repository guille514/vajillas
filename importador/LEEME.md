# Importar las publicaciones antiguas de Instagram

Cada publicación entra en la app como una mesa **por revisar**. En la pestaña *Mesas* le aparecerá un aviso amarillo, «N publicaciones de Instagram por revisar». Desde ahí va decidiendo, una a una:

- **Sí, es una mesa** → pasa a *Mis mesas*, marcada como publicada. Puede cambiarle el nombre y, si quiere, apuntar las piezas que usó.
- **No es una mesa** → se descarta. A los 2 días se borran su texto y sus fotos, y no vuelve a aparecer aunque se repita la importación. Hay un botón *Deshacer*.
- **Decidir más tarde** → la pasa al final de la cola.

Las publicaciones cuyo texto habla de mesa, vajilla, Navidad, cena… salen primero.

## 1. Pedir la descarga a Instagram (desde su cuenta)

En la app de Instagram de su iPhone:

1. **Perfil** → menú **☰** → **Centro de cuentas**.
2. **Tu información y permisos** → **Descargar tu información** → **Descargar o transferir información**.
3. Elegir su cuenta de Instagram → **Parte de tu información** → marcar solo **Publicaciones** → **Siguiente**.
4. **Descargar en el dispositivo** y elegir:
   - Intervalo de fechas: **Desde el principio**
   - Formato: **JSON** ← importante
   - Calidad del contenido multimedia: **Alta**
5. **Crear archivos**. Instagram avisa por correo o notificación cuando está lista, normalmente en unas horas. Hay unos días para bajarla.

Los nombres de los menús pueden cambiar un poco según la versión de Instagram.

Descarga el `.zip` en el ordenador. No hace falta descomprimirlo.

## 2. Ensayo (no sube nada)

```powershell
python importador/importar_instagram.py "C:\ruta\al\instagram-descarga.zip" --prueba
```

Dice cuántas publicaciones y fotos hay, cuánto espacio ocuparán y cómo quedarán los títulos.

## 3. Importar

```powershell
python importador/importar_instagram.py "C:\ruta\al\instagram-descarga.zip"
```

Te pedirá el correo y la contraseña de una cuenta de El ajuar de Teresa (la tuya vale). Con unas 600 publicaciones tarda unos 10–20 minutos.

- Si se corta o da algún error, **vuelve a ejecutar el mismo comando**: salta lo ya importado (también lo que ella descartó o borró) y reintenta el resto.
- `--solo-portada` sube solo la primera foto de cada publicación, si quieres ahorrar espacio.
- `--limite 20` importa solo las 20 más recientes, para hacer una prueba real pequeña.

Requisito: Python con Pillow (`python -m pip install pillow`).

Los vídeos no se importan, solo las fotos. Una publicación que solo tenga vídeo entra con su texto y su fecha, pero sin imagen.
