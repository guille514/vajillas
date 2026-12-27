import { CONFIG } from './config.js';

// =====================================================================
//  Estación del año: cambia los colores de la app
//  (para probar una concreta: ?estacion=primavera)
// =====================================================================
const ESTACIONES = { navidad: 'Navidad', invierno: 'Invierno', primavera: 'Primavera', verano: 'Verano', otono: 'Otoño' };
function estacionDe(d = new Date()) {
  const md = (d.getMonth() + 1) * 100 + d.getDate();
  if (md >= 1201 || md <= 106) return 'navidad';
  if (md < 320) return 'invierno';
  if (md < 621) return 'primavera';
  if (md < 923) return 'verano';
  return 'otono';
}
const pedida = new URLSearchParams(location.search).get('estacion');
const ESTACION = pedida in ESTACIONES ? pedida : estacionDe();
document.documentElement.dataset.estacion = ESTACION;

// =====================================================================
//  Catálogos
// =====================================================================
// Iconos de línea: heredan el color y el tamaño del texto que los rodea
const svg = cuerpo => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${cuerpo}</svg>`;
const trazo = d => svg(`<path d="${d}"/>`);
const ICONOS = {
  cambio: trazo('M4 8h15l-4-4M20 16H5l4 4'),
  // Navegación
  plato: svg('<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5.5"/>'),
  mesa: svg('<circle cx="12" cy="12" r="5.5"/><path d="M3 4v5a1.5 1.5 0 0 0 3 0V4M4.5 9v11M19.5 4c-1.4 1.2-2 3-2 5.5V12h2v8"/>'),
  idea: trazo('M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z'),
  casa: trazo('M4 10.5 12 4l8 6.5V20H4zM4 14h16M12 14v6'),
  // Tipos de pieza
  vajilla: trazo('M3 7h18c-1 2.5-3 3.5-5 3.500H8C6 10.5 4 9.5 3 7zM5 12c.8 2 2.2 2.8 4 2.800h6c1.8 0 3.2-.8 4-2.800M5 16.200c.8 2 2.2 2.8 4 2.800h6c1.8 0 3.2-.8 4-2.8'),
  cuenco: trazo('M3 10h18c0 4-2.5 7-6 8v2H9v-2c-3.5-1-6-4-6-8z'),
  tarta: trazo('M4 12 17 6c2 .8 3 2.5 3 4.500V19H4zM4 12h16M4 15.500h16'),
  bajoplato: svg('<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="7"/>'),
  fuente: svg('<ellipse cx="12" cy="12" rx="10" ry="6.5"/><ellipse cx="12" cy="12" rx="6.5" ry="3.5"/>'),
  sopera: trazo('M4 11h16c0 3.5-2 6-5 7v1.500H9V18c-3-1-5-3.5-5-7zM5.5 11c.5-3 3-5 6.5-5s6 2 6.5 5M12 6V4M4 13H2.500M20 13h1.5'),
  taza: trazo('M5 7h12v5.500a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 8.500h1.300a2.3 2.3 0 0 1 0 4.600H17M4 20.500h14'),
  copa: trazo('M7.5 3h9l.5 5a5 5 0 0 1-10 0zM7.2 7.500h9.600M12 13v7.500M8.5 20.500h7'),
  vaso: trazo('M6.5 4h11l-1.3 16H7.800zM7 9.500h10'),
  cubiertos: trazo('M5.5 3v5a2.3 2.3 0 0 0 4.6 0V3M7.8 3v18M17 13h-2.700c0-5 .5-8 2.7-10v18'),
  mantel: trazo('M3 6.500h18M4 6.500V18l2.7-2 2.6 2 2.7-2 2.7 2 2.6-2 2.7 2V6.5'),
  servilleta: trazo('M12 18.5 3.5 8c2-2.2 5.2-3.5 8.5-3.5s6.5 1.3 8.5 3.5zM12 18.5 8.5 5M12 18.5 15.5 5M9 20.5h6'),
  servilletero: trazo('M9.5 10 5 4h14l-4.5 6M9.5 14 5 20h14l-4.5-6M9 10h6a2 2 0 0 1 0 4H9a2 2 0 0 1 0-4z'),
  flores: svg('<circle cx="12" cy="6" r="2.8"/><path d="M12 8.800V14M8 14h8l-1 6.500H9zM12 12.500c-2.5 0-4-1.5-4.5-3.500M12 12.500c2.5 0 4-1.5 4.5-3.5"/>'),
  vela: trazo('M9.5 10h5v10.500h-5zM12 10V8M12 2.500c1.5 1.7 2 2.7 2 3.600a2 2 0 0 1-4 0c0-.9.5-1.9 2-3.600zM6.5 20.500h11'),
  jarra: trazo('M7 4h9l-1 5c1.8 1.5 2.5 3.2 2.5 5.5 0 3-1.5 6-1.5 6H7s-1.5-3-1.5-6c0-2.3.7-4 2.5-5.500zM15.6 6.500c3 0 4.7 1.3 4.7 4 0 2.3-1.2 3.8-2.9 4.3'),
  platito: svg('<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3.8"/>'),
  bol: trazo('M4 10h16c0 3.8-1.800 6.300-5 7.500v2H9v-2c-3.200-1.200-5-3.700-5-7.500zM9.500 7c0-1.500 1-1.500 1-3M13.500 7c0-1.500 1-1.500 1-3'),
  salsera: trazo('M3 7.500c2 0 3.200.8 4 2.500h9c0 4-2 6.500-5 6.500S5.800 14 5.300 11zM16 10c2.800-1.800 5-.3 4.200 1.700-.7 1.700-2.700 2-4.700 1.900M11 16.500v3M7.500 19.500h7'),
  cafetera: trazo('M8 8.500h8L17.500 20h-11zM9 8.500 10 6h4l1 2.500M12 6V4M16.500 11.500c3 0 4 1.800 3.200 3.900-.5 1.200-1.400 1.600-2.700 1.600M7.500 12.500 4 10'),
  brillo: trazo('M12 3.500c.8 5 2.7 7 8 8.5-5.3 1.5-7.2 3.5-8 8.5-.8-5-2.7-7-8-8.5 5.3-1.5 7.2-3.5 8-8.500z'),
  // Avisos y secciones
  calendario: trazo('M4 6h16v14H4zM4 10.500h16M8 3.500V7.500M16 3.500V7.5'),
  camara: svg('<path d="M3.5 8h4l1.5-2.500h6L16.5 8h4v11h-17z"/><circle cx="12" cy="13" r="3.5"/>'),
  bolsa: trazo('M5 8h14l1 12.500H4zM8.5 10.500V7a3.5 3.5 0 0 1 7 0v3.5'),
  aviso: trazo('M12 4 2.8 20h18.400zM12 10v4.500M12 17.300v.1'),
  lupa: trazo('M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.3 15.3 20.5 20.5'),
  hecho: svg('<circle cx="12" cy="12" r="9"/><path d="m7.8 12.3 2.9 2.9 5.6-6"/>'),
  bandeja: trazo('M4 13v6.500h16V13M4 13h4.500l1 2.500h5l1-2.500H20M12 3.500V11M8.8 8l3.2 3.200L15.2 8'),
  estrella: trazo('m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.900L12 16.900l-5.2 2.8 1-5.900L3.5 9.700l5.9-.8z'),
  luna: trazo('M19.5 14.500A8 8 0 1 1 9.5 4.500a6.5 6.5 0 0 0 10 10z'),
  duda: svg('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.500a2.5 2.5 0 1 1 3.7 2.200c-.8.4-1.2.9-1.2 1.800M12 16.500v.1"/>'),
  reloj: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'),
  sinred: trazo('M3 9.500a13 13 0 0 1 18 0M6 13a8.7 8.7 0 0 1 12 0M9 16.300a4.3 4.3 0 0 1 6 0M12 19.500v.1M4.5 3.500l15 17'),
};

const TIPOS = [
  ['Vajilla completa', 'vajilla'], ['Platos llanos', 'plato'], ['Platos hondos', 'cuenco'], ['Platos de postre', 'tarta'],
  ['Platos de pan', 'platito'], ['Cuencos y boles', 'bol'],
  ['Bajoplatos', 'bajoplato'], ['Fuentes y bandejas', 'fuente'], ['Soperas', 'sopera'],
  ['Salseras y complementos', 'salsera'], ['Tazas y café', 'taza'], ['Cafeteras y teteras', 'cafetera'],
  ['Copas', 'copa'], ['Vasos', 'vaso'], ['Cubertería', 'cubiertos'], ['Mantelerías', 'mantel'],
  ['Servilletas', 'servilleta'], ['Servilleteros', 'servilletero'], ['Centros de mesa', 'flores'], ['Velas y candelabros', 'vela'],
  ['Jarras', 'jarra'], ['Otros', 'brillo'],
];
// Tamaño o clase dentro de cada tipo (se guarda en `subtipo`); la segunda parte es solo una ayuda
const SUBTIPOS = {
  'Platos llanos': [['Grandes', '28 cm o más'], ['Normales', '25–27 cm'], ['Medianos', '22–24 cm'], ['Pequeños', 'menos de 22 cm']],
  'Platos hondos': [['Soperos'], ['De pasta', 'anchos'], ['Pequeños']],
  'Platos de postre': [['De postre', '19–21 cm'], ['De ensalada'], ['De merienda'], ['De fruta']],
  'Cuencos y boles': [['De consomé'], ['De desayuno'], ['De ensalada'], ['De arroz'], ['De aperitivo']],
  'Fuentes y bandejas': [['Ovaladas'], ['Redondas'], ['Rectangulares'], ['Hondas'], ['Ensaladeras'], ['Rabaneras', 'aperitivo'], ['Para tarta'], ['Queseras'], ['De horno'], ['Bandejas']],
  'Soperas': [['Con tapa'], ['Legumbreras']],
  'Salseras y complementos': [['Salseras'], ['Saleros y pimenteros'], ['Vinagreras'], ['Mantequilleras'], ['Hueveras'], ['Reposacubiertos'], ['Paneras']],
  'Tazas y café': [['Café solo'], ['Café con leche'], ['Desayuno'], ['Té'], ['Consomé'], ['Chocolate']],
  'Cafeteras y teteras': [['Cafeteras'], ['Teteras'], ['Lecheras'], ['Azucareros'], ['Juego completo']],
  'Copas': [['Agua'], ['Vino tinto'], ['Vino blanco'], ['Cava', 'alargadas'], ['Champán', 'abiertas'], ['Cóctel'], ['Licor'], ['Coñac'], ['Helado o postre']],
  'Vasos': [['Agua'], ['Vino'], ['Refresco', 'altos'], ['Whisky', 'bajos'], ['Chupito']],
  'Cubertería': [['Completa'], ['De mesa'], ['De postre'], ['De pescado'], ['De carne'], ['De café'], ['De servir']],
  'Mantelerías': [['Manteles'], ['Con servilletas'], ['Caminos de mesa'], ['Individuales']],
  'Servilletas': [['De comida'], ['De merienda'], ['De cóctel']],
  'Centros de mesa': [['Jarrones'], ['Fruteros'], ['Figuras']],
  'Velas y candelabros': [['Candelabros'], ['Portavelas'], ['Velas']],
  'Jarras': [['Agua'], ['Vino', 'decantador'], ['Cubiteras']],
};
const ICONO_TIPO = Object.fromEntries(TIPOS.map(([t, i]) => [t, ICONOS[i]]));
const COLORES = [
  ['Blanco', '#ffffff'], ['Crema', '#f3e9d2'], ['Azul', '#2f5d9e'], ['Verde', '#4a7c59'],
  ['Rojo', '#b3261e'], ['Rosa', '#e8a0b4'], ['Amarillo', '#e9c46a'], ['Naranja', '#e07a3f'],
  ['Morado', '#7b4e9b'], ['Marrón', '#7a5232'], ['Negro', '#1f1f1f'], ['Gris', '#9a9a9a'],
  ['Dorado', 'linear-gradient(135deg,#f6e27a,#b8860b)'], ['Plateado', 'linear-gradient(135deg,#f2f2f2,#9ea3a8)'],
  ['Transparente', 'linear-gradient(135deg,#ffffff,#dbe8ee)'], ['Multicolor', 'conic-gradient(#e63946,#f4a261,#e9c46a,#2a9d8f,#457b9d,#e63946)'],
];
const FONDO_COLOR = Object.fromEntries(COLORES);

// =====================================================================
//  Almacenamiento: Supabase (real) o navegador (modo prueba)
// =====================================================================
// Junto a cada foto se guarda una miniatura para las listas: 2026/abc.jpg → 2026/abc_mini.jpg
const rutaMini = ruta => ruta.replace(/\.jpg$/, '') + '_mini.jpg';

function backendSupabase(sb) {
  const cacheUrls = new Map();   // ruta → { url, hasta }: los enlaces duran 24 h, se renuevan a las 20
  const comprobar = ({ data, error }) => { if (error) throw error; return data; };
  // La API devuelve como mucho 1.000 filas por petición: se piden por tandas hasta tenerlas todas
  async function leerTabla(tabla, columna, opciones) {
    const filas = [];
    for (;;) {
      const r = await sb.from(tabla).select('*', { count: 'exact' }).order(columna, opciones).order('id')
        .range(filas.length, filas.length + 999);
      const lote = comprobar(r);
      filas.push(...lote);
      if (!lote.length || filas.length >= r.count) return filas;
    }
  }
  return {
    demo: false,
    async sesion() {
      const { data, error } = await sb.auth.getSession();
      if (!data.session && error && esFalloDeRed(error)) throw error;   // la sesión sigue guardada: es que no hay conexión
      return data.session;
    },
    async entrar(email, clave) { comprobar(await sb.auth.signInWithPassword({ email, password: clave })); },
    async salir() { await sb.auth.signOut(); },
    async cargarTodo() {
      const recientes = { ascending: false };
      const [ubicaciones, vajillas, piezas, mesas, inspiraciones, deseos] = await Promise.all([
        leerTabla('ubicaciones', 'nombre'),
        leerTabla('vajillas', 'nombre'),
        leerTabla('piezas', 'created_at', recientes),
        leerTabla('mesas', 'fecha', { ascending: false, nullsFirst: false }),
        leerTabla('inspiraciones', 'created_at', recientes),
        leerTabla('deseos', 'created_at', recientes),
      ]);
      return { ubicaciones, vajillas, piezas, mesas, inspiraciones, deseos };
    },
    async guardar(tabla, fila) {
      const { id, ...datos } = fila;
      const q = id ? sb.from(tabla).update(datos).eq('id', id) : sb.from(tabla).insert(datos);
      return comprobar(await q.select().single());
    },
    // El mismo cambio en muchas filas a la vez, por tandas para no pasarse del largo de la dirección
    async guardarVarias(tabla, ids, datos) {
      const filas = [];
      for (let i = 0; i < ids.length; i += 100) {
        filas.push(...comprobar(await sb.from(tabla).update(datos).in('id', ids.slice(i, i + 100)).select()));
      }
      return filas;
    },
    async borrar(tabla, id) { comprobar(await sb.from(tabla).delete().eq('id', id)); },
    async subirFoto(blob, mini) {
      const ruta = `${new Date().getFullYear()}/${crypto.randomUUID()}.jpg`;
      comprobar(await sb.storage.from('fotos').upload(ruta, blob, { contentType: 'image/jpeg' }));
      // Si la miniatura fallara no pasa nada: en las listas se usará la foto grande
      const { error } = await sb.storage.from('fotos').upload(rutaMini(ruta), mini, { contentType: 'image/jpeg' });
      if (error) console.warn('Sin miniatura', error);
      return ruta;
    },
    async borrarFotos(rutas) {
      if (rutas.length) comprobar(await sb.storage.from('fotos').remove(rutas.flatMap(r => [r, rutaMini(r)])));
    },
    async urlsFotos(rutas) {
      const faltan = [...new Set(rutas)].filter(r => !(cacheUrls.get(r)?.hasta > Date.now()));
      for (let i = 0; i < faltan.length; i += 200) {
        const datos = comprobar(await sb.storage.from('fotos').createSignedUrls(faltan.slice(i, i + 200), 60 * 60 * 24));
        datos.forEach(d => d.signedUrl && cacheUrls.set(d.path, { url: d.signedUrl, hasta: Date.now() + 20 * 36e5 }));
      }
      return Object.fromEntries(rutas.map(r => [r, cacheUrls.get(r)?.url]));
    },
  };
}

function backendLocal() {
  const CLAVE = 'vajillas-demo';
  const id = () => crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random());
  let db = JSON.parse(localStorage.getItem(CLAVE) || 'null');
  if (!db) {
    const u = [{ id: id(), nombre: 'Aparador del comedor' }, { id: id(), nombre: 'Vitrina del salón' }, { id: id(), nombre: 'Armario de la despensa' }];
    const p = [
      { id: id(), nombre: 'Vajilla de La Cartuja azul', tipo: 'Vajilla completa', marca: 'La Cartuja de Sevilla', cantidad: 12, colores: ['Blanco', 'Azul'], ubicacion_id: u[0].id, notas: 'Herencia de la abuela', fotos: [] },
      { id: id(), nombre: 'Copas de cristal tallado', tipo: 'Copas', marca: '', cantidad: 8, colores: ['Transparente'], ubicacion_id: u[1].id, notas: '', fotos: [] },
      { id: id(), nombre: 'Mantel de lino verde', tipo: 'Mantelerías', marca: '', cantidad: 1, colores: ['Verde'], ubicacion_id: u[2].id, notas: 'Para mesa de 8', fotos: [] },
    ];
    const m = [{ id: id(), titulo: 'Comida de Navidad', fecha: '2025-12-25', invitados: 'Toda la familia', notas: '', fotos: [], pieza_ids: [p[0].id, p[1].id, p[2].id] }];
    db = { ubicaciones: u, piezas: p, mesas: m };
  }
  db.vajillas ||= [];
  db.inspiraciones ||= [];
  db.deseos ||= [];
  const persistir = () => localStorage.setItem(CLAVE, JSON.stringify(db));
  persistir();
  return {
    demo: true,
    async sesion() { return { demo: true }; },
    async entrar() {}, async salir() {},
    async cargarTodo() { return structuredClone(db); },
    async guardar(tabla, fila) {
      const ahora = new Date().toISOString();
      const lista = db[tabla];
      const i = fila.id ? lista.findIndex(x => x.id === fila.id) : -1;
      const nueva = i >= 0 ? { ...lista[i], ...fila } : { ...fila, id: id(), created_at: ahora };
      if (i >= 0) lista[i] = nueva; else lista.unshift(nueva);
      persistir();
      return structuredClone(nueva);
    },
    async guardarVarias(tabla, ids, datos) {
      db[tabla] = db[tabla].map(x => (ids.includes(x.id) ? { ...x, ...datos } : x));
      persistir();
      return structuredClone(db[tabla].filter(x => ids.includes(x.id)));
    },
    async borrar(tabla, idFila) { db[tabla] = db[tabla].filter(x => x.id !== idFila); persistir(); },
    async subirFoto(blob, mini) {
      const leer = b => new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(b); });
      const [dataUrl, dataMini] = [await leer(blob), await leer(mini)];
      const ruta = 'local/' + id() + '.jpg';
      try { localStorage.setItem('vajillas-foto-' + ruta, dataUrl); localStorage.setItem('vajillas-foto-' + rutaMini(ruta), dataMini); }
      catch { throw new Error('En el modo prueba ya no caben más fotos en este navegador.'); }
      return ruta;
    },
    async borrarFotos(rutas) { rutas.flatMap(r => [r, rutaMini(r)]).forEach(r => localStorage.removeItem('vajillas-foto-' + r)); },
    async urlsFotos(rutas) { return Object.fromEntries(rutas.map(r => [r, localStorage.getItem('vajillas-foto-' + r)])); },
  };
}

async function crearBackend() {
  const forzarDemo = new URLSearchParams(location.search).has('demo'); // ?demo → pruebas sin tocar datos reales
  if (CONFIG.SUPABASE_URL && CONFIG.SUPABASE_ANON_KEY && !forzarDemo) {
    const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/+esm');  // versión fija: no se cargan versiones nuevas sin revisarlas
    return backendSupabase(createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY, {
      auth: { persistSession: true, autoRefreshToken: true },
    }));
  }
  return backendLocal();
}

// =====================================================================
//  Estado
// =====================================================================
let backend, sesion = null;
const estado = { ubicaciones: [], vajillas: [], piezas: [], mesas: [], inspiraciones: [], deseos: [], porRevisar: [] };
let ultimaDecision = null;  // para «Deshacer» en la revisión de Instagram
const filtro = { texto: '', tipo: null, textoSelector: '', mesas: 'todas', textoMesas: '' };
let borrador = null;      // formulario en edición
let rutaAnterior = null;

async function cargar() {
  const datos = await backend.cargarTodo();
  const todas = datos.mesas;
  datos.mesas = todas.filter(m => !m.revision);
  datos.porRevisar = todas.filter(m => m.revision === 'pendiente');
  Object.assign(estado, datos);
  ordenar();
  estado.porRevisar.sort((a, b) => (b.relevancia || 0) - (a.relevancia || 0) || (b.fecha || '').localeCompare(a.fecha || ''));
  limpiarDescartadas(todas.filter(m => m.revision === 'descartada'));
}
function ordenar() {
  estado.ubicaciones.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
  estado.vajillas.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
  estado.mesas.sort((a, b) => (b.fecha || '').localeCompare(a.fecha || ''));
}
// Borra una mesa con sus fotos. Si vino de Instagram queda solo una marca vacía con su origen_id,
// para que no vuelva a aparecer si se repite la importación.
const TITULO_MARCA = '(descartada)';
async function eliminarMesa(m) {
  if (m.origen_id) {
    await backend.borrarFotos(m.fotos || []);
    await backend.guardar('mesas', {
      id: m.id, revision: 'descartada', titulo: TITULO_MARCA, notas: null, invitados: null, fotos: [], pieza_ids: [],
      comensales: null, instagram_url: null, updated_at: new Date().toISOString(),
    });
  } else {
    await backend.borrar('mesas', m.id);
    await backend.borrarFotos(m.fotos || []).catch(() => {});
  }
}
// Las publicaciones marcadas «No es una mesa» se eliminan pasados 2 días
async function limpiarDescartadas(lista) {
  const limite = new Date(Date.now() - 2 * 864e5).toISOString();
  for (const m of lista.filter(m => m.titulo !== TITULO_MARCA && (m.updated_at || '') < limite)) {
    try { await eliminarMesa(m); }
    catch (e) { console.warn('No se pudo limpiar', e); return; }
  }
}
const pieza = id => estado.piezas.find(p => p.id === id);
const mesa = id => estado.mesas.find(m => m.id === id);
const ubicacion = id => estado.ubicaciones.find(u => u.id === id);
const vajilla = id => estado.vajillas.find(v => v.id === id);
const piezasDeVajilla = id => estado.piezas.filter(p => p.vajilla_id === id);
// Cada pieza recuerda el último sitio donde estuvo, para poder devolverla (cambios de temporada)
const lugarAnterior = p => (p.ubicacion_anterior_id !== p.ubicacion_id && ubicacion(p.ubicacion_anterior_id)) || null;
const anteriorAlMover = (p, destino) => {
  const actual = p?.ubicacion_id || null, anterior = p?.ubicacion_anterior_id || null;
  if (actual === destino) return anterior;
  return actual || (anterior === destino ? null : anterior);
};
// cambios: [[pieza, id del lugar nuevo], …]. Se guardan juntas las que van del mismo sitio al mismo sitio
async function moverPiezas(cambios) {
  const grupos = {};
  for (const [p, destino] of cambios) {
    if (p.ubicacion_id === destino) continue;
    const datos = { ubicacion_id: destino, ubicacion_anterior_id: anteriorAlMover(p, destino) };
    (grupos[JSON.stringify(datos)] ||= { datos, ids: [] }).ids.push(p.id);
  }
  for (const { datos, ids } of Object.values(grupos)) {
    (await backend.guardarVarias('piezas', ids, { ...datos, updated_at: new Date().toISOString() })).forEach(f => reemplazar(estado.piezas, f));
  }
}
const inspiracion = id => estado.inspiraciones.find(i => i.id === id);
const deseo = id => estado.deseos.find(d => d.id === id);
// Una mesa es «próxima» si es de un día futuro, o de hoy y aún sin fotos
const esProxima = m => !!m.fecha && (m.fecha > hoy() || (m.fecha === hoy() && !(m.fotos || []).length));
const diasHasta = f => Math.round((new Date(f + 'T00:00:00') - new Date(hoy() + 'T00:00:00')) / 864e5);
// Tipos de pieza de los que hace falta una por comensal
const POR_PERSONA = new Set(['Vajilla completa', 'Platos llanos', 'Platos hondos', 'Platos de postre', 'Platos de pan', 'Cuencos y boles', 'Bajoplatos',
  'Tazas y café', 'Copas', 'Vasos', 'Cubertería', 'Servilletas', 'Servilleteros']);
// En estos, la cantidad es «para cuántas personas»; un 1 significa que no se ha indicado
const POR_SERVICIO = new Set(['Vajilla completa', 'Cubertería']);
const COMPARTIDOS = new Set(['De servir', 'De aperitivo']);   // clases que se ponen al centro, no una por comensal
const esPorPersona = p => (POR_PERSONA.has(p.tipo) && !COMPARTIDOS.has(p.subtipo)) || p.subtipo === 'Individuales';
const esPorServicio = p => POR_SERVICIO.has(p.tipo) && !COMPARTIDOS.has(p.subtipo);
const claseAparte = p => (p.subtipo && !normal(p.nombre).includes(normal(p.subtipo)) ? p.subtipo : '');   // vacía si el nombre ya la dice
const tipoCompleto = p => [p.tipo, p.subtipo].filter(Boolean).join(' · ');
function avisoFaltas(piezaIds, comensales) {
  if (!comensales) return '';
  const grupos = {};
  piezaIds.map(pieza).filter(p => p && esPorPersona(p) && !(esPorServicio(p) && (p.cantidad || 1) === 1))
    .forEach(p => (grupos[tipoCompleto(p)] ||= []).push(p));
  const faltan = [], combinar = [];
  for (const [tipo, ps] of Object.entries(grupos)) {
    const total = ps.reduce((n, p) => n + (p.cantidad || 1), 0);
    const cortas = ps.filter(p => (p.cantidad || 1) < comensales).map(p => `${esc(p.nombre)} (${p.cantidad || 1})`).join(', ');
    if (total < comensales) faltan.push(`<li>${esc(tipo)}: ${total === 1 ? 'hay 1' : `hay ${total}`} · ${cortas}</li>`);
    else if (cortas) combinar.push(`<li>${esc(tipo)}: ${cortas}. Entre todas hay ${total}.</li>`);
  }
  return (faltan.length ? `<div class="alerta">${ICONOS.aviso} <b>Puede que no tengas suficiente para ${comensales}:</b><ul>${faltan.join('')}</ul></div>` : '') +
    (combinar.length ? `<div class="alerta suave"><b>Para ${comensales} tendrás que combinar:</b><ul>${combinar.join('')}</ul></div>` : '');
}
const mesasDePieza = id => estado.mesas.filter(m => (m.pieza_ids || []).includes(id));
const usosDePieza = id => mesasDePieza(id).filter(m => !esProxima(m));   // las planificadas aún no cuentan

// =====================================================================
//  Utilidades
// =====================================================================
const $app = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const normal = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const fechaLarga = f => f ? new Date(f + 'T00:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Sin fecha';
const hoy = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const iconoDe = p => ICONO_TIPO[p?.tipo] || ICONOS.plato;
const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
const mesCorto = f => new Date(f + 'T00:00:00').toLocaleDateString('es-ES', { month: 'short', year: 'numeric' });
// Acepta un enlace pegado tal cual o un texto que lo contenga
function normalizarEnlace(texto) {
  const t = String(texto || '').trim();
  if (!t) return null;
  const url = t.match(/https?:\/\/\S+/i)?.[0] || (/^[\w.-]+\.[a-z]{2,}\//i.test(t) ? 'https://' + t : null);
  return url;
}

function aviso(texto) {
  document.querySelector('.toast')?.remove();
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = texto;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2200);
}
const esFalloDeRed = e => !navigator.onLine || e?.name === 'AuthRetryableFetchError' ||
  /failed to fetch|load failed|network|importing a module/i.test(e?.message || '');
function fallo(e) {
  console.error(e);
  alert(esFalloDeRed(e) ? 'Parece que no hay conexión. Comprueba que tienes internet e inténtalo otra vez.'
    : 'Algo no ha ido bien: ' + (e?.message || e) + '\n\nInténtalo otra vez.');
}

async function comprimir(file, max = 1600, calidad = 0.8) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = url; });
    const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return await new Promise(ok => c.toBlob(ok, 'image/jpeg', calidad));
  } finally { URL.revokeObjectURL(url); }
}

// Las <img data-foto="ruta"> se rellenan después de pintar la pantalla; con data-mini, usan la miniatura
async function cargarFotos(raiz) {
  const imgs = [...raiz.querySelectorAll('img[data-foto]')];
  if (!imgs.length) return;
  try {
    const rutaDe = i => ('mini' in i.dataset ? rutaMini(i.dataset.foto) : i.dataset.foto);
    const urls = await backend.urlsFotos(imgs.map(rutaDe));
    imgs.forEach(i => { if (urls[rutaDe(i)]) i.src = urls[rutaDe(i)]; });
    const sinMini = imgs.filter(i => !urls[rutaDe(i)] && 'mini' in i.dataset);
    if (!sinMini.length) return;
    const grandes = await backend.urlsFotos(sinMini.map(i => i.dataset.foto));
    sinMini.forEach(i => { if (grandes[i.dataset.foto]) i.src = grandes[i.dataset.foto]; });
  } catch (e) { console.warn('No se pudieron cargar las fotos', e); }
}

// =====================================================================
//  Piezas de interfaz
// =====================================================================
function cabecera(titulo, { volver = false, derecha = '' } = {}) {
  return `<div class="cabecera">
    ${volver ? `<button class="volver" data-accion="volver">‹ Atrás</button>` : ''}
    ${volver ? '<div style="flex:1"></div>' : `<h1>${esc(titulo)}</h1>`}
    ${derecha}
  </div>${volver && titulo ? `<h1 class="titulo-detalle">${esc(titulo)}</h1>` : ''}`;
}

function navegacion(activa) {
  const enlaces = [['#/', 'coleccion', 'plato', 'Colección'], ['#/mesas', 'mesas', 'mesa', 'Mesas'], ['#/ideas', 'ideas', 'idea', 'Ideas'], ['#/lugares', 'lugares', 'casa', 'Lugares']];
  return `<nav class="nav">${enlaces.map(([h, k, i, t]) =>
    `<a href="${h}" class="${activa === k ? 'activo' : ''}">${ICONOS[i]}${t}</a>`).join('')}</nav>`;
}

function fotoOIcono(ruta, icono) {
  return ruta ? `<img data-foto="${esc(ruta)}" data-mini alt="" loading="lazy">` : icono;
}

function tarjetaPieza(p, { seleccionable = false, sel = false, meta = null } = {}) {
  const lugar = ubicacion(p.ubicacion_id);
  const textoMeta = meta ?? [p.cantidad > 1 ? p.cantidad : '', ...(lugar ? [p.subtipo, lugar.nombre] : [tipoCompleto(p)])].filter(Boolean).map(esc).join(' · ');
  return `<button class="tarjeta ${sel ? 'sel' : ''}" data-accion="${seleccionable ? 'selector-marcar' : 'ir'}" data-id="${p.id}" data-href="#/pieza/${p.id}">
    <div class="foto">${fotoOIcono(p.fotos?.[0], iconoDe(p))}</div>
    ${seleccionable ? '<span class="check">✓</span>' : ''}
    <div class="txt">
      <div class="nombre">${esc(p.nombre)}</div>
      <div class="meta">${textoMeta}</div>
    </div>
  </button>`;
}

function filtrarPiezas(texto, tipo) {
  const q = normal(texto).trim();
  return estado.piezas.filter(p => {
    if (tipo && p.tipo !== tipo) return false;
    if (!q) return true;
    const todo = normal([p.nombre, p.tipo, p.subtipo, p.medida, p.marca, p.notas, (p.colores || []).join(' '), ubicacion(p.ubicacion_id)?.nombre, vajilla(p.vajilla_id)?.nombre].join(' '));
    return q.split(/\s+/).every(palabra => todo.includes(palabra));
  });
}

// =====================================================================
//  Pantallas
// =====================================================================
function vistaAcceso(error = '') {
  return `<div class="acceso">
    <div class="logo"><img src="icono-192.png" alt=""></div>
    <h1>El ajuar de Teresa</h1>
    <p class="lema">Y después, poner la mesa</p>
    <div class="adorno">✦ ${ESTACIONES[ESTACION]} ✦</div>
    <p>Entra con tu correo y contraseña.<br>Solo tendrás que hacerlo una vez.</p>
    <form id="formAcceso">
      <div class="campo"><label for="email">Correo</label>
        <input class="entrada" id="email" type="email" autocomplete="username" inputmode="email" autocapitalize="off" required></div>
      <div class="campo"><label for="clave">Contraseña</label>
        <input class="entrada" id="clave" type="password" autocomplete="current-password" required></div>
      ${error ? `<div class="error">${esc(error)}</div>` : ''}
      <div class="botonera"><button class="btn" type="submit">Entrar</button></div>
    </form>
  </div>`;
}

function vistaColeccion() {
  const tiposUsados = TIPOS.map(t => t[0]).filter(t => estado.piezas.some(p => p.tipo === t));
  if (tiposUsados.length < 2 || !tiposUsados.includes(filtro.tipo)) filtro.tipo = null;   // ya no queda ninguna de ese tipo
  return `<div class="pagina">
    ${cabecera('Mi colección')}
    <p class="subtitulo">${plural(estado.piezas.length, 'pieza', 'piezas')}</p>
    <div class="botonera" style="margin-top:0">
      <a class="btn" href="#/pieza/nueva">＋ Añadir una pieza</a>
      ${estado.piezas.length || estado.vajillas.length ? `<a class="btn secundario" href="#/vajillas">${ICONOS.vajilla} Mis vajillas${estado.vajillas.length ? ` (${estado.vajillas.length})` : ''}</a>` : ''}
    </div>
    <div style="height:14px"></div>
    <input class="buscador" id="buscar" type="search" placeholder="Buscar: azul, copas, Cartuja…" value="${esc(filtro.texto)}" autocomplete="off">
    ${tiposUsados.length > 1 ? `<div class="chips">
      <button class="chip ${!filtro.tipo ? 'sel' : ''}" data-accion="filtrar-tipo" data-v="">Todo</button>
      ${tiposUsados.map(t => `<button class="chip ${filtro.tipo === t ? 'sel' : ''}" data-accion="filtrar-tipo" data-v="${esc(t)}">${ICONO_TIPO[t]} ${esc(t)}</button>`).join('')}
    </div>` : ''}
    <div id="resultados">${resultadosColeccion()}</div>
  </div>${navegacion('coleccion')}`;
}
function resultadosColeccion() {
  if (!estado.piezas.length) return `<div class="vacio"><div class="ico">${ICONOS.vajilla}</div>Aún no hay nada.<br>Pulsa <b>Añadir una pieza</b> para empezar.</div>`;
  const lista = filtrarPiezas(filtro.texto, filtro.tipo);
  if (!lista.length) return `<div class="vacio"><div class="ico">${ICONOS.lupa}</div>No hay nada que coincida.</div>`;
  return `<div class="rejilla">${lista.map(p => tarjetaPieza(p)).join('')}</div>`;
}

function vistaPieza(id) {
  const p = pieza(id);
  if (!p) return noEncontrado();
  const lugar = ubicacion(p.ubicacion_id), suVajilla = vajilla(p.vajilla_id);
  const hermanas = suVajilla ? piezasDeVajilla(suVajilla.id).filter(x => x.id !== id) : [];
  const enMesas = mesasDePieza(id), usos = usosDePieza(id);
  const colores = (p.colores || []).map(c => `<span class="chip" style="min-height:36px;padding:4px 12px"><span class="punto" style="background:${FONDO_COLOR[c] || '#ccc'}"></span>${esc(c)}</span>`).join(' ');
  return `<div class="pagina">
    ${cabecera('', { volver: true, derecha: `<a class="btn secundario pequeno" href="#/pieza/${id}/editar">Editar</a>` })}
    ${galeria(p.fotos, iconoDe(p))}
    <h1 class="titulo-detalle">${esc(p.nombre)}</h1>
    <div class="datos">
      ${p.tipo ? dato('Tipo', `${iconoDe(p)} ${esc(tipoCompleto(p))}`) : ''}
      ${p.medida ? dato('Medida', esc(p.medida)) : ''}
      ${!esPorServicio(p) ? dato('Cantidad', plural(p.cantidad || 1, 'unidad', 'unidades'))
        : p.cantidad > 1 ? dato('Cantidad', `Para ${p.cantidad} personas`) : ''}
      ${suVajilla ? dato('Vajilla', `<a href="#/vajilla/${suVajilla.id}">${esc(suVajilla.nombre)}</a>`) : ''}
      ${p.marca ? dato('Marca', esc(p.marca)) : ''}
      ${colores ? dato('Colores', `<div class="chips envolver">${colores}</div>`) : ''}
      ${dato('Dónde está', lugar ? `<a href="#/lugar/${lugar.id}">${esc(lugar.nombre)}</a>` : '<span style="color:var(--muted)">Sin indicar</span>')}
      ${lugarAnterior(p) ? dato('Antes estaba en', `<a href="#/lugar/${lugarAnterior(p).id}">${esc(lugarAnterior(p).nombre)}</a>`) : ''}
      ${p.notas ? dato('Notas', `<div class="notas">${esc(p.notas)}</div>`) : ''}
    </div>
    ${hermanas.length ? `<h2 class="seccion">${ICONOS.vajilla} De la misma vajilla</h2>
      <div class="carrusel">${hermanas.map(x => tarjetaPieza(x)).join('')}</div>` : ''}
    ${(() => {
      const faltan = estado.deseos.filter(d => d.pieza_id === id);
      return faltan.length ? `<h2 class="seccion">${ICONOS.bolsa} Lo que te falta</h2><div class="lista">${faltan.map(filaDeseo).join('')}</div>
        <div style="height:10px"></div><a class="btn secundario" href="#/deseo/nueva/${id}">＋ Apuntar algo más que falta</a>`
        : `<div style="height:16px"></div><a class="btn secundario" href="#/deseo/nueva/${id}">${ICONOS.bolsa} Apuntar algo que falta (rotas, para completar…)</a>`;
    })()}
    <h2 class="seccion">En sus mesas</h2>
    <p class="subtitulo">${usos.length ? `Usada ${usos.length === 1 ? 'una vez' : usos.length + ' veces'} · la última, ${fechaLarga(usos[0].fecha)}` : enMesas.length ? 'Aún no la has usado, pero ya la tienes pensada para una mesa.' : 'Todavía no la has usado en ninguna mesa.'}</p>
    <div class="lista">${enMesas.map(filaMesa).join('')}</div>
    <div class="botonera"><button class="btn peligro" data-accion="borrar-pieza" data-id="${id}">Borrar esta pieza</button></div>
  </div>${navegacion('coleccion')}`;
}
const dato = (et, val) => `<div class="dato"><div class="et">${et}</div><div class="val">${val}</div></div>`;
// Portada de una mesa sin fotos: las de sus piezas
function mosaico(piezas) {
  const fotos = piezas.map(p => p.fotos?.[0]).filter(Boolean).slice(0, 4);
  if (!fotos.length) return galeria([], ICONOS.mesa);
  return `<div class="mosaico n${fotos.length}">${fotos.map(f => `<img data-foto="${esc(f)}" ${fotos.length > 1 ? 'data-mini' : ''} alt="">`).join('')}</div>`;
}
function galeria(fotos, icono) {
  if (!fotos?.length) return `<div class="galeria"><div class="sin-foto">${icono}</div></div>`;
  return `<div class="galeria ${fotos.length === 1 ? 'una' : ''}">${fotos.map(f => `<img data-foto="${esc(f)}" data-accion="ver-foto" alt="">`).join('')}</div>`;
}

const preguntaCantidad = p => (esPorServicio(p) ? '¿Para cuántas personas es?' : '¿Cuántas hay?');
function vistaFormPieza(id, vajillaId) {
  const p = id ? pieza(id) : null;
  if (id && !p) return noEncontrado();
  const clave = 'pieza:' + (id || 'nueva:' + (vajillaId || ''));
  if (!borrador || borrador.clave !== clave) {
    borrador = {
      clave, id: p?.id, vajilla_id: vajilla(p ? p.vajilla_id : vajillaId)?.id || '',
      nombre: p?.nombre || '', tipo: p?.tipo || '', subtipo: p?.subtipo || '', medida: p?.medida || '', marca: p?.marca || '', cantidad: p?.cantidad || 1,
      colores: [...(p?.colores || [])], ubicacion_id: p?.ubicacion_id || '', notas: p?.notas || '',
      fotos: (p?.fotos || []).map(ruta => ({ ruta })), fotosQuitadas: [],
    };
  }
  const b = borrador;
  return `<div class="pagina sin-nav">
    ${cabecera(id ? 'Editar pieza' : 'Nueva pieza', { volver: true })}
    <div class="campo"><span class="et">Fotos</span><div class="fotos-editor" id="fotosEditor">${editorFotos()}</div></div>
    <div class="campo"><label for="f-nombre">Nombre <span class="ayuda">— cómo la llamas tú</span></label>
      <input class="entrada" id="f-nombre" data-campo="nombre" value="${esc(b.nombre)}" placeholder="Ej.: Vajilla de flores de la abuela" autocapitalize="sentences"></div>
    <div class="campo"><span class="et">¿Qué es?</span><div class="chips envolver" id="tipos">
      ${TIPOS.map(([t]) => `<button class="chip ${b.tipo === t ? 'sel' : ''}" data-accion="elegir-tipo" data-v="${esc(t)}">${ICONO_TIPO[t]} ${esc(t)}</button>`).join('')}
    </div></div>
    <div id="subtipos">${bloqueSubtipos()}</div>
    <div class="campo"><span class="et" id="etCantidad">${preguntaCantidad(b)}</span><div class="contador">
      <button data-accion="cantidad" data-v="-1" aria-label="Una menos">−</button>
      <span class="num" id="cantidad">${b.cantidad}</span>
      <button data-accion="cantidad" data-v="1" aria-label="Una más">＋</button>
    </div></div>
    <div class="campo"><label for="f-vajilla">¿Es de una vajilla? <span class="ayuda">— para tener juntas las piezas que van a juego</span></label>
      <select class="entrada" id="f-vajilla" data-campo="vajilla_id">${opcionesVajilla(b.vajilla_id)}</select></div>
    <div class="campo"><label for="f-lugar">¿Dónde está guardada?</label>
      <select class="entrada" id="f-lugar" data-campo="ubicacion_id">${opcionesLugar(b.ubicacion_id)}</select></div>
    <div class="campo"><span class="et">Colores</span><div class="chips envolver" id="colores">
      ${COLORES.map(([c, f]) => `<button class="chip ${b.colores.includes(c) ? 'sel' : ''}" data-accion="elegir-color" data-v="${esc(c)}"><span class="punto" style="background:${f}"></span>${esc(c)}</button>`).join('')}
    </div></div>
    <div class="campo"><label for="f-medida">Medida <span class="ayuda">(opcional)</span></label>
      <input class="entrada" id="f-medida" data-campo="medida" value="${esc(b.medida)}" placeholder="Ej.: 27 cm, o 250 × 150 cm" autocomplete="off"></div>
    <div class="campo"><label for="f-marca">Marca o procedencia <span class="ayuda">(opcional)</span></label>
      <input class="entrada" id="f-marca" data-campo="marca" value="${esc(b.marca)}" placeholder="Ej.: Sargadelos, regalo de boda…"></div>
    <div class="campo"><label for="f-notas">Notas <span class="ayuda">(opcional)</span></label>
      <textarea class="entrada" id="f-notas" data-campo="notas" placeholder="Historia, piezas rotas, dónde se compró…">${esc(b.notas)}</textarea></div>
    <div class="botonera">
      <button class="btn" data-accion="guardar-pieza">Guardar</button>
      <button class="btn secundario" data-accion="volver">Cancelar</button>
    </div>
  </div>`;
}
function bloqueSubtipos() {
  const b = borrador, lista = SUBTIPOS[b.tipo];
  if (!lista) return '';
  return `<div class="campo"><span class="et">${b.tipo === 'Platos llanos' ? '¿De qué tamaño?' : '¿De qué clase?'} <span class="ayuda">(opcional)</span></span><div class="chips envolver">
    ${lista.map(([s, ayuda]) => `<button class="chip ${b.subtipo === s ? 'sel' : ''}" data-accion="elegir-subtipo" data-v="${esc(s)}">${esc(s)}${ayuda ? ` <small>${esc(ayuda)}</small>` : ''}</button>`).join('')}
  </div></div>`;
}
function opcionesLugar(sel) {
  return `<option value="">— Sin indicar —</option>
    ${estado.ubicaciones.map(u => `<option value="${u.id}" ${u.id === sel ? 'selected' : ''}>${esc(u.nombre)}</option>`).join('')}
    <option value="__nuevo">＋ Añadir un lugar nuevo…</option>`;
}
function opcionesVajilla(sel) {
  return `<option value="">— No, va suelta —</option>
    ${estado.vajillas.map(v => `<option value="${v.id}" ${v.id === sel ? 'selected' : ''}>${esc(v.nombre)}</option>`).join('')}
    <option value="__nuevo">＋ Crear una vajilla nueva…</option>`;
}
function editorFotos() {
  const b = borrador;
  return b.fotos.map((f, i) => `<div class="thumb">
      <img ${f.blob ? `src="${f.url}"` : `data-foto="${esc(f.ruta)}" data-mini`} alt="">
      <button data-accion="quitar-foto" data-i="${i}" aria-label="Quitar foto">✕</button>
    </div>`).join('') +
    `<label class="thumb anadir ${b.fotos.length ? '' : 'grande'}">
      <input type="file" accept="image/*" multiple hidden id="entradaFoto">
      <span><span class="ico">${ICONOS.camara}</span>${b.fotos.length ? 'Otra foto' : 'Hacer o elegir una foto'}</span>
    </label>`;
}

function filaMesa(m) {
  const portada = m.fotos?.[0] || (m.pieza_ids || []).map(pieza).find(p => p?.fotos?.length)?.fotos[0];
  const n = (m.pieza_ids || []).filter(pieza).length;
  return `<a class="fila" href="#/mesa/${m.id}">
    <div class="miniatura">${fotoOIcono(portada, ICONOS.mesa)}</div>
    <div class="txt"><div class="nombre">${esc(m.titulo)}</div>
      <div class="meta">${fechaLarga(m.fecha)}${n ? ' · ' + plural(n, 'pieza', 'piezas') : ''}</div>
      ${selloMesa(m)}</div>
    <div class="flecha">›</div>
  </a>`;
}
function selloMesa(m) {
  if (esProxima(m)) {
    const d = diasHasta(m.fecha);
    return `<span class="sello proxima">${ICONOS.calendario} ${d <= 0 ? 'Hoy' : d === 1 ? 'Mañana' : `En ${d} días`}${m.comensales ? ` · ${m.comensales} comensales` : ''}</span>`;
  }
  return m.publicada_at ? `<span class="sello publicada">${ICONOS.camara} Publicada</span>` : '<span class="sello">Sin publicar</span>';
}

function vistaMesas() {
  const montadas = estado.mesas.filter(m => !esProxima(m));
  const pendientes = montadas.filter(m => !m.publicada_at).length;
  const opciones = [['todas', `Todas (${montadas.length})`], ['pendientes', `Sin publicar (${pendientes})`], ['publicadas', `Publicadas (${montadas.length - pendientes})`]];
  return `<div class="pagina">
    ${cabecera('Mis mesas')}
    <p class="subtitulo">Cada mesa que montas, con sus fotos y lo que usaste.</p>
    ${estado.porRevisar.length ? `<a class="aviso-revisar" href="#/revisar">
      <span class="ico">${ICONOS.bandeja}</span><span><b>${plural(estado.porRevisar.length, 'publicación', 'publicaciones')} de Instagram por revisar</b><br>
      Toca aquí para decidir cuáles son mesas ›</span></a>` : ''}
    <div class="botonera" style="margin-top:0">
      <a class="btn" href="#/mesa/nueva">＋ Apuntar una mesa que ya monté</a>
      <a class="btn secundario" href="#/mesa/planificar">Planificar una próxima mesa</a>
    </div>
    ${estado.mesas.length ? `<div style="height:14px"></div>
      <input class="buscador" id="buscarMesas" type="search" placeholder="Buscar: Navidad, Carmen…" value="${esc(filtro.textoMesas)}" autocomplete="off">
      <div class="chips">${opciones.map(([k, t]) =>
      `<button class="chip ${filtro.mesas === k ? 'sel' : ''}" data-accion="filtrar-mesas" data-v="${k}">${t}</button>`).join('')}</div>` : ''}
    <div id="listaMesas">${listaMesas()}</div>
  </div>${navegacion('mesas')}`;
}
function coincideMesa(m, texto) {
  const todo = normal([m.titulo, m.invitados, m.notas, fechaLarga(m.fecha),
    ...(m.pieza_ids || []).map(id => pieza(id)?.nombre)].join(' '));
  return normal(texto).trim().split(/\s+/).every(palabra => todo.includes(palabra));
}
function listaMesas() {
  if (!estado.mesas.length) return `<div class="vacio"><div class="ico">${ICONOS.vela}</div>Aún no has apuntado ninguna mesa.</div>`;
  const q = filtro.textoMesas.trim();
  const porFiltro = m => filtro.mesas === 'todas' || (filtro.mesas === 'publicadas') === !!m.publicada_at;
  let html = '';
  if (q) {
    const lista = estado.mesas.filter(m => coincideMesa(m, q) && porFiltro(m));
    return lista.length ? `<div class="lista">${lista.map(filaMesa).join('')}</div>`
      : `<div class="vacio"><div class="ico">${ICONOS.lupa}</div>No hay ninguna mesa que coincida.</div>`;
  }
  const proximas = estado.mesas.filter(esProxima).sort((a, b) => a.fecha.localeCompare(b.fecha));
  if (proximas.length) html += `<h2 class="seccion">${ICONOS.calendario} Próximas</h2><div class="lista">${proximas.map(filaMesa).join('')}</div>
    <h2 class="seccion">${ICONOS.vela} Montadas</h2>`;
  const lista = estado.mesas.filter(m => !esProxima(m) && porFiltro(m));
  if (!lista.length) return html + `<div class="vacio"><div class="ico">${filtro.mesas === 'pendientes' ? ICONOS.hecho : ICONOS.camara}</div>${filtro.mesas === 'pendientes' ? '¡Las tienes todas publicadas!' : filtro.mesas === 'publicadas' ? 'Aún no has marcado ninguna como publicada.' : 'Aún no has apuntado ninguna mesa montada.'}</div>`;
  return html + `<div class="lista">${lista.map(filaMesa).join('')}</div>`;
}
const enlaceSeguro = url => /^https?:\/\//i.test(url || '') ? url : '';

// Lista para el día de la mesa: qué sacar de cada armario (lo marcado se recuerda en este móvil)
function listaParaSacar(m) {
  const piezas = (m.pieza_ids || []).map(pieza).filter(Boolean);
  if (!piezas.length) return '';
  const hechos = new Set(JSON.parse(localStorage.getItem('sacar:' + m.id) || '[]'));
  const grupos = {};
  piezas.forEach(p => { const k = ubicacion(p.ubicacion_id)?.nombre || 'Sin lugar indicado'; (grupos[k] ||= []).push(p); });
  const listos = piezas.filter(p => hechos.has(p.id)).length;
  return `<h2 class="seccion">${ICONOS.hecho} Lista para sacar</h2>
    <p class="subtitulo">${listos === piezas.length ? '¡Todo listo!' : `Toca cada cosa al sacarla del armario · ${listos} de ${piezas.length}`}</p>
    ${Object.entries(grupos).sort(([a], [b]) => a.localeCompare(b, 'es')).map(([lugar, ps]) => `<div class="grupo-sacar">
      <div class="lugar">${ICONOS.casa} ${esc(lugar)}</div>
      ${ps.map(p => `<button class="check-fila ${hechos.has(p.id) ? 'hecho' : ''}" data-accion="marcar-sacado" data-mesa="${m.id}" data-id="${p.id}">
        <span class="caja">✓</span><span>${esc(p.nombre)}${p.cantidad > 1 || claseAparte(p) ? ` <span class="ayuda">(${[p.cantidad > 1 ? p.cantidad : '', claseAparte(p)].filter(Boolean).map(esc).join(' · ')})</span>` : ''}</span></button>`).join('')}
    </div>`).join('')}`;
}

function vistaMesa(id) {
  const m = mesa(id);
  if (!m) return noEncontrado();
  const piezas = (m.pieza_ids || []).map(pieza).filter(Boolean);
  const futura = esProxima(m);
  return `<div class="pagina">
    ${cabecera('', { volver: true, derecha: `<a class="btn secundario pequeno" href="#/mesa/${id}/editar">Editar</a>` })}
    ${m.fotos?.length ? galeria(m.fotos) : mosaico(piezas)}
    <h1 class="titulo-detalle">${esc(m.titulo)}</h1>
    ${esProxima(m) ? `<p style="margin-top:-6px">${selloMesa(m)}</p>` : ''}
    <div class="datos">
      ${dato('Fecha', fechaLarga(m.fecha))}
      ${m.comensales ? dato('Comensales', m.comensales) : ''}
      ${m.invitados ? dato('Invitados', esc(m.invitados)) : ''}
      ${esProxima(m) ? '' : dato('Instagram', m.publicada_at
        ? `${ICONOS.camara} Publicada el ${fechaLarga(m.publicada_at)}${enlaceSeguro(m.instagram_url) ? `<br><a href="${esc(m.instagram_url)}" target="_blank" rel="noopener">Ver la publicación ›</a>` : ''}`
        : `<span style="color:var(--muted)">Sin publicar todavía</span>`)}
      ${m.notas ? dato('Notas', `<div class="notas">${esc(m.notas)}</div>`) : ''}
    </div>
    ${futura ? avisoFaltas(m.pieza_ids || [], m.comensales) + listaParaSacar(m) : ''}
    <h2 class="seccion">${futura ? 'Lo que vas a usar' : 'Lo que usaste'}</h2>
    ${piezas.length ? `<div class="rejilla">${piezas.map(p => tarjetaPieza(p)).join('')}</div>`
      : `<p class="subtitulo">No has indicado piezas. Pulsa <b>Editar</b> para añadirlas.</p>`}
    <div class="botonera"><button class="btn peligro" data-accion="borrar-mesa" data-id="${id}">Borrar esta mesa</button></div>
  </div>${navegacion('mesas')}`;
}

const sumarDias = (f, n) => { const d = new Date(f + 'T00:00:00'); d.setDate(d.getDate() + n); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };

function vistaFormMesa(id, planificar = false) {
  const m = id ? mesa(id) : null;
  if (id && !m) return noEncontrado();
  const clave = 'mesa:' + (id || (planificar ? 'planificar' : 'nueva'));
  if (!borrador || borrador.clave !== clave) {
    borrador = {
      clave, id: m?.id,
      titulo: m?.titulo || '', fecha: m?.fecha || (planificar ? sumarDias(hoy(), 7) : hoy()),
      invitados: m?.invitados || '', notas: m?.notas || '', comensales: m?.comensales || 0,
      futura: planificar || !!(m && esProxima(m)),
      pieza_ids: [...(m?.pieza_ids || [])].filter(pieza),
      publicada: !!m?.publicada_at, publicada_at: m?.publicada_at || '', instagram_url: m?.instagram_url || '',
      fotos: (m?.fotos || []).map(ruta => ({ ruta })), fotosQuitadas: [],
    };
  }
  const b = borrador;
  const futura = b.futura;
  const fotos = `<div class="campo"><span class="et">Fotos de la mesa${futura ? ' <span class="ayuda">— añádelas cuando esté montada</span>' : ''}</span>
    <div class="fotos-editor" id="fotosEditor">${editorFotos()}</div></div>`;
  return `<div class="pagina sin-nav">
    ${cabecera(id ? 'Editar mesa' : planificar ? 'Planificar una mesa' : 'Nueva mesa', { volver: true })}
    ${futura ? '' : fotos}
    <div class="campo"><label for="f-titulo">${futura ? '¿Qué vais a celebrar?' : '¿Qué celebrabais?'}</label>
      <input class="entrada" id="f-titulo" data-campo="titulo" value="${esc(b.titulo)}" placeholder="Ej.: Cena de Nochebuena" autocapitalize="sentences"></div>
    <div class="campo"><label for="f-fecha">Fecha</label>
      <input class="entrada" id="f-fecha" type="date" data-campo="fecha" value="${esc(b.fecha)}"></div>
    <div class="campo"><span class="et">¿Cuántos ${futura ? 'seréis' : 'erais'} a la mesa?</span><div class="contador">
      <button data-accion="comensales" data-v="-1" aria-label="Uno menos">−</button>
      <span class="num" id="comensales">${b.comensales || '—'}</span>
      <button data-accion="comensales" data-v="1" aria-label="Uno más">＋</button>
    </div></div>
    <div class="campo"><span class="et">${futura ? '¿Qué piezas vas a usar?' : '¿Qué piezas usaste?'}</span><div id="piezasMesa">${piezasDeBorrador()}</div></div>
    <div class="campo"><label for="f-invitados">${futura ? '¿Quién viene?' : '¿Quién vino?'} <span class="ayuda">(opcional)</span></label>
      <input class="entrada" id="f-invitados" data-campo="invitados" value="${esc(b.invitados)}" placeholder="Para no repetir con los mismos invitados"></div>
    <div class="campo"><label for="f-notas">Notas <span class="ayuda">(opcional)</span></label>
      <textarea class="entrada" id="f-notas" data-campo="notas" placeholder="Menú, flores, ideas para la próxima vez…">${esc(b.notas)}</textarea></div>
    ${futura ? fotos : `<div class="campo"><span class="et">¿La has publicado en Instagram?</span><div id="bloqueInsta">${bloqueInstagram()}</div></div>`}
    <div class="botonera">
      <button class="btn" data-accion="guardar-mesa">Guardar</button>
      <button class="btn secundario" data-accion="volver">Cancelar</button>
    </div>
  </div>`;
}
function bloqueInstagram() {
  const b = borrador;
  return `<div class="chips envolver">
      <button class="chip ${!b.publicada ? 'sel' : ''}" data-accion="marcar-publicada" data-v="no">Todavía no</button>
      <button class="chip ${b.publicada ? 'sel' : ''}" data-accion="marcar-publicada" data-v="si">${ICONOS.camara} Sí, ya está publicada</button>
    </div>
    ${b.publicada ? `
      <div class="campo"><label for="f-publicada">¿Cuándo la publicaste?</label>
        <input class="entrada" id="f-publicada" type="date" data-campo="publicada_at" value="${esc(b.publicada_at)}"></div>
      <div class="campo"><label for="f-insta">Enlace a la publicación <span class="ayuda">(opcional)</span></label>
        <input class="entrada" id="f-insta" type="url" inputmode="url" autocapitalize="off" data-campo="instagram_url" value="${esc(b.instagram_url)}" placeholder="Pégalo aquí">
        <div class="ayuda" style="margin-top:6px">En Instagram: botón ⋯ o ➤ de la publicación → «Copiar enlace».</div></div>` : ''}`;
}
function piezasDeBorrador() {
  const ps = borrador.pieza_ids.map(pieza).filter(Boolean);
  return `${avisoFaltas(borrador.pieza_ids, borrador.comensales)}${ps.length ? `<div class="mini-rejilla">${ps.map(p => `<div class="thumb">
      ${p.fotos?.[0] ? `<img data-foto="${esc(p.fotos[0])}" data-mini alt="">` : `<span class="icono">${iconoDe(p)}</span>`}
      <button data-accion="quitar-pieza-mesa" data-id="${p.id}" aria-label="Quitar ${esc(p.nombre)}">✕</button>
    </div>`).join('')}</div>` : ''}
    <button class="btn secundario" data-accion="abrir-selector">${ps.length ? `Cambiar piezas (${ps.length})` : '＋ Elegir de mi colección'}</button>`;
}

// ---------- Vajillas: piezas que van juntas ----------
function vistaVajillas() {
  return `<div class="pagina">
    ${cabecera('Mis vajillas', { volver: true })}
    <p class="subtitulo">Junta las piezas que van a juego: platos, fuentes, tazas…</p>
    <a class="btn" href="#/vajilla/nueva">＋ Crear una vajilla</a>
    ${estado.vajillas.length ? `<div class="lista">${estado.vajillas.map(v => {
      const ps = piezasDeVajilla(v.id);
      return `<a class="fila" href="#/vajilla/${v.id}">
        <div class="miniatura">${fotoOIcono(ps.find(p => p.fotos?.length)?.fotos[0], ICONOS.vajilla)}</div>
        <div class="txt"><div class="nombre">${esc(v.nombre)}</div><div class="meta">${plural(ps.length, 'pieza', 'piezas')}</div></div>
        <div class="flecha">›</div></a>`;
    }).join('')}</div>` : `<div class="vacio"><div class="ico">${ICONOS.vajilla}</div>Aún no has creado ninguna vajilla.</div>`}
  </div>${navegacion('coleccion')}`;
}
function vistaVajilla(id) {
  const v = vajilla(id);
  if (!v) return noEncontrado();
  const piezas = piezasDeVajilla(id);
  const sitios = [...new Set(piezas.map(p => ubicacion(p.ubicacion_id)).filter(Boolean))];
  const antes = [...new Set(piezas.map(lugarAnterior).filter(Boolean))];
  return `<div class="pagina">
    ${cabecera('', { volver: true, derecha: `<a class="btn secundario pequeno" href="#/vajilla/${id}/editar">Editar</a>` })}
    ${piezas.some(p => p.fotos?.length) ? mosaico(piezas) : galeria([], ICONOS.vajilla)}
    <h1 class="titulo-detalle">${esc(v.nombre)}</h1>
    <p class="subtitulo">${piezas.length ? plural(piezas.length, 'pieza', 'piezas') : 'Todavía no tiene piezas.'}${sitios.length ? ` · en ${sitios.map(u => `<a href="#/lugar/${u.id}">${esc(u.nombre)}</a>`).join(', ')}` : ''}</p>
    ${antes.length ? `<button class="btn secundario" data-accion="devolver-vajilla" data-id="${id}">${ICONOS.casa} ${
      antes.length === 1 ? `Llevar otra vez a «${esc(antes[0].nombre)}»` : 'Llevar cada pieza a donde estaba antes'}</button><div style="height:14px"></div>` : ''}
    ${piezas.length ? `<div class="rejilla">${piezas.map(p => tarjetaPieza(p, { meta: `${p.cantidad > 1 ? p.cantidad + ' · ' : ''}${esc(tipoCompleto(p))}` })).join('')}</div>` : ''}
    <div class="botonera">
      <a class="btn secundario" href="#/vajilla/${id}/editar">Añadir o quitar piezas</a>
      <a class="btn secundario" href="#/pieza/nueva/${id}">＋ Registrar una pieza nueva aquí</a>
      <button class="btn peligro" data-accion="borrar-vajilla" data-id="${id}">Deshacer esta vajilla</button>
    </div>
  </div>${navegacion('coleccion')}`;
}
function vistaFormVajilla(id) {
  const v = id ? vajilla(id) : null;
  if (id && !v) return noEncontrado();
  const clave = 'vajilla:' + (id || 'nueva');
  if (!borrador || borrador.clave !== clave) {
    borrador = { clave, id: v?.id, esVajilla: true, nombre: v?.nombre || '', pieza_ids: id ? piezasDeVajilla(id).map(p => p.id) : [] };
  }
  const b = borrador;
  return `<div class="pagina sin-nav">
    ${cabecera(id ? 'Editar vajilla' : 'Nueva vajilla', { volver: true })}
    <div class="campo"><label for="f-vnombre">Nombre <span class="ayuda">— cómo la llamas tú</span></label>
      <input class="entrada" id="f-vnombre" data-campo="nombre" value="${esc(b.nombre)}" placeholder="Ej.: La Cartuja azul" autocapitalize="sentences"></div>
    <div class="campo"><span class="et">¿Qué piezas la forman?</span><div id="piezasMesa">${piezasDeBorrador()}</div></div>
    <div class="botonera">
      <button class="btn" data-accion="guardar-vajilla">Guardar</button>
      <button class="btn secundario" data-accion="volver">Cancelar</button>
    </div>
  </div>`;
}

function vistaLugares() {
  const sinLugar = estado.piezas.filter(p => !ubicacion(p.ubicacion_id)).length;
  return `<div class="pagina">
    ${cabecera('Lugares')}
    <p class="subtitulo">Dónde guardas cada cosa.</p>
    <button class="btn" data-accion="nuevo-lugar">＋ Añadir un lugar</button>
    <div class="lista">
      ${estado.ubicaciones.map(u => {
        const n = estado.piezas.filter(p => p.ubicacion_id === u.id).length;
        return `<a class="fila simple" href="#/lugar/${u.id}"><div class="txt"><div class="nombre">${ICONOS.casa} ${esc(u.nombre)}</div>
          <div class="meta">${plural(n, 'pieza', 'piezas')}</div></div><div class="flecha">›</div></a>`;
      }).join('')}
      ${sinLugar ? `<a class="fila simple" href="#/lugar/ninguno"><div class="txt"><div class="nombre">${ICONOS.duda} Sin lugar indicado</div>
        <div class="meta">${plural(sinLugar, 'pieza', 'piezas')}</div></div><div class="flecha">›</div></a>` : ''}
    </div>
    ${!estado.ubicaciones.length ? `<div class="vacio"><div class="ico">${ICONOS.casa}</div>Añade los muebles, armarios o cajas<br>donde guardas tus cosas.</div>` : ''}
    <div class="botonera" style="margin-top:48px">
      ${backend.demo ? '' : `<button class="btn peligro" data-accion="salir">Cerrar sesión</button>`}
    </div>
  </div>${navegacion('lugares')}`;
}

function vistaLugar(id) {
  const u = id === 'ninguno' ? { id: 'ninguno', nombre: 'Sin lugar indicado' } : ubicacion(id);
  if (!u) return noEncontrado();
  const piezas = estado.piezas.filter(p => id === 'ninguno' ? !ubicacion(p.ubicacion_id) : p.ubicacion_id === id);
  return `<div class="pagina">
    ${cabecera(u.nombre, { volver: true, derecha: id === 'ninguno' ? '' : `<button class="btn secundario pequeno" data-accion="renombrar-lugar" data-id="${id}">Cambiar nombre</button>` })}
    <p class="subtitulo">${plural(piezas.length, 'pieza guardada aquí', 'piezas guardadas aquí')}</p>
    ${id === 'ninguno' || !estado.piezas.length ? '' : `<a class="btn" href="#/lugar/${id}/cambio">${ICONOS.cambio} Cambio de armario</a><div style="height:14px"></div>`}
    ${piezas.length ? `<div class="rejilla">${piezas.map(p => tarjetaPieza(p, { meta: `${p.cantidad > 1 ? p.cantidad + ' · ' : ''}${esc(tipoCompleto(p))}` })).join('')}</div>` : ''}
    ${id === 'ninguno' ? '' : `<div class="botonera"><button class="btn peligro" data-accion="borrar-lugar" data-id="${id}">Borrar este lugar</button></div>`}
  </div>${navegacion('lugares')}`;
}

// ---------- Cambio de armario: qué sale de un lugar y qué entra, todo de una vez ----------
const candidatas = lado => estado.piezas.filter(p => (p.ubicacion_id === borrador.lugar_id) === (lado === 'salen'));
const estabanAqui = () => candidatas('entran').filter(p => p.ubicacion_anterior_id === borrador.lugar_id);
// «Cada cosa a donde estaba antes» solo vale si se sabe el sitio de todas las que salen
const puedenVolver = () => borrador.salen.length > 0 && borrador.salen.every(id => lugarAnterior(pieza(id)));
function vistaCambio(id) {
  const u = ubicacion(id);
  if (!u) return noEncontrado();
  const clave = 'cambio:' + id;
  if (!borrador || borrador.clave !== clave) {
    borrador = { clave, esCambio: true, lugar_id: id, salen: [], entran: [], destino: '', lado: '', pieza_ids: [] };
  }
  const b = borrador, nombre = esc(u.nombre), antes = estabanAqui().filter(p => !b.entran.includes(p.id));
  return `<div class="pagina sin-nav">
    ${cabecera('Cambio de armario', { volver: true })}
    <p class="subtitulo">Para cambiar de golpe lo que hay en «${nombre}».</p>
    <div class="campo"><span class="et">1. ¿Qué sale?</span>
      ${candidatas('salen').length ? elegidasCambio('salen') : '<p class="subtitulo">Ahora no hay nada guardado aquí.</p>'}</div>
    ${b.salen.length ? `<div class="campo"><label for="f-destino">¿Adónde va lo que sale?</label>
      <select class="entrada" id="f-destino" data-campo="destino">${opcionesDestino()}</select></div>` : ''}
    <div class="campo"><span class="et">2. ¿Qué entra?</span>
      ${antes.length ? `<button class="btn secundario" data-accion="traer-anteriores">${ICONOS.cambio} Lo que estaba aquí antes (${antes.length})</button><div style="height:10px"></div>` : ''}
      ${candidatas('entran').length ? elegidasCambio('entran') : '<p class="subtitulo">No hay piezas en otros sitios.</p>'}</div>
    <div class="botonera">
      <button class="btn" data-accion="hacer-cambio">Hacer el cambio</button>
      <button class="btn secundario" data-accion="volver">Cancelar</button>
    </div>
  </div>`;
}
function elegidasCambio(lado) {
  const ps = borrador[lado].map(pieza).filter(Boolean);
  return `${ps.length ? `<div class="mini-rejilla">${ps.map(p => `<div class="thumb">
      ${p.fotos?.[0] ? `<img data-foto="${esc(p.fotos[0])}" data-mini alt="">` : `<span class="icono">${iconoDe(p)}</span>`}
      <button data-accion="quitar-del-cambio" data-lado="${lado}" data-id="${p.id}" aria-label="Quitar ${esc(p.nombre)}">✕</button>
    </div>`).join('')}</div>` : ''}
    <button class="btn secundario" data-accion="elegir-cambio" data-lado="${lado}">${ps.length ? `Cambiar piezas (${ps.length})` : lado === 'salen' ? 'Elegir lo que sale' : 'Elegir lo que entra'}</button>`;
}
function opcionesDestino() {
  const sel = borrador.destino, op = (v, t) => `<option value="${v}" ${v === sel ? 'selected' : ''}>${t}</option>`;
  return `${op('', '— Elige un sitio —')}
    ${puedenVolver() ? op('__antes', 'Cada cosa a donde estaba antes') : ''}
    ${estado.ubicaciones.filter(u => u.id !== borrador.lugar_id).map(u => op(u.id, esc(u.nombre))).join('')}
    <option value="__nuevo">＋ Añadir un lugar nuevo…</option>`;
}
function repintarCambio() {
  if (!borrador.salen.length || (borrador.destino === '__antes' && !puedenVolver())) borrador.destino = '';
  pintar();
}

// ---------- Revisión de publicaciones importadas de Instagram ----------
function vistaRevisar() {
  const m = estado.porRevisar[0];
  const deshacer = ultimaDecision ? `<button class="btn peligro" style="color:var(--accent)" data-accion="revisar-deshacer">↶ Deshacer la anterior</button>` : '';
  if (!m) return `<div class="pagina">
    ${cabecera('Revisar Instagram', { volver: true })}
    <div class="vacio"><div class="ico">${ICONOS.hecho}</div><b>¡Terminado!</b><br>Ya has revisado todas tus publicaciones.<br>Las mesas están en «Mis mesas».</div>
    <div class="botonera"><a class="btn" href="#/mesas">Ver mis mesas</a>${deshacer}</div>
  </div>${navegacion('mesas')}`;
  return `<div class="pagina">
    ${cabecera('¿Es una mesa?', { volver: true })}
    <p class="subtitulo">${plural(estado.porRevisar.length, 'publicación', 'publicaciones')} por revisar · publicada el ${fechaLarga(m.fecha)}</p>
    ${galeria(m.fotos, ICONOS.camara)}
    ${m.notas ? `<div class="pie-foto notas">${esc(m.notas)}</div>` : ''}
    <div class="campo"><label for="f-rev-titulo">Nombre de la mesa <span class="ayuda">— cámbialo si quieres</span></label>
      <input class="entrada" id="f-rev-titulo" value="${esc(m.titulo)}" autocapitalize="sentences"></div>
    <div class="botonera">
      <button class="btn" data-accion="revisar-si">✓ Sí, es una mesa</button>
      <button class="btn secundario" data-accion="revisar-si" data-piezas="1">✓ Sí, y apuntar qué piezas usé</button>
      <button class="btn secundario" data-accion="revisar-no">✗ No es una mesa</button>
      <button class="btn peligro" style="color:var(--muted)" data-accion="revisar-luego">Decidir más tarde</button>
      ${deshacer}
    </div>
  </div>${navegacion('mesas')}`;
}

// ---------- Ideas ----------
function ultimoUso(p) {
  return usosDePieza(p.id).reduce((max, m) => (m.fecha && m.fecha > max ? m.fecha : max), '');
}
function vistaIdeas() {
  const hoyStr = hoy(), anio = Number(hoyStr.slice(0, 4));
  const haceUnAnio = `${anio - 1}${hoyStr.slice(4)}`;

  // Otros años por estas fechas: mesas de hace un año o más, ±10 días en el calendario
  const diaDelAnio = f => { const d = new Date(f + 'T00:00:00'); return (Date.UTC(2001, d.getMonth(), d.getDate()) - Date.UTC(2001, 0, 1)) / 864e5; };
  const hoyDia = diaDelAnio(hoyStr);
  const recuerdos = estado.mesas.filter(m => m.fecha && diasHasta(m.fecha) < -300 &&
    Math.min(Math.abs(diaDelAnio(m.fecha) - hoyDia), 365 - Math.abs(diaDelAnio(m.fecha) - hoyDia)) <= 10);

  // Piezas olvidadas: nunca usadas, o la última vez hace más de un año, y sin mesa prevista
  const conUso = estado.piezas.map(p => ({ p, ultimo: ultimoUso(p) }));
  const olvidadas = conUso.filter(x => (!x.ultimo || x.ultimo < haceUnAnio) && !mesasDePieza(x.p.id).some(esProxima))
    .sort((a, b) => (a.ultimo || '').localeCompare(b.ultimo || ''));

  // Imprescindibles: las más usadas
  const usos = estado.piezas.map(p => ({ p, n: usosDePieza(p.id).length })).filter(x => x.n > 0)
    .sort((a, b) => b.n - a.n).slice(0, 10);

  return `<div class="pagina">
    ${cabecera('Ideas')}
    <p class="subtitulo">Inspiración para tus próximas mesas.</p>
    <h2 class="seccion">${ICONOS.bolsa} Lo que busco</h2>
    <p class="subtitulo">${estado.deseos.length ? 'Míralo cuando vayas a un mercadillo o a una tienda.' : 'Apunta lo que te falta o lo que te gustaría encontrar.'}</p>
    ${estado.deseos.length ? `<div class="lista" style="margin-bottom:12px">${estado.deseos.map(filaDeseo).join('')}</div>` : ''}
    <a class="btn secundario" href="#/deseo/nueva">＋ Apuntar algo que busco</a>
    ${recuerdos.length ? `<h2 class="seccion">${ICONOS.calendario} Otros años por estas fechas</h2>
      <p class="subtitulo">Mesas que montaste por estos días hace un año o más.</p>
      <div class="lista">${recuerdos.map(filaMesa).join('')}</div>` : ''}
    <h2 class="seccion">${ICONOS.luna} Piezas olvidadas</h2>
    ${olvidadas.length ? `<p class="subtitulo">${plural(olvidadas.length, 'pieza lleva', 'piezas llevan')} más de un año sin salir en una mesa (o no ha salido nunca). ¿Les das una oportunidad?</p>
      <div class="carrusel">${olvidadas.slice(0, 24).map(x => tarjetaPieza(x.p, { meta: x.ultimo ? 'Última vez: ' + mesCorto(x.ultimo) : 'Nunca en una mesa' })).join('')}</div>`
      : `<p class="subtitulo">${estado.piezas.length ? '¡Ninguna! Has usado todas tus piezas en el último año.' : 'Aquí aparecerán las piezas que llevas tiempo sin usar.'}</p>`}
    <h2 class="seccion">${ICONOS.estrella} Tus imprescindibles</h2>
    ${usos.length ? `<p class="subtitulo">Las piezas que más sacas.</p>
      <div class="carrusel">${usos.map(x => tarjetaPieza(x.p, { meta: `Usada ${x.n === 1 ? 'una vez' : x.n + ' veces'}` })).join('')}</div>`
      : `<p class="subtitulo">Cuando apuntes mesas con sus piezas, aquí verás las que más usas.</p>`}
    <h2 class="seccion">${ICONOS.idea} Mi tablero de inspiración</h2>
    <p class="subtitulo">Guarda mesas que te gusten: capturas de Instagram, revistas, escaparates…</p>
    <a class="btn secundario" href="#/inspiracion/nueva">＋ Guardar una inspiración</a>
    ${estado.inspiraciones.length ? `<div class="rejilla">${estado.inspiraciones.map(tarjetaInspiracion).join('')}</div>` : ''}
  </div>${navegacion('ideas')}`;
}
function filaDeseo(d) {
  const p = pieza(d.pieza_id);
  const foto = d.fotos?.[0] || p?.fotos?.[0];
  return `<a class="fila" href="#/deseo/${d.id}/editar">
    <div class="miniatura">${fotoOIcono(foto, ICONOS.bolsa)}</div>
    <div class="txt"><div class="nombre">${esc(d.descripcion)}</div>
      ${p ? `<div class="meta">Para completar: ${esc(p.nombre)}</div>` : ''}
      ${d.notas ? `<div class="meta">${esc(d.notas)}</div>` : ''}</div>
    <div class="flecha">›</div>
  </a>`;
}
function vistaFormDeseo(id, piezaId) {
  const d = id ? deseo(id) : null;
  if (id && !d) return noEncontrado();
  const clave = 'deseo:' + (id || 'nueva:' + (piezaId || ''));
  if (!borrador || borrador.clave !== clave) {
    borrador = {
      clave, id: d?.id, descripcion: d?.descripcion || '', pieza_id: d?.pieza_id || piezaId || '', notas: d?.notas || '',
      fotos: (d?.fotos || []).map(ruta => ({ ruta })), fotosQuitadas: [],
    };
  }
  const b = borrador;
  const piezas = [...estado.piezas].sort((x, y) => x.nombre.localeCompare(y.nombre, 'es'));
  return `<div class="pagina sin-nav">
    ${cabecera(id ? 'Lo que busco' : 'Apuntar algo que busco', { volver: true })}
    <div class="campo"><label for="f-desc">¿Qué buscas o qué te falta?</label>
      <input class="entrada" id="f-desc" data-campo="descripcion" value="${esc(b.descripcion)}" placeholder="Ej.: 2 platos hondos, servilleteros dorados…" autocapitalize="sentences"></div>
    <div class="campo"><label for="f-dpieza">¿Es para completar algo que ya tienes? <span class="ayuda">(opcional)</span></label>
      <select class="entrada" id="f-dpieza" data-campo="pieza_id">
        <option value="">— No, es algo nuevo —</option>
        ${piezas.map(p => `<option value="${p.id}" ${p.id === b.pieza_id ? 'selected' : ''}>${esc(p.nombre)}</option>`).join('')}
      </select></div>
    <div class="campo"><label for="f-dnotas">Notas <span class="ayuda">(opcional)</span></label>
      <textarea class="entrada" id="f-dnotas" data-campo="notas" placeholder="Medidas, dónde buscarlo, cuánto pagarías…">${esc(b.notas)}</textarea></div>
    <div class="campo"><span class="et">Foto <span class="ayuda">(opcional: algo parecido, el sello de la marca…)</span></span>
      <div class="fotos-editor" id="fotosEditor">${editorFotos()}</div></div>
    <div class="botonera">
      <button class="btn" data-accion="guardar-deseo">Guardar</button>
      ${id ? `<button class="btn secundario" data-accion="conseguido-deseo" data-id="${id}">${ICONOS.hecho} ¡Ya lo tengo!</button>` : ''}
      <button class="btn secundario" data-accion="volver">Cancelar</button>
    </div>
  </div>`;
}
function tarjetaInspiracion(i) {
  return `<button class="tarjeta" data-accion="ir" data-href="#/inspiracion/${i.id}">
    <div class="foto">${fotoOIcono(i.fotos?.[0], ICONOS.idea)}</div>
    ${i.nota ? `<div class="txt"><div class="nombre" style="font-weight:500">${esc(i.nota)}</div></div>` : ''}
  </button>`;
}
function vistaInspiracion(id) {
  const i = inspiracion(id);
  if (!i) return noEncontrado();
  return `<div class="pagina">
    ${cabecera('', { volver: true, derecha: `<a class="btn secundario pequeno" href="#/inspiracion/${id}/editar">Editar</a>` })}
    ${galeria(i.fotos, ICONOS.idea)}
    ${i.nota ? `<p class="notas" style="font-size:20px">${esc(i.nota)}</p>` : ''}
    ${enlaceSeguro(i.enlace) ? `<a class="btn secundario" href="${esc(i.enlace)}" target="_blank" rel="noopener">Abrir el enlace original ›</a>` : ''}
    <p class="subtitulo" style="margin-top:16px">Guardada el ${fechaLarga((i.created_at || '').slice(0, 10) || null)}</p>
    <div class="botonera"><button class="btn peligro" data-accion="borrar-inspiracion" data-id="${id}">Borrar esta inspiración</button></div>
  </div>${navegacion('ideas')}`;
}
function vistaFormInspiracion(id) {
  const i = id ? inspiracion(id) : null;
  if (id && !i) return noEncontrado();
  if (!borrador || borrador.clave !== 'insp:' + (id || 'nueva')) {
    borrador = {
      clave: 'insp:' + (id || 'nueva'), id: i?.id, nota: i?.nota || '', enlace: i?.enlace || '',
      fotos: (i?.fotos || []).map(ruta => ({ ruta })), fotosQuitadas: [],
    };
  }
  const b = borrador;
  return `<div class="pagina sin-nav">
    ${cabecera(id ? 'Editar inspiración' : 'Nueva inspiración', { volver: true })}
    <div class="campo"><span class="et">Foto o captura</span><div class="fotos-editor" id="fotosEditor">${editorFotos()}</div></div>
    <div class="campo"><label for="f-nota">¿Qué te gusta de esta mesa?</label>
      <textarea class="entrada" id="f-nota" data-campo="nota" placeholder="Ej.: la combinación de verde y dorado, los bajoplatos de mimbre…">${esc(b.nota)}</textarea></div>
    <div class="campo"><label for="f-enlace">Enlace <span class="ayuda">(opcional)</span></label>
      <input class="entrada" id="f-enlace" type="url" inputmode="url" autocapitalize="off" data-campo="enlace" value="${esc(b.enlace)}" placeholder="Si es de Instagram o una web, pégalo aquí"></div>
    <div class="botonera">
      <button class="btn" data-accion="guardar-inspiracion">Guardar</button>
      <button class="btn secundario" data-accion="volver">Cancelar</button>
    </div>
  </div>`;
}

const noEncontrado = () => `<div class="pagina">${cabecera('', { volver: true })}<div class="vacio"><div class="ico">${ICONOS.duda}</div>Esto ya no existe.</div></div>${navegacion('')}`;

// =====================================================================
//  Selector de piezas (pantalla completa encima del formulario de mesa)
// =====================================================================
function abrirSelector() {
  filtro.textoSelector = '';
  const capa = document.createElement('div');
  capa.className = 'capa'; capa.id = 'selector';
  capa.innerHTML = `<div class="pagina sin-nav" style="padding-bottom:0">
      <div class="cabecera"><h1>Elige las piezas</h1></div>
      <p class="subtitulo">${borrador.esCambio ? (borrador.lado === 'salen' ? 'Toca lo que vas a quitar de aquí.' : 'Toca lo que vas a poner aquí.') : borrador.esVajilla ? 'Toca las que forman esta vajilla.' : borrador.futura ? 'Toca las que vas a usar.' : 'Toca las que usaste en esta mesa.'}</p>
      <input class="buscador" id="buscarSelector" type="search" placeholder="Buscar…" autocomplete="off">
      <div id="vajillasSelector">${vajillasSelector()}</div>
      <div id="resultadosSelector">${resultadosSelector()}</div>
    </div>
    <div class="pie"><button class="btn" data-accion="cerrar-selector" id="listoSelector">${textoListo()}</button></div>`;
  document.body.appendChild(capa);
  document.body.style.overflow = 'hidden';
  cargarFotos(capa);
}
const textoListo = () => `Listo${borrador.pieza_ids.length ? ` · ${plural(borrador.pieza_ids.length, 'pieza', 'piezas')}` : ''}`;
// Al elegir piezas para una mesa o un cambio de armario, cada vajilla se puede poner entera de un toque
const elegibles = () => (borrador.esCambio ? candidatas(borrador.lado) : estado.piezas);
const elegiblesDeVajilla = id => elegibles().filter(p => p.vajilla_id === id);
const vajillaPuesta = id => elegiblesDeVajilla(id).every(p => borrador.pieza_ids.includes(p.id));
function vajillasSelector() {
  const con = borrador.esVajilla ? [] : estado.vajillas.filter(v => elegiblesDeVajilla(v.id).length);
  return con.length ? `<div class="chips">${con.map(v =>
    `<button class="chip ${vajillaPuesta(v.id) ? 'sel' : ''}" data-accion="selector-vajilla" data-id="${v.id}">${ICONOS.vajilla} ${esc(v.nombre)}</button>`).join('')}</div>` : '';
}
function resultadosSelector() {
  if (!estado.piezas.length) return `<div class="vacio">Primero añade piezas a tu colección.</div>`;
  const posibles = new Set(elegibles());
  const lista = filtrarPiezas(filtro.textoSelector, null).filter(p => posibles.has(p));
  if (!lista.length) return `<div class="vacio"><div class="ico">${ICONOS.lupa}</div>No hay nada que coincida.</div>`;
  return `<div class="rejilla">${lista.map(p => tarjetaPieza(p, {
    seleccionable: true, sel: borrador.pieza_ids.includes(p.id),
    // Una pieza solo puede ser de una vajilla: si ya está en otra, se avisa
    meta: borrador.esVajilla && vajilla(p.vajilla_id) && p.vajilla_id !== borrador.id ? `Ahora en «${esc(vajilla(p.vajilla_id).nombre)}»` : null,
  })).join('')}</div>`;
}
function cerrarSelector() {
  document.getElementById('selector')?.remove();
  document.body.style.overflow = '';
  if (borrador.esCambio) {
    const b = borrador;
    b[b.lado] = b.pieza_ids;
    if (b.lado === 'salen' && !b.destino && puedenVolver()) b.destino = '__antes';
    b.lado = ''; b.pieza_ids = [];
    repintarCambio();
    return;
  }
  const cont = document.getElementById('piezasMesa');
  if (cont) { cont.innerHTML = piezasDeBorrador(); cargarFotos(cont); }
}

function verFoto(src) {
  const v = document.createElement('div');
  v.className = 'visor';
  v.innerHTML = `<img src="${esc(src)}" alt=""><button aria-label="Cerrar">✕</button>`;
  v.addEventListener('click', () => v.remove());
  document.body.appendChild(v);
}

// =====================================================================
//  Rutas y pintado
// =====================================================================
function pintar() {
  const ruta = rutaActual();
  // Cada entrada del historial recuerda de qué pantalla se venía
  if (!history.state) history.replaceState({ previa: rutaAnterior }, '');
  const partes = ruta.split('/').filter(Boolean);
  const esForm = ['editar', 'cambio'].includes(partes.at(-1)) || ['nueva', 'planificar'].includes(partes[1]);
  if (!esForm) borrador = null;
  document.getElementById('selector')?.remove();
  document.querySelector('.visor')?.remove();
  document.body.style.overflow = '';

  let html;
  if (!sesion) html = vistaAcceso();
  else {
    const [a, b, c] = partes;
    if (!a) html = vistaColeccion();
    else if (a === 'pieza' && b === 'nueva') html = vistaFormPieza(null, c);
    else if (a === 'pieza' && c === 'editar') html = vistaFormPieza(b);
    else if (a === 'pieza') html = vistaPieza(b);
    else if (a === 'mesas') html = vistaMesas();
    else if (a === 'mesa' && b === 'nueva') html = vistaFormMesa(null);
    else if (a === 'mesa' && b === 'planificar') html = vistaFormMesa(null, true);
    else if (a === 'mesa' && c === 'editar') html = vistaFormMesa(b);
    else if (a === 'mesa') html = vistaMesa(b);
    else if (a === 'revisar') html = vistaRevisar();
    else if (a === 'ideas') html = vistaIdeas();
    else if (a === 'deseo' && b === 'nueva') html = vistaFormDeseo(null, c);
    else if (a === 'deseo' && c === 'editar') html = vistaFormDeseo(b);
    else if (a === 'inspiracion' && b === 'nueva') html = vistaFormInspiracion(null);
    else if (a === 'inspiracion' && c === 'editar') html = vistaFormInspiracion(b);
    else if (a === 'inspiracion') html = vistaInspiracion(b);
    else if (a === 'vajillas') html = vistaVajillas();
    else if (a === 'vajilla' && b === 'nueva') html = vistaFormVajilla(null);
    else if (a === 'vajilla' && c === 'editar') html = vistaFormVajilla(b);
    else if (a === 'vajilla') html = vistaVajilla(b);
    else if (a === 'lugares') html = vistaLugares();
    else if (a === 'lugar' && c === 'cambio') html = vistaCambio(b);
    else if (a === 'lugar') html = vistaLugar(b);
    else html = noEncontrado();
  }
  if (esForm && borrador && !borrador.inicial) { borrador.ruta = ruta; borrador.inicial = huella(borrador); }
  $app.innerHTML = (backend?.demo && sesion ? `<div class="aviso-demo">Modo prueba · los datos solo se guardan en este navegador</div>` : '') + html;
  if (ruta !== rutaAnterior) window.scrollTo(0, 0);
  rutaAnterior = ruta;
  cargarFotos($app);
}

const ir = h => { location.hash = h; };
const rutaActual = () => location.hash.replace(/^#/, '') || '/';
// Cambia de pantalla sin dejar la actual en el historial
function sustituir(hash) {
  history.replaceState({ previa: history.state?.previa ?? null }, '', hash);
  pintar();
}
const retroceder = () => (history.state?.previa ? history.back() : sustituir('#/'));

// Aviso antes de perder lo escrito en un formulario
const huella = b => JSON.stringify({ ...b, inicial: undefined, ruta: undefined });
const sinGuardar = () => !!borrador?.inicial && huella(borrador) !== borrador.inicial;
const puedeSalir = () => !sinGuardar() || confirm('¿Salir sin guardar? Se perderá lo que has puesto.');

// Tras guardar: vuelve a la ficha si se venía de ella; si no, la pone en lugar del formulario
function trasGuardar(b, hash) {
  const sigueAqui = rutaActual() === b.ruta;
  if (borrador === b) borrador = null;
  if (!sigueAqui) pintar();
  else if (!hash || history.state?.previa === hash.slice(1)) retroceder();
  else sustituir(hash);
}

// =====================================================================
//  Acciones (un único escuchador para toda la app)
// =====================================================================
const acciones = {
  recargar: () => location.reload(),
  ir: el => ir(el.dataset.href),
  volver: () => { if (puedeSalir()) { borrador = null; retroceder(); } },
  'filtrar-tipo': el => {
    filtro.tipo = el.dataset.v || null;
    document.querySelectorAll('[data-accion="filtrar-tipo"]').forEach(c => c.classList.toggle('sel', (c.dataset.v || null) === filtro.tipo));
    refrescarResultados();
  },
  'ver-foto': el => el.src && verFoto(el.src),

  'elegir-tipo': el => {
    borrador.tipo = borrador.tipo === el.dataset.v ? '' : el.dataset.v;
    document.querySelectorAll('#tipos .chip').forEach(c => c.classList.toggle('sel', c.dataset.v === borrador.tipo));
    borrador.subtipo = '';
    const cont = document.getElementById('subtipos');
    cont.innerHTML = bloqueSubtipos();
    if (borrador.tipo) cont.scrollIntoView({ behavior: 'smooth', block: 'center' });   // si no, quedan fuera de la pantalla
    document.getElementById('etCantidad').textContent = preguntaCantidad(borrador);
  },
  'elegir-subtipo': el => {
    borrador.subtipo = borrador.subtipo === el.dataset.v ? '' : el.dataset.v;
    document.querySelectorAll('#subtipos .chip').forEach(c => c.classList.toggle('sel', c.dataset.v === borrador.subtipo));
    document.getElementById('etCantidad').textContent = preguntaCantidad(borrador);
  },
  'elegir-color': el => {
    const c = el.dataset.v, i = borrador.colores.indexOf(c);
    i >= 0 ? borrador.colores.splice(i, 1) : borrador.colores.push(c);
    el.classList.toggle('sel', i < 0);
  },
  cantidad: el => {
    borrador.cantidad = Math.max(1, borrador.cantidad + Number(el.dataset.v));
    document.getElementById('cantidad').textContent = borrador.cantidad;
  },
  'quitar-foto': el => {
    const [f] = borrador.fotos.splice(Number(el.dataset.i), 1);
    if (f.ruta) borrador.fotosQuitadas.push(f.ruta);
    if (f.url) URL.revokeObjectURL(f.url);
    refrescarFotos();
  },

  'guardar-pieza': el => guardar(el, async () => {
    const b = borrador;
    const rutas = await subirFotos(b);
    const fila = {
      nombre: b.nombre.trim() || tipoCompleto(b) || 'Sin nombre', tipo: b.tipo || null,
      subtipo: b.subtipo || null, medida: b.medida.trim() || null, marca: b.marca.trim() || null,
      cantidad: b.cantidad, colores: b.colores, ubicacion_id: b.ubicacion_id || null,
      ubicacion_anterior_id: anteriorAlMover(pieza(b.id), b.ubicacion_id || null), vajilla_id: b.vajilla_id || null, notas: b.notas.trim() || null,
      fotos: rutas, updated_at: new Date().toISOString(),
    };
    if (b.id) fila.id = b.id;
    const guardada = await backend.guardar('piezas', fila);
    await backend.borrarFotos(b.fotosQuitadas).catch(() => {});
    reemplazar(estado.piezas, guardada);
    aviso('Guardado ✓');
    trasGuardar(b, '#/pieza/' + guardada.id);
  }),
  'borrar-pieza': async el => {
    const p = pieza(el.dataset.id);
    if (!confirm(`¿Seguro que quieres borrar «${p.nombre}»? No se puede deshacer.`)) return;
    try {
      await backend.borrar('piezas', p.id);
      await backend.borrarFotos(p.fotos || []).catch(() => {});
      estado.piezas = estado.piezas.filter(x => x.id !== p.id);
      aviso('Borrada');
      retroceder();
    } catch (e) { fallo(e); }
  },

  'abrir-selector': abrirSelector,
  'cerrar-selector': cerrarSelector,
  'selector-marcar': el => {
    const id = el.dataset.id, i = borrador.pieza_ids.indexOf(id);
    i >= 0 ? borrador.pieza_ids.splice(i, 1) : borrador.pieza_ids.push(id);
    el.classList.toggle('sel', i < 0);
    document.getElementById('listoSelector').textContent = textoListo();
    document.getElementById('vajillasSelector').querySelectorAll('.chip').forEach(c => c.classList.toggle('sel', vajillaPuesta(c.dataset.id)));
  },
  'selector-vajilla': el => {
    const ids = elegiblesDeVajilla(el.dataset.id).map(p => p.id), quitar = vajillaPuesta(el.dataset.id);
    borrador.pieza_ids = borrador.pieza_ids.filter(x => !ids.includes(x));
    if (!quitar) borrador.pieza_ids.push(...ids);
    document.querySelectorAll('#resultadosSelector .tarjeta').forEach(t => t.classList.toggle('sel', borrador.pieza_ids.includes(t.dataset.id)));
    document.querySelectorAll('#vajillasSelector .chip').forEach(c => c.classList.toggle('sel', vajillaPuesta(c.dataset.id)));
    document.getElementById('listoSelector').textContent = textoListo();
  },
  'quitar-pieza-mesa': el => {
    borrador.pieza_ids = borrador.pieza_ids.filter(x => x !== el.dataset.id);
    const cont = document.getElementById('piezasMesa');
    cont.innerHTML = piezasDeBorrador(); cargarFotos(cont);
  },
  'guardar-mesa': el => guardar(el, async () => {
    const b = borrador;
    const rutas = await subirFotos(b);
    const fila = {
      titulo: b.titulo.trim() || 'Mesa sin título', fecha: b.fecha || null, invitados: b.invitados.trim() || null,
      notas: b.notas.trim() || null, fotos: rutas, pieza_ids: b.pieza_ids, updated_at: new Date().toISOString(),
      comensales: b.comensales || null,
      publicada_at: b.publicada ? (b.publicada_at || hoy()) : null,
      instagram_url: b.publicada ? normalizarEnlace(b.instagram_url) : null,
    };
    if (b.id) fila.id = b.id;
    const guardada = await backend.guardar('mesas', fila);
    await backend.borrarFotos(b.fotosQuitadas).catch(() => {});
    reemplazar(estado.mesas, guardada); ordenar();
    aviso('Guardado ✓');
    trasGuardar(b, '#/mesa/' + guardada.id);
  }),
  'revisar-si': el => guardar(el, async () => {
    const m = estado.porRevisar[0];
    const titulo = document.getElementById('f-rev-titulo').value.trim() || m.titulo;
    const guardada = await backend.guardar('mesas', { id: m.id, revision: null, titulo, updated_at: new Date().toISOString() });
    estado.porRevisar.shift();
    reemplazar(estado.mesas, guardada); ordenar();
    ultimaDecision = { id: m.id, titulo: m.titulo };
    aviso('Guardada en tus mesas ✓');
    if (el.dataset.piezas) { ir(`#/mesa/${m.id}/editar`); return; }
    pintar(); window.scrollTo(0, 0);
  }),
  'revisar-no': el => guardar(el, async () => {
    const m = estado.porRevisar[0];
    await backend.guardar('mesas', { id: m.id, revision: 'descartada', updated_at: new Date().toISOString() });
    estado.porRevisar.shift();
    ultimaDecision = { id: m.id, titulo: m.titulo };
    pintar(); window.scrollTo(0, 0);
  }),
  'revisar-luego': () => {
    estado.porRevisar.push(estado.porRevisar.shift());
    pintar(); window.scrollTo(0, 0);
  },
  'revisar-deshacer': el => guardar(el, async () => {
    const { id, titulo } = ultimaDecision;
    const fila = await backend.guardar('mesas', { id, revision: 'pendiente', titulo, updated_at: new Date().toISOString() });
    estado.mesas = estado.mesas.filter(x => x.id !== id);
    estado.porRevisar.unshift(fila);
    ultimaDecision = null;
    pintar(); window.scrollTo(0, 0);
  }),
  comensales: el => {
    borrador.comensales = Math.max(0, (borrador.comensales || 0) + Number(el.dataset.v));
    document.getElementById('comensales').textContent = borrador.comensales || '—';
    const cont = document.getElementById('piezasMesa');
    cont.innerHTML = piezasDeBorrador(); cargarFotos(cont);
  },
  'marcar-sacado': el => {
    const clave = 'sacar:' + el.dataset.mesa;
    const hechos = new Set(JSON.parse(localStorage.getItem(clave) || '[]'));
    hechos.has(el.dataset.id) ? hechos.delete(el.dataset.id) : hechos.add(el.dataset.id);
    localStorage.setItem(clave, JSON.stringify([...hechos]));
    pintar();
  },
  'marcar-publicada': el => {
    borrador.publicada = el.dataset.v === 'si';
    if (borrador.publicada && !borrador.publicada_at) borrador.publicada_at = hoy();
    document.getElementById('bloqueInsta').innerHTML = bloqueInstagram();
  },
  'filtrar-mesas': el => {
    filtro.mesas = el.dataset.v;
    document.querySelectorAll('[data-accion="filtrar-mesas"]').forEach(c => c.classList.toggle('sel', c.dataset.v === filtro.mesas));
    const cont = document.getElementById('listaMesas');
    cont.innerHTML = listaMesas(); cargarFotos(cont);
  },
  'borrar-mesa': async el => {
    const m = mesa(el.dataset.id);
    if (!confirm(`¿Seguro que quieres borrar la mesa «${m.titulo}»? Las piezas no se borran.`)) return;
    try {
      await eliminarMesa(m);
      estado.mesas = estado.mesas.filter(x => x.id !== m.id);
      aviso('Borrada');
      retroceder();
    } catch (e) { fallo(e); }
  },

  'guardar-deseo': el => guardar(el, async () => {
    const b = borrador;
    if (!b.descripcion.trim()) { alert('Escribe qué buscas.'); throw null; }
    const rutas = await subirFotos(b);
    const fila = { descripcion: b.descripcion.trim(), pieza_id: b.pieza_id || null, notas: b.notas.trim() || null,
      fotos: rutas, updated_at: new Date().toISOString() };
    if (b.id) fila.id = b.id;
    const guardada = await backend.guardar('deseos', fila);
    await backend.borrarFotos(b.fotosQuitadas).catch(() => {});
    reemplazar(estado.deseos, guardada);
    aviso('Apuntado ✓');
    trasGuardar(b);
  }),
  'conseguido-deseo': async el => {
    const d = deseo(el.dataset.id);
    if (!confirm(`¡Qué bien! ¿Quitamos «${d.descripcion}» de la lista?`)) return;
    try {
      await backend.borrar('deseos', d.id);
      await backend.borrarFotos(d.fotos || []).catch(() => {});
      estado.deseos = estado.deseos.filter(x => x.id !== d.id);
      borrador = null;
      aviso('¡Enhorabuena!');
      retroceder();
    } catch (e) { fallo(e); }
  },
  'guardar-inspiracion': el => guardar(el, async () => {
    const b = borrador;
    if (!b.fotos.length && !b.nota.trim()) { alert('Añade al menos una foto o una nota.'); throw null; }
    const rutas = await subirFotos(b);
    const fila = { nota: b.nota.trim() || null, enlace: normalizarEnlace(b.enlace), fotos: rutas, updated_at: new Date().toISOString() };
    if (b.id) fila.id = b.id;
    const guardada = await backend.guardar('inspiraciones', fila);
    await backend.borrarFotos(b.fotosQuitadas).catch(() => {});
    reemplazar(estado.inspiraciones, guardada);
    aviso('Guardada ✓');
    trasGuardar(b, '#/inspiracion/' + guardada.id);
  }),
  'borrar-inspiracion': async el => {
    const i = inspiracion(el.dataset.id);
    if (!confirm('¿Borrar esta inspiración? No se puede deshacer.')) return;
    try {
      await backend.borrar('inspiraciones', i.id);
      await backend.borrarFotos(i.fotos || []).catch(() => {});
      estado.inspiraciones = estado.inspiraciones.filter(x => x.id !== i.id);
      aviso('Borrada');
      retroceder();
    } catch (e) { fallo(e); }
  },

  'guardar-vajilla': el => guardar(el, async () => {
    const b = borrador, nombre = b.nombre.trim();
    if (!nombre) { alert('Ponle un nombre a la vajilla.'); throw null; }
    const guardada = await backend.guardar('vajillas', b.id ? { id: b.id, nombre } : { nombre });
    b.id = guardada.id;   // si algo falla a medias, al reintentar no se crea otra
    reemplazar(estado.vajillas, guardada); ordenar();
    const cambian = estado.piezas.filter(p => (p.vajilla_id === b.id) !== b.pieza_ids.includes(p.id));
    for (const p of cambian) {
      reemplazar(estado.piezas, await backend.guardar('piezas', {
        id: p.id, vajilla_id: b.pieza_ids.includes(p.id) ? b.id : null, updated_at: new Date().toISOString() }));
    }
    aviso('Guardada ✓');
    trasGuardar(b, '#/vajilla/' + b.id);
  }),
  'borrar-vajilla': async el => {
    const v = vajilla(el.dataset.id);
    if (!confirm(`¿Deshacer la vajilla «${v.nombre}»?\n\nSus piezas NO se borran; quedarán sueltas.`)) return;
    try {
      await backend.borrar('vajillas', v.id);
      estado.vajillas = estado.vajillas.filter(x => x.id !== v.id);
      estado.piezas.forEach(p => { if (p.vajilla_id === v.id) p.vajilla_id = null; });
      aviso('Hecho');
      retroceder();
    } catch (e) { fallo(e); }
  },

  'devolver-vajilla': async el => {
    const v = vajilla(el.dataset.id), ps = piezasDeVajilla(v.id).filter(lugarAnterior);
    const sitios = [...new Set(ps.map(p => lugarAnterior(p).nombre))];
    if (!confirm(`¿Llevar ${plural(ps.length, 'pieza', 'piezas')} de «${v.nombre}» a ${sitios.map(s => `«${s}»`).join(' y ')}?`)) return;
    await guardar(el, async () => {
      await moverPiezas(ps.map(p => [p, lugarAnterior(p).id]));
      aviso('Cambio hecho ✓');
      pintar();
    });
  },
  'elegir-cambio': el => {
    borrador.lado = el.dataset.lado;
    borrador.pieza_ids = [...borrador[borrador.lado]];
    abrirSelector();
  },
  'quitar-del-cambio': el => {
    borrador[el.dataset.lado] = borrador[el.dataset.lado].filter(x => x !== el.dataset.id);
    repintarCambio();
  },
  'traer-anteriores': () => {
    borrador.entran = [...new Set([...borrador.entran, ...estabanAqui().map(p => p.id)])];
    repintarCambio();
  },
  'hacer-cambio': el => guardar(el, async () => {
    const b = borrador;
    if (!b.salen.length && !b.entran.length) { alert('Elige primero qué sale o qué entra.'); throw null; }
    if (b.salen.length && !b.destino) { alert('Elige adónde va lo que sale.'); throw null; }
    // Si falló a medias y se repite, lo que ya se movió no se vuelve a tocar
    const salen = b.salen.map(pieza).filter(p => p?.ubicacion_id === b.lugar_id);
    const entran = b.entran.map(pieza).filter(Boolean);
    await moverPiezas([
      ...salen.map(p => [p, b.destino === '__antes' ? lugarAnterior(p).id : b.destino]),
      ...entran.map(p => [p, b.lugar_id]),
    ]);
    aviso('Cambio hecho ✓');
    trasGuardar(b, '#/lugar/' + b.lugar_id);
  }),

  'nuevo-lugar': async () => { if (await crearLugar()) pintar(); },
  'renombrar-lugar': async el => {
    const u = ubicacion(el.dataset.id);
    const nombre = prompt('Nuevo nombre del lugar:', u.nombre)?.trim();
    if (!nombre || nombre === u.nombre) return;
    try { reemplazar(estado.ubicaciones, await backend.guardar('ubicaciones', { id: u.id, nombre })); ordenar(); pintar(); }
    catch (e) { fallo(e); }
  },
  'borrar-lugar': async el => {
    const u = ubicacion(el.dataset.id);
    const n = estado.piezas.filter(p => p.ubicacion_id === u.id).length;
    if (!confirm(`¿Borrar el lugar «${u.nombre}»?${n ? `\n\nLas ${n} piezas que hay aquí NO se borran; quedarán «sin lugar indicado».` : ''}`)) return;
    try {
      await backend.borrar('ubicaciones', u.id);
      estado.ubicaciones = estado.ubicaciones.filter(x => x.id !== u.id);
      estado.piezas.forEach(p => { if (p.ubicacion_id === u.id) p.ubicacion_id = null; if (p.ubicacion_anterior_id === u.id) p.ubicacion_anterior_id = null; });
      retroceder();
    } catch (e) { fallo(e); }
  },
  salir: async () => {
    if (!confirm('¿Cerrar sesión? Tendrás que volver a escribir tu correo y contraseña.')) return;
    await backend.salir(); sesion = null; ir('#/'); pintar();
  },
};

