# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

«El ajuar de Teresa»: a PWA (installed from Safari on an iPhone) to catalogue tableware pieces, the tables set with them, storage places, a wish list and an inspiration board. UI text, code identifiers and docs are in Spanish; keep it that way. User-facing setup guide: `GUIA.md`.

## Commands

- Run locally: `python -m http.server 8765` → http://localhost:8765 (also defined in `.claude/launch.json` as `vajillas`).
- Add `?demo` to the URL to force test mode (data in `localStorage`) without touching the real Supabase data. Use this for any UI testing.
- Deploy: push to `main`; GitHub Pages serves the repo root. No build step, no package manager, no tests, no linter.
- Regenerate icons: `python herramientas/generar_iconos.py .`
- Instagram importer (Python + Pillow): `python importador/importar_instagram.py <export.zip> --prueba` (dry run; also `--solo-portada`, `--limite N`). See `importador/LEEME.md`.

## Architecture

- Plain HTML/CSS/ES modules: `index.html` (shell + CSP), `estilos.css`, `app.js` (everything), `config.js` (Supabase URL + publishable key — public by design; never put the `service_role`/secret key here).
- `app.js` has a storage abstraction: `crearBackend()` returns either `backendSupabase` or `backendLocal` with the same interface (`sesion`, `entrar`, `cargarTodo`, `guardar(tabla, fila)`, `borrar`, `subirFoto`, `urlsFotos`…). New data features must be implemented in **both** backends.
- Navigation: each history entry stores the previous route in `history.state.previa`. Use `sustituir(hash)`, `retroceder()` and `trasGuardar(b, hash)` instead of `location.replace`/`history.back()`; leaving a modified form asks first (`puedeSalir`).
- Icons are inline line SVGs in `ICONOS` (no emoji in the UI); planned tables (`esProxima`) don't count as uses (`usosDePieza`).
- Moving pieces: always set `ubicacion_id` through `moverPiezas` or with `anteriorAlMover`, so `ubicacion_anterior_id` keeps the previous place («Cambio de armario», `#/lugar/<id>/cambio`).
- All data is loaded once (in pages of 1000, `leerTabla`) into the global `estado` object; views are functions returning HTML strings, and `pintar()` is a hash router (`#/pieza/<id>/editar`, `#/mesa/planificar`, `#/ideas`…) that re-renders the whole screen. `borrador` holds the form being edited.
- Supabase: tables `ubicaciones`, `vajillas` (named groups of pieces, via `piezas.vajilla_id`; not the piece type «Vajilla completa»), `piezas`, `mesas`, `inspiraciones`, `deseos` and private storage bucket `fotos` (signed URLs last 24 h; the in-memory cache renews them after 20 h so they never expire on screen). Schema and RLS policies (any authenticated user, sign-ups disabled) live in `supabase/esquema.sql`; keep that file in sync with any migration.
- Photos are compressed in the browser to 1600 px JPEG before upload (`comprimir`), plus a 600 px thumbnail at `<ruta>_mini.jpg` (`rutaMini`). Only the full path is stored in `fotos`; add `data-mini` to an `<img data-foto>` in lists (it falls back to the full photo). The importer writes the same pair, and the backup copies only the full photos.
- Instagram import: imported posts become `mesas` with `revision = 'pendiente'`; the «Revisar» screen accepts or discards them, and discarded ones are emptied (photos included) after 2 days by `limpiarDescartadas`. Delete a mesa with `eliminarMesa`: for imported ones it keeps an empty row with its `origen_id` so re-running the importer doesn't bring it back.
- Seasonal theme: `ESTACION` (from date, or overridable via URL param) picks the colour palette.

## Constraints

- Strict CSP in `index.html`: scripts only from `self` and `cdn.jsdelivr.net`; data and images from the project's Supabase host; fonts from Google Fonts (`fonts.googleapis.com`, `fonts.gstatic.com`); no inline event handlers. If you add an external origin, update the CSP.
- `supabase-js` is loaded from jsDelivr at a pinned version on purpose; don't bump it unless asked.
- Nightly backup runs from GitHub Actions in the separate private repo `guille514/vajillas-copias` (reads with `SUPABASE_SECRET_KEY`); schema changes may need matching changes there.