async function guardar(boton, trabajo) {
  if (boton.disabled) return;
  boton.disabled = true; const texto = boton.innerHTML; boton.textContent = 'Guardando…';
  try { await trabajo(); }
  catch (e) { if (e) fallo(e); boton.disabled = false; boton.innerHTML = texto; }
}
async function subirFotos(b) {
  const rutas = [];
  for (const f of b.fotos) {
    if (f.blob) { f.ruta = await backend.subirFoto(f.blob, await comprimir(f.blob, 600, 0.7)); URL.revokeObjectURL(f.url); delete f.blob; }
    rutas.push(f.ruta);
  }
  return rutas;
}
function reemplazar(lista, fila) {
  const i = lista.findIndex(x => x.id === fila.id);
  if (i >= 0) lista[i] = fila; else lista.unshift(fila);
}
async function crearLugar() {
  const nombre = prompt('¿Cómo se llama el lugar?\nEj.: «Aparador del comedor – cajón 2»')?.trim();
  if (!nombre) return null;
  try { const u = await backend.guardar('ubicaciones', { nombre }); estado.ubicaciones.push(u); ordenar(); return u; }
  catch (e) { fallo(e); return null; }
}
async function crearVajilla() {
  const nombre = prompt('¿Cómo se llama la vajilla?\nEj.: «La Cartuja azul»')?.trim();
  if (!nombre) return null;
  try { const v = await backend.guardar('vajillas', { nombre }); estado.vajillas.push(v); ordenar(); return v; }
  catch (e) { fallo(e); return null; }
}
function refrescarResultados() {
  const cont = document.getElementById('resultados');
  if (cont) { cont.innerHTML = resultadosColeccion(); cargarFotos(cont); }
}
function refrescarFotos() {
  const cont = document.getElementById('fotosEditor');
  cont.innerHTML = editorFotos(); cargarFotos(cont);
}

document.addEventListener('click', e => {
  const el = e.target.closest('[data-accion]');
  if (!el || !acciones[el.dataset.accion]) return;
  e.preventDefault();
  acciones[el.dataset.accion](el);
});

document.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.campo && borrador && t.value !== '__nuevo') borrador[t.dataset.campo] = t.value;
  if (t.id === 'buscar') { filtro.texto = t.value; refrescarResultados(); }
  if (t.id === 'buscarMesas') {
    filtro.textoMesas = t.value;
    const cont = document.getElementById('listaMesas');
    cont.innerHTML = listaMesas(); cargarFotos(cont);
  }
  if (t.id === 'buscarSelector') {
    filtro.textoSelector = t.value;
    const cont = document.getElementById('resultadosSelector');
    cont.innerHTML = resultadosSelector(); cargarFotos(cont);
  }
});

document.addEventListener('change', async e => {
  const t = e.target;
  if (t.id === 'f-lugar' && t.value === '__nuevo') {
    const b = borrador, u = await crearLugar();
    if (u) b.ubicacion_id = u.id;   // si cancela, se queda el que tenía
    t.innerHTML = opcionesLugar(b.ubicacion_id);
    t.value = b.ubicacion_id;
  }
  if (t.id === 'f-destino' && t.value === '__nuevo') {
    const b = borrador, u = await crearLugar();
    if (u) b.destino = u.id;
    t.innerHTML = opcionesDestino();
    t.value = b.destino;
  }
  if (t.id === 'f-vajilla' && t.value === '__nuevo') {
    const b = borrador, v = await crearVajilla();
    if (v) b.vajilla_id = v.id;
    t.innerHTML = opcionesVajilla(b.vajilla_id);
    t.value = b.vajilla_id;
  }
  if (t.id === 'entradaFoto' && t.files.length) {
    const b = borrador, archivos = [...t.files];
    const etiqueta = t.closest('label');
    etiqueta.querySelector('span').innerHTML = `<span class="ico">${ICONOS.reloj}</span>Preparando…`;
    try {
      for (const f of archivos) {
        const blob = await comprimir(f);
        b.fotos.push({ blob, url: URL.createObjectURL(blob) });
      }
    } catch (err) { fallo(new Error('No se pudo leer la foto.')); }
    if (borrador === b) refrescarFotos();   // puede haber salido del formulario mientras tanto
  }
});

document.addEventListener('submit', async e => {
  if (e.target.id !== 'formAcceso') return;
  e.preventDefault();
  const boton = e.target.querySelector('button');
  boton.disabled = true; boton.textContent = 'Entrando…';
  try {
    await backend.entrar(document.getElementById('email').value.trim(), document.getElementById('clave').value);
    sesion = await backend.sesion();
    await cargar();
    pintar();
  } catch (err) {
    $app.innerHTML = vistaAcceso(/invalid/i.test(err.message) ? 'Correo o contraseña incorrectos.' : esFalloDeRed(err) ? 'No hay conexión. Comprueba que tienes internet.' : 'No se pudo entrar: ' + err.message);
  }
});

// Al volver a la app, traer cambios hechos desde otro dispositivo
document.addEventListener('visibilitychange', async () => {
  if (document.visibilityState !== 'visible' || !sesion || borrador || document.getElementById('selector')) return;
  try { await cargar(); pintar(); } catch { /* sin conexión: seguimos con lo que hay */ }
});

window.addEventListener('hashchange', () => {
  // Al salir de un formulario deslizando el dedo: si dice que no, se vuelve a él con todo como estaba
  if (borrador && rutaActual() !== borrador.ruta) {
    if (!puedeSalir()) { history.forward(); return; }
    borrador = null;
  }
  pintar();
});

// =====================================================================
//  Arranque
// =====================================================================
function pantallaProblema(titulo, texto) {
  $app.innerHTML = `<div class="acceso"><div class="logo">${ICONOS.sinred}</div><h1>${titulo}</h1>
    <p>${texto}</p>
    <button class="btn" data-accion="recargar">Volver a intentarlo</button></div>`;
}
(async function iniciar() {
  const sinConexion = () => pantallaProblema('Sin conexión', 'No se ha podido abrir tu colección, pero no se ha perdido nada.<br>Comprueba que tienes internet.');
  const volverConRed = () => location.reload();
  window.addEventListener('online', volverConRed);
  // Si tarda, se avisa pero se sigue intentando: en cuanto cargue, se abre sola
  const tarda = setTimeout(() => (navigator.onLine
    ? pantallaProblema('Está tardando…', 'Parece que la conexión va lenta. Se abrirá sola en cuanto cargue.') : sinConexion()), 6000);
  try {
    backend = await crearBackend();
    sesion = await backend.sesion();
    if (sesion) await cargar();
    window.removeEventListener('online', volverConRed);
    clearTimeout(tarda);
    pintar();
  } catch (e) {
    console.error(e);
    clearTimeout(tarda);
    if (esFalloDeRed(e)) sinConexion();
    else pantallaProblema('Algo no ha ido bien', 'No se ha podido abrir tu colección, pero no se ha perdido nada.<br>Inténtalo otra vez dentro de un rato.');
  }
})();
