/* ==========================================================
   EcoRuta Alert — app.js  (Etapa 3 · GPS Real via ESP32-S3)
   Guadalupe Victoria, Durango
   ========================================================== */

/* === CONFIG === */
const CONFIG = {
  center: [24.4472, -104.123133],
  zoom: 15,
  tileUrl: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
  tileAttribution:
    '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> · &copy; <a href="https://carto.com/">CARTO</a>',
};

const GPS_URL = 'http://localhost:3000/location';

/* === DATOS DE RUTAS (usados por modales Mi Parada / Admin / Sustentabilidad) === */
const ROUTES = [
  {
    id: 'r1', name: 'Ruta 1 — Centro Histórico', short: 'Centro Histórico',
    truckId: 'DGO-CR-218', color: '#52B788', status: 'active', district: 'D-CH', startTime: '07:00',
    stops: [
      { name: 'Jardín Principal',                  street: 'Av. Hidalgo esq. Av. Juárez',        eta: '07:15', coord: [24.446592, -104.123447] },
      { name: 'Presidencia Municipal',             street: 'Av. Hidalgo s/n',                    eta: '07:35', coord: [24.447200, -104.122900] },
      { name: 'Templo de Guadalupe Victoria',      street: 'Calle Independencia s/n',            eta: '07:58', coord: [24.447800, -104.122200] },
      { name: 'Mercado Municipal',                 street: 'Av. Morelos esq. Av. Galeana',       eta: '08:22', coord: [24.448300, -104.121500] },
      { name: 'DIF Municipal',                     street: 'Calle Juan Aldama s/n',              eta: '08:48', coord: [24.448600, -104.122400] },
      { name: 'Esc. Primaria Benito Juárez',       street: 'Av. 16 de Septiembre s/n',           eta: '09:15', coord: [24.447900, -104.123800] },
      { name: 'CBTIS Plantel Gpe. Victoria',       street: 'Privada CBTIS s/n',                  eta: '09:42', coord: [24.447100, -104.124600] },
      { name: 'Colegio de Bachilleres Plantel 20', street: 'Av. Zaragoza s/n',                   eta: '10:10', coord: [24.446200, -104.124800] },
      { name: 'Clínica IMSS',                      street: 'Av. Corregidora s/n',                eta: '10:38', coord: [24.445600, -104.124100] },
      { name: 'Correos de México',                 street: 'Av. Morelos s/n',                    eta: '11:05', coord: [24.445200, -104.123200] },
      { name: 'Delegación Municipal de Policía',   street: 'Av. Francisco I. Madero s/n',        eta: '11:32', coord: [24.445500, -104.122100] },
      { name: 'Estación Ferrocarril Coah.-Dgo.',   street: 'Calle Ferrocarriles s/n',            eta: '12:00', coord: [24.445900, -104.121200] },
      { name: 'Panteón San Pedro de los Ángeles',  street: 'Calzada Lázaro Cárdenas s/n',        eta: '12:28', coord: [24.445100, -104.120800] },
      { name: 'Unidad Deportiva Municipal',        street: 'Calle Guadalupe Victoria s/n',       eta: '12:55', coord: [24.446100, -104.121000] },
      { name: 'Comisaría de Servicios Mpal.',      street: 'Av. Mártires de Chicago s/n',        eta: '13:22', coord: [24.447100, -104.121200] },
      { name: 'Base Depto. Aseo Urbano',           street: 'Carr. Durango–Torreón (MEX 40) s/n', eta: '13:50', coord: [24.447710, -104.124310] },
    ],
  },
  {
    id: 'r2', name: 'Ruta 2 — Fracc. Las Flores / Norte', short: 'Fracc. Las Flores / Norte',
    truckId: 'DGO-CR-301', color: '#4EA8DE', status: 'active', district: 'D-NE', startTime: '06:45',
    stops: [
      { name: 'Acceso Fracc. Las Flores', street: 'Av. Mártires de Chicago esq. Calle 19', eta: '07:00', coord: [24.449200, -104.121000] },
      { name: 'Calle Amapola',            street: 'Calle Amapola s/n',                     eta: '07:25', coord: [24.450800, -104.119500] },
      { name: 'Calle Azucena',            street: 'Calle Azucena s/n',                     eta: '07:52', coord: [24.452200, -104.118200] },
      { name: 'Calle Girasol',            street: 'Calle Girasol s/n',                     eta: '08:20', coord: [24.453600, -104.116800] },
      { name: 'Calle Azalea',             street: 'Calle Azalea s/n',                      eta: '08:50', coord: [24.454800, -104.115500] },
      { name: 'Calle Clavel',             street: 'Calle Clavel s/n',                      eta: '09:22', coord: [24.455800, -104.114200] },
      { name: 'Cerrada de las Gladiolas', street: 'Cerrada de las Gladiolas s/n',           eta: '09:55', coord: [24.454200, -104.115500] },
      { name: 'Cerrada Los Nardos',       street: 'Cerrada Los Nardos s/n',                 eta: '10:28', coord: [24.452600, -104.116500] },
      { name: 'Cerrada del Iris',         street: 'Cerrada del Iris s/n',                   eta: '11:00', coord: [24.451200, -104.115600] },
      { name: 'Cerrada Alelí',            street: 'Cerrada Alelí s/n',                      eta: '11:35', coord: [24.450000, -104.117100] },
      { name: 'Almacén MEX 40 Norte',     street: 'Calle José Ramón Valdez (MEX 40) s/n',   eta: '12:10', coord: [24.449200, -104.118800] },
      { name: 'Base Depto. Aseo Urbano',  street: 'Carr. Durango–Torreón (MEX 40) s/n',    eta: '13:00', coord: [24.447710, -104.124310] },
    ],
  },
  {
    id: 'r3', name: 'Ruta 3 — Col. Francisco Villa / NW', short: 'Col. Francisco Villa',
    truckId: 'DGO-CR-445', color: '#F4D03F', status: 'standby', district: 'D-NW', startTime: '07:30',
    stops: [
      { name: 'Acceso Col. Francisco Villa',        street: 'Calle Francisco Villa s/n',           eta: '07:45', coord: [24.449400, -104.125800] },
      { name: 'Capilla Col. Francisco Villa',       street: 'Av. 20 de Noviembre s/n',             eta: '08:10', coord: [24.450700, -104.127000] },
      { name: 'Esc. Primaria Col. Francisco Villa', street: 'Calle Aquiles Serdán s/n',            eta: '08:38', coord: [24.452000, -104.128500] },
      { name: 'Av. Niños Héroes de Chapultepec',   street: 'Av. Niños Héroes de Chapultepec s/n', eta: '09:08', coord: [24.453500, -104.130200] },
      { name: 'Cancha Deportiva Col. Villa',        street: 'Calle Jiménez s/n',                   eta: '09:40', coord: [24.455000, -104.130800] },
      { name: 'DICONSA Col. Francisco Villa',       street: 'Calle Abasolo s/n',                   eta: '10:15', coord: [24.455500, -104.131000] },
      { name: 'Cisterna Comunitaria Noroeste',      street: 'Av. Niños Héroes de Chapultepec s/n', eta: '10:52', coord: [24.454000, -104.131000] },
      { name: 'Calzada Lázaro Cárdenas Norte',      street: 'Calzada Lázaro Cárdenas s/n',         eta: '11:28', coord: [24.452800, -104.130500] },
      { name: 'Casa Ejidal Gpe. Victoria',          street: 'Av. Ricardo Castro s/n',              eta: '12:05', coord: [24.451200, -104.129500] },
      { name: 'Base Depto. Aseo Urbano',            street: 'Carr. Durango–Torreón (MEX 40) s/n',  eta: '13:10', coord: [24.447710, -104.124310] },
    ],
  },
  {
    id: 'r4', name: 'Ruta 4 — Col. Benito Juárez / SE', short: 'Col. Benito Juárez',
    truckId: 'DGO-CR-512', color: '#E67E22', status: 'active', district: 'D-SE', startTime: '06:00',
    stops: [
      { name: 'Acceso Col. Benito Juárez',    street: 'Av. Isidro Juárez esq. Av. Morelos',  eta: '06:15', coord: [24.444800, -104.121500] },
      { name: 'Cancha Deportiva Col. Juárez', street: 'Av. Galeana s/n',                     eta: '06:45', coord: [24.443200, -104.120200] },
      { name: 'Tienda DICONSA Col. Juárez',   street: 'Av. Nicolás Bravo s/n',               eta: '07:18', coord: [24.441700, -104.119000] },
      { name: 'Capilla Col. Benito Juárez',   street: 'Calle Carlos Real s/n',               eta: '07:52', coord: [24.440200, -104.117800] },
      { name: 'Jardín de Niños Col. Juárez',  street: 'Av. Constitución s/n',                eta: '08:28', coord: [24.438800, -104.116600] },
      { name: 'Calle Degollado Oriente',      street: 'Calle Degollado s/n',                 eta: '09:05', coord: [24.437200, -104.114400] },
      { name: 'Col. Emiliano Zapata',         street: 'Calle Francisco Villa s/n',            eta: '09:42', coord: [24.436000, -104.115500] },
      { name: 'Privada Los Fresnos',          street: 'Privada Los Fresnos s/n',              eta: '10:18', coord: [24.437800, -104.115000] },
      { name: 'Av. Galeana Oriente',          street: 'Av. Galeana s/n (tramo oriente)',      eta: '10:55', coord: [24.440000, -104.115500] },
      { name: 'Calle Aldama Oriente',         street: 'Calle Juan Aldama s/n',               eta: '11:32', coord: [24.442500, -104.116000] },
      { name: 'Plazoleta Col. Benito Juárez', street: 'Av. Iturbide s/n',                    eta: '12:05', coord: [24.437400, -104.117800] },
      { name: 'Centro Comunitario Col. Juárez',street: 'Calle Zaragoza s/n',                 eta: '12:45', coord: [24.438600, -104.119300] },
      { name: 'Bodega Comunitaria Juárez',    street: 'Mariano Matamoros s/n',               eta: '13:25', coord: [24.440000, -104.120600] },
      { name: 'Paradero Col. Benito Juárez',  street: 'Av. Isidro Juárez s/n',              eta: '14:05', coord: [24.441500, -104.121800] },
      { name: 'Base Depto. Aseo Urbano',      street: 'Carr. Durango–Torreón (MEX 40) s/n',  eta: '15:00', coord: [24.447710, -104.124310] },
    ],
  },
  {
    id: 'r5', name: 'Ruta 5 — Zona Suroeste', short: 'Zona Suroeste',
    truckId: 'DGO-CR-677', color: '#E74C3C', status: 'done', district: 'D-SW', startTime: '05:30',
    stops: [
      { name: 'Calzada Lázaro Cárdenas Norte', street: 'Calzada Lázaro Cárdenas s/n',          eta: '05:45', coord: [24.4452, -104.1262] },
      { name: 'Av. Corregidora Centro-Sur',    street: 'Av. Corregidora s/n',                  eta: '06:10', coord: [24.4435, -104.1278] },
      { name: 'Calle Abasolo Suroeste',        street: 'Calle Abasolo s/n',                    eta: '06:38', coord: [24.4418, -104.1295] },
      { name: 'Av. Francisco I. Madero Sur',   street: 'Av. Francisco I. Madero s/n',           eta: '07:05', coord: [24.4400, -104.1265] },
      { name: 'Calle Reforma Suroeste',        street: 'Calle Reforma s/n',                    eta: '07:35', coord: [24.4384, -104.1260] },
      { name: 'Calzada Lázaro Cárdenas Sur',   street: 'Calzada Lázaro Cárdenas s/n',          eta: '08:05', coord: [24.4370, -104.1268] },
      { name: 'Av. Juárez Suroeste',           street: 'Av. Juárez s/n',                       eta: '08:38', coord: [24.4382, -104.1252] },
      { name: 'Av. Hidalgo Suroeste',          street: 'Av. Hidalgo s/n',                      eta: '09:10', coord: [24.4396, -104.1248] },
      { name: 'Centro Social Suroeste',        street: 'Calle Guerrero s/n',                   eta: '09:45', coord: [24.4410, -104.1288] },
      { name: 'Cisterna Comunitaria Sur',      street: 'Calzada Lázaro Cárdenas s/n',          eta: '10:18', coord: [24.4425, -104.1272] },
      { name: 'Calzada Lázaro Cárdenas Sur',   street: 'Calzada Lázaro Cárdenas s/n',          eta: '10:52', coord: [24.4440, -104.1255] },
      { name: 'Base Depto. Aseo Urbano',       street: 'Carr. Durango–Torreón (MEX 40) s/n',   eta: '11:30', coord: [24.447710, -104.124310] },
    ],
  },
];

const ESTIMATED_KM = { r1: 10.8, r2: 8.4, r3: 7.2, r4: 14.0, r5: 12.8 };
const routeKmData  = { r1: 10.8, r2: 8.4, r3: 7.2, r4: 14.0, r5: 12.8 };

/* === MAPA === */
const map = L.map('map', {
  zoomControl: false,
  attributionControl: true,
  preferCanvas: true,
}).setView(CONFIG.center, CONFIG.zoom);

L.tileLayer(CONFIG.tileUrl, {
  attribution: CONFIG.tileAttribution,
  subdomains: 'abcd',
  maxZoom: 19,
}).addTo(map);

L.control.zoom({ position: 'bottomright' }).addTo(map);

window.addEventListener('load',   () => setTimeout(() => map.invalidateSize(), 100));
window.addEventListener('resize', () => map.invalidateSize());

/* === MARCADOR GPS REAL === */
function makeGpsIcon() {
  return L.divIcon({
    className: '',
    html: `<svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="gps-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stop-color="#F4D03F" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#F4D03F" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="20" cy="20" r="19" fill="url(#gps-glow)"/>
      <circle cx="20" cy="20" r="9"  fill="#F4D03F" stroke="#0A0A0A" stroke-width="1.8"/>
      <circle cx="20" cy="20" r="3"  fill="#0A0A0A"/>
      <line x1="20" y1="3"  x2="20" y2="9"  stroke="#F4D03F" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="20" y1="31" x2="20" y2="37" stroke="#F4D03F" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="3"  y1="20" x2="9"  y2="20" stroke="#F4D03F" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="31" y1="20" x2="37" y2="20" stroke="#F4D03F" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
    iconSize:   [40, 40],
    iconAnchor: [20, 20],
  });
}

let gpsMarker = null;

const hudUpdateEl = document.getElementById('hud-update');

async function pollGps() {
  try {
    const res = await fetch(GPS_URL, {
      cache: 'no-store',
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    if (data.error || data.lat === undefined) throw new Error('Sin datos');

    const { lat, lng, ts } = data;
    const coord = [lat, lng];
    const tsStr = ts ?? new Date().toISOString();
    const popupHtml =
      `<strong>GPS Real</strong>` +
      `<div class="pop-meta">${Number(lat).toFixed(6)}, ${Number(lng).toFixed(6)}</div>` +
      `<div class="pop-meta">${tsStr}</div>`;

    if (!gpsMarker) {
      gpsMarker = L.marker(coord, { icon: makeGpsIcon(), zIndexOffset: 1000 }).addTo(map);
      gpsMarker.bindPopup(popupHtml);
      map.setView(coord, map.getZoom(), { animate: true });
    } else {
      gpsMarker.setLatLng(coord);
      gpsMarker.setPopupContent(popupHtml);
    }

    const now = new Date();
    hudUpdateEl.textContent =
      `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}:${String(now.getSeconds()).padStart(2,'0')}`;
  } catch {
    hudUpdateEl.textContent = 'Sin señal GPS';
  }
}

pollGps();
setInterval(pollGps, 5000);

/* === DRAWER / SIDEBAR === */
const sidebar      = document.getElementById('sidebar');
const drawerToggle = document.getElementById('drawer-toggle');
const drawerOverlay = document.getElementById('drawer-overlay');
drawerToggle.addEventListener('click', () => {
  sidebar.classList.add('open');
  drawerOverlay.classList.add('open');
});
drawerOverlay.addEventListener('click', () => {
  sidebar.classList.remove('open');
  drawerOverlay.classList.remove('open');
});

/* === COLAPSABLES DEL SIDEBAR === */
document.querySelectorAll('[data-toggle]').forEach(btn => {
  btn.addEventListener('click', () => {
    const block = document.getElementById(btn.dataset.toggle);
    if (!block) return;
    block.dataset.collapsed = (block.dataset.collapsed !== 'true').toString();
  });
});

/* ══════════════════════════════════════════════════════════════════
   ADMIN MODAL
   ══════════════════════════════════════════════════════════════════ */
const FLEET = [
  { id: 'DGO-CR-218', route: 0, status: 'active',   fuel: 78, stops: '9/16',  last: '13:42' },
  { id: 'DGO-CR-301', route: 1, status: 'active',   fuel: 54, stops: '7/12',  last: '13:38' },
  { id: 'DGO-CR-445', route: 2, status: 'standby',  fuel: 92, stops: '0/10',  last: '07:15' },
  { id: 'DGO-CR-512', route: 3, status: 'paused',   fuel: 33, stops: '5/10',  last: '13:12' },
  { id: 'DGO-CR-677', route: 4, status: 'incident', fuel: 18, stops: '8/9',   last: '12:58' },
];

const HISTORY = [
  { t: '05:30', kind: 'ok',       msg: 'DGO-CR-677 inició recorrido · Entronque Carr. Ramón Corona (DGO 500)' },
  { t: '06:00', kind: 'ok',       msg: 'DGO-CR-512 inició recorrido · Acceso Col. Benito Juárez (Av. Isidro Juárez)' },
  { t: '06:45', kind: 'ok',       msg: 'DGO-CR-301 inició recorrido · Acceso Fracc. Las Flores (Av. Mártires de Chicago)' },
  { t: '07:00', kind: 'ok',       msg: 'DGO-CR-218 inició recorrido · Jardín Principal (Av. Hidalgo esq. Av. Juárez)' },
  { t: '08:42', kind: 'incident', msg: 'DGO-CR-677 reportó avería mecánica · Privada La Esperanza (zona SW)' },
  { t: '10:00', kind: 'ok',       msg: 'DGO-CR-677 finalizó recorrido · Base Depto. Aseo Urbano' },
  { t: '10:48', kind: 'ok',       msg: 'DGO-CR-512 atendió Bodega Comunitaria Col. Juárez (Mariano Matamoros)' },
  { t: '12:08', kind: 'ok',       msg: 'DGO-CR-512 en pausa · reabastecimiento en zona SE' },
  { t: '12:55', kind: 'ok',       msg: 'DGO-CR-218 atendió Unidad Deportiva Municipal (C. Guadalupe Victoria)' },
  { t: '13:42', kind: 'ok',       msg: 'DGO-CR-218 · última posición estable · Colegio de Bachilleres Plantel 20' },
];

const statIcons = {
  routes: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  km:     '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  stops:  '<path d="M20 10c0 7-8 12-8 12s-8-5-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  time:   '<circle cx="12" cy="12" r="10"/><polyline points="12 7 12 12 15 14"/>',
};

function renderAdmin() {
  const body = document.getElementById('admin-body');
  const totalKmAdmin = Object.values(routeKmData).reduce((a, b) => a + b, 0).toFixed(1);
  body.innerHTML = `
    <section class="admin-section">
      <div class="admin-section-title">Estadísticas del Día</div>
      <div class="stat-grid">
        <div class="stat-card"><svg class="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${statIcons.routes}</svg><div class="stat-value">3<span style="color:var(--smoke-mute);font-size:18px">/5</span></div><div class="stat-label">Rutas Completadas</div></div>
        <div class="stat-card"><svg class="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${statIcons.km}</svg><div class="stat-value">${totalKmAdmin}<span style="color:var(--smoke-mute);font-size:14px"> km</span></div><div class="stat-label">Km Recorridos</div></div>
        <div class="stat-card"><svg class="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${statIcons.stops}</svg><div class="stat-value">84<span style="color:var(--smoke-mute);font-size:18px">/120</span></div><div class="stat-label">Paradas Atendidas</div></div>
        <div class="stat-card"><svg class="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${statIcons.time}</svg><div class="stat-value">1h 24m</div><div class="stat-label">Tiempo Promedio / Ruta</div></div>
      </div>
    </section>

    <section class="admin-section">
      <div class="admin-section-title">Estado de Flota</div>
      <div class="fleet-table-wrap">
        <table class="fleet-table">
          <thead><tr>
            <th>ID Unidad</th><th>Ruta Asignada</th><th>Estado</th><th>Combustible</th><th>Paradas</th><th>Último Reporte</th>
          </tr></thead>
          <tbody>
            ${FLEET.map(f => {
              const r = ROUTES[f.route];
              const fuelColor = f.fuel > 60 ? '#52B788' : f.fuel > 30 ? '#F4D03F' : '#E74C3C';
              const stateLabel = { active:'En Ruta', paused:'En Pausa', standby:'Sin Salir', incident:'Incidencia' }[f.status];
              return `<tr>
                <td class="fleet-id">${f.id}</td>
                <td><span class="fleet-route"><span class="route-dot" style="background:${r.color}"></span>${r.short}</span></td>
                <td><span class="fleet-badge" data-s="${f.status}">${stateLabel}</span></td>
                <td><div class="fuel-row"><div class="fuel-bar"><div class="fuel-bar-fill" style="width:${f.fuel}%;background:${fuelColor}"></div></div><span class="fuel-pct mono">${f.fuel}%</span></div></td>
                <td class="mono">${f.stops}</td>
                <td class="mono">${f.last}</td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    </section>

    <section class="admin-section">
      <div class="admin-section-title">Historial del Día</div>
      <div class="history-list">
        ${HISTORY.map(h => `
          <div class="history-item" data-kind="${h.kind}">
            <span class="history-time mono">${h.t}</span>
            <span class="history-bullet"></span>
            <span>${h.msg}</span>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="admin-section" style="text-align:right">
      <button id="btn-export-csv" style="
        display:inline-flex;align-items:center;gap:8px;
        background:#52B788;color:#0a0a0a;border:none;border-radius:8px;
        padding:10px 20px;font-size:13px;font-weight:600;cursor:pointer;
        font-family:inherit;letter-spacing:0.02em;">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="7 10 12 15 17 10"/>
          <line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
        Exportar CSV
      </button>
    </section>
  `;
}

function exportAdminCSV() {
  const fecha = new Date().toLocaleDateString('es-MX', { year:'numeric', month:'2-digit', day:'2-digit' }).replace(/\//g,'-');
  const totalKm = Object.values(routeKmData).reduce((a, b) => a + b, 0).toFixed(1);

  let csv = 'sep=,\n';
  csv += 'EcoRuta Alert — Reporte del Día,' + fecha + '\n\n';

  csv += 'ESTADÍSTICAS GENERALES\n';
  csv += 'Rutas completadas,3 / 5\n';
  csv += `Km recorridos,${totalKm} km\n`;
  csv += 'Paradas atendidas,84 / 120\n';
  csv += 'Tiempo promedio por ruta,1h 24m\n\n';

  csv += 'ESTADO DE FLOTA\n';
  csv += 'ID Unidad,Ruta Asignada,Estado,Combustible (%),Paradas,Último Reporte\n';
  FLEET.forEach(f => {
    const stateLabel = { active:'En Ruta', paused:'En Pausa', standby:'Sin Salir', incident:'Incidencia' }[f.status];
    csv += `${f.id},${ROUTES[f.route].short},${stateLabel},${f.fuel}%,${f.stops},${f.last}\n`;
  });
  csv += '\n';

  csv += 'HISTORIAL DEL DÍA\n';
  csv += 'Hora,Tipo,Descripción\n';
  HISTORY.forEach(h => {
    csv += `${h.t},${h.kind === 'incident' ? 'Incidencia' : 'OK'},"${h.msg}"\n`;
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = `ecoruta-reporte-${fecha}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

document.addEventListener('click', e => {
  if (e.target.closest('#btn-export-csv')) exportAdminCSV();
});

const btnAdmin   = document.getElementById('btn-admin');
const adminModal = document.getElementById('admin-modal');
const adminClose = document.getElementById('admin-close');

btnAdmin.addEventListener('click', () => {
  renderAdmin();
  adminModal.classList.add('open');
  adminModal.setAttribute('aria-hidden', 'false');
});
adminClose.addEventListener('click', () => {
  adminModal.classList.remove('open');
  adminModal.setAttribute('aria-hidden', 'true');
});
adminModal.addEventListener('click', e => {
  if (e.target === adminModal) {
    adminModal.classList.remove('open');
    adminModal.setAttribute('aria-hidden', 'true');
  }
});

/* ══════════════════════════════════════════════════════════════════
   PANEL DE SUSTENTABILIDAD
   ══════════════════════════════════════════════════════════════════ */
let sustainCharts = {};

function destroySustCharts() {
  Object.values(sustainCharts).forEach(c => { try { c.destroy(); } catch (_) {} });
  sustainCharts = {};
}

function renderSustModal() {
  destroySustCharts();
  const body = document.getElementById('sust-body');

  const totalKm    = Object.values(routeKmData).reduce((a, b) => a + b, 0);
  const co2SavedKg = +(totalKm * 0.119).toFixed(1);
  const fuelSavedL = +(totalKm * 0.045).toFixed(1);
  const kmSavings  = +(totalKm * 0.15 / 0.85).toFixed(1);
  const sinKm      = +(totalKm + kmSavings).toFixed(1);
  const arboles    = Math.round(co2SavedKg * 300 / 21.8);
  const co2Year    = Math.round(co2SavedKg * 300);
  const fuelYear   = Math.round(fuelSavedL * 300);
  const kmYear     = Math.round(kmSavings * 300);
  const costYear   = (fuelYear * 20).toLocaleString('es-MX');
  const totalKmFmt = totalKm.toFixed(1);
  const savingsPct = Math.round(kmSavings / sinKm * 100);
  const coveragePct = 70;

  const conCO2 = ROUTES.map(r => +(routeKmData[r.id] * 0.795).toFixed(1));
  const sinCO2 = conCO2.map(v => +(v / 0.85).toFixed(1));
  const co2PerRoute = ROUTES.map(r => +(routeKmData[r.id] * 0.119).toFixed(2));
  const totalStops  = ROUTES.reduce((a, r) => a + r.stops.length, 0);
  const residuos    = ROUTES.map(r => +(r.stops.length / totalStops * 3.80).toFixed(2));
  const odsDashOffset = pct => +(263.9 * (1 - pct / 100)).toFixed(0);

  const tt = {
    backgroundColor: '#1E1E1E', titleColor: '#52B788', bodyColor: '#B8C2BB',
    borderColor: '#2D6A4F', borderWidth: 1, padding: 10,
  };
  const scalesXY = {
    x: { ticks: { color: '#6E7A72', font: { size: 11 } }, grid: { color: 'rgba(255,255,255,0.04)' } },
    y: { ticks: { color: '#6E7A72', font: { size: 11 } }, grid: { color: 'rgba(255,255,255,0.04)' } },
  };
  const legendOpts = { labels: { color: '#B8C2BB', font: { size: 11, family: "'Inter', sans-serif" }, boxWidth: 12, padding: 14 } };
  const rutaColors = ['#52B788','#4EA8DE','#F4D03F','#E67E22','#E74C3C'];
  const rutaLabels = ['R1 · Centro', 'R2 · Las Flores', 'R3 · F. Villa', 'R4 · B. Juárez', 'R5 · Suroeste'];

  body.innerHTML = `
    <section class="sust-section">
      <div class="sust-section-title">Impacto del Día · Métricas en Tiempo Real</div>
      <div class="env-grid">
        <div class="env-card">
          <svg class="env-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>
          <div class="env-value">${co2SavedKg} <span class="env-unit">kg</span></div>
          <div class="env-label">CO₂ Evitado</div>
          <div class="env-sub">km × 0.30 L/km × 0.15 × 2.65 kg CO₂/L</div>
        </div>
        <div class="env-card">
          <svg class="env-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
          <div class="env-value">${fuelSavedL} <span class="env-unit">L</span></div>
          <div class="env-label">Combustible Ahorrado</div>
          <div class="env-sub">diésel · 14.9 % menos vs. operación sin sistema</div>
        </div>
        <div class="env-card">
          <svg class="env-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16V7a1 1 0 0 1 1-1h9v10"/><path d="M13 10h4l3 4v2h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>
          <div class="env-value">3.8 <span class="env-unit">t</span></div>
          <div class="env-label">Residuos Gestionados</div>
          <div class="env-sub">estimado: 0.21 kg/hab × 18,000 hab × zona atendida</div>
        </div>
        <div class="env-card">
          <svg class="env-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 20l-5.447-2.724A2 2 0 0 1 2 15.382V5.618a1 1 0 0 1 1.447-.894L9 7"/><path d="M9 7l6 3"/><path d="M15 4l5.553 2.276A2 2 0 0 1 22 8.118v9.764a1 1 0 0 1-1.447.894L15 17"/><path d="M9 7v13"/><path d="M15 4v13"/></svg>
          <div class="env-value">${totalKmFmt} <span class="env-unit">km</span></div>
          <div class="env-label">Km Optimizados</div>
          <div class="env-sub">${kmSavings} km menos vs. rutas sin optimización (${savingsPct}% reducción)</div>
        </div>
        <div class="env-card">
          <svg class="env-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
          <div class="env-value">${coveragePct} <span class="env-unit">%</span></div>
          <div class="env-label">Cobertura Municipal</div>
          <div class="env-sub">84 / 120 paradas atendidas · 5 zonas</div>
        </div>
        <div class="env-card">
          <svg class="env-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8C8 10 5.9 16.17 3.82 19.83"/><path d="M12 12C12 12 11 8 6 7"/><path d="M20 4C20 4 15 5 12 12"/></svg>
          <div class="env-value">${arboles} <span class="env-unit">/año</span></div>
          <div class="env-label">Equiv. Árboles</div>
          <div class="env-sub">${co2Year} kg CO₂/año ÷ 21.8 kg/árbol (CONAFOR)</div>
        </div>
      </div>
    </section>

    <section class="sust-section">
      <div class="sust-section-title">Distribución por Zona y Ruta</div>
      <div class="chart-grid">
        <div class="chart-card"><div class="chart-label">Residuos Recolectados por Zona (toneladas)</div><div class="chart-wrap"><canvas id="sc-residuos"></canvas></div></div>
        <div class="chart-card"><div class="chart-label">CO₂ Evitado por Ruta (kg)</div><div class="chart-wrap"><canvas id="sc-co2ruta"></canvas></div></div>
      </div>
    </section>

    <section class="sust-section">
      <div class="sust-section-title">Tendencias Semanales y Análisis Comparativo</div>
      <div class="chart-grid">
        <div class="chart-card"><div class="chart-label">Cobertura Municipal — Últimos 7 días (%)</div><div class="chart-wrap"><canvas id="sc-cobertura"></canvas></div></div>
        <div class="chart-card"><div class="chart-label">Emisiones CO₂ por Ruta: Con vs. Sin EcoRuta (kg)</div><div class="chart-wrap"><canvas id="sc-emisiones"></canvas></div></div>
      </div>
    </section>

    <section class="sust-section">
      <div class="sust-section-title">Contribución a los ODS · Objetivos de Desarrollo Sostenible</div>
      <div class="ods-rings-row">
        <div class="ods-ring-card">
          <div class="ods-ring-wrap">
            <svg class="ods-ring-svg" viewBox="0 0 100 100">
              <circle class="ods-ring-track" cx="50" cy="50" r="42"/>
              <circle class="ods-ring-prog" cx="50" cy="50" r="42" style="stroke:#FD9D24;stroke-dasharray:263.9;stroke-dashoffset:${odsDashOffset(coveragePct)}"/>
            </svg>
            <div class="ods-ring-center"><span class="ods-ring-num ods-11-col">11</span><span class="ods-ring-pct">${coveragePct}%</span></div>
          </div>
          <div class="ods-ring-info">
            <div class="ods-ring-name">Ciudades y Comunidades Sostenibles</div>
            <div class="ods-ring-desc">Cobertura geográfica municipal: ${coveragePct}% de zonas registradas con servicio digital de recolección (84 / 120 paradas atendidas hoy)</div>
          </div>
        </div>
        <div class="ods-ring-card">
          <div class="ods-ring-wrap">
            <svg class="ods-ring-svg" viewBox="0 0 100 100">
              <circle class="ods-ring-track" cx="50" cy="50" r="42"/>
              <circle class="ods-ring-prog" cx="50" cy="50" r="42" style="stroke:#BF8B2E;stroke-dasharray:263.9;stroke-dashoffset:${odsDashOffset(65)}"/>
            </svg>
            <div class="ods-ring-center"><span class="ods-ring-num ods-12-col">12</span><span class="ods-ring-pct">65%</span></div>
          </div>
          <div class="ods-ring-info">
            <div class="ods-ring-name">Producción y Consumo Responsables</div>
            <div class="ods-ring-desc">3.8 t de residuos gestionados con trazabilidad digital, de un estimado de 5.9 t generadas en las zonas cubiertas</div>
          </div>
        </div>
        <div class="ods-ring-card">
          <div class="ods-ring-wrap">
            <svg class="ods-ring-svg" viewBox="0 0 100 100">
              <circle class="ods-ring-track" cx="50" cy="50" r="42"/>
              <circle class="ods-ring-prog" cx="50" cy="50" r="42" style="stroke:#3F7E44;stroke-dasharray:263.9;stroke-dashoffset:${odsDashOffset(57)}"/>
            </svg>
            <div class="ods-ring-center"><span class="ods-ring-num ods-13-col">13</span><span class="ods-ring-pct">57%</span></div>
          </div>
          <div class="ods-ring-info">
            <div class="ods-ring-name">Acción por el Clima</div>
            <div class="ods-ring-desc">4 de 7 indicadores climáticos activos: monitoreo en tiempo real, trazabilidad de emisiones, optimización de rutas, reducción de combustible</div>
          </div>
        </div>
      </div>
    </section>

    <section class="sust-section">
      <div class="sust-section-title">Proyección Anual · 300 días de operación</div>
      <div class="proj-grid">
        <div class="proj-card"><div class="proj-value">${co2Year.toLocaleString('es-MX')} <span class="proj-unit">kg</span></div><div class="proj-label">CO₂ Evitado / Año</div><div class="proj-sub">${co2SavedKg} kg/día × 300 días · equiv. ${arboles} árboles</div></div>
        <div class="proj-card"><div class="proj-value">${fuelYear.toLocaleString('es-MX')} <span class="proj-unit">L</span></div><div class="proj-label">Combustible Ahorrado / Año</div><div class="proj-sub">ahorro estimado ~$${costYear} MXN en diésel</div></div>
        <div class="proj-card"><div class="proj-value">1,140 <span class="proj-unit">t</span></div><div class="proj-label">Residuos Gestionados / Año</div><div class="proj-sub">3.8 t/día × 300 días · con trazabilidad digital</div></div>
        <div class="proj-card"><div class="proj-value">${kmYear.toLocaleString('es-MX')} <span class="proj-unit">km</span></div><div class="proj-label">Km Ahorrados / Año</div><div class="proj-sub">${kmSavings} km/día menos vs. rutas no optimizadas</div></div>
      </div>
    </section>

    <section class="sust-section">
      <div class="sust-section-title">EcoRuta Alert vs. Operación Tradicional</div>
      <div class="comparison-vs">
        <div class="vs-col vs-before">
          <div class="vs-col-head">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
            Sin EcoRuta Alert
          </div>
          <div class="vs-row"><span class="vs-key">Distancia diaria</span><span class="vs-val bad">~${sinKm} km (estimada)</span></div>
          <div class="vs-row"><span class="vs-key">Combustible</span><span class="vs-val bad">Sin control</span></div>
          <div class="vs-row"><span class="vs-key">Cobertura</span><span class="vs-val bad">~60 %</span></div>
          <div class="vs-row"><span class="vs-key">Monitoreo</span><span class="vs-val bad">Ninguno</span></div>
          <div class="vs-row"><span class="vs-key">Emisiones CO₂</span><span class="vs-val bad">Sin medición</span></div>
          <div class="vs-row"><span class="vs-key">Datos históricos</span><span class="vs-val bad">No disponibles</span></div>
          <div class="vs-row"><span class="vs-key">Respuesta a incidencias</span><span class="vs-val bad">Reactiva / tardía</span></div>
        </div>
        <div class="vs-divider"><div class="vs-pill">VS</div></div>
        <div class="vs-col vs-after">
          <div class="vs-col-head vs-head-green">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            Con EcoRuta Alert
          </div>
          <div class="vs-row"><span class="vs-key">Distancia diaria</span><span class="vs-val good">${totalKmFmt} km (↓ ${savingsPct} %)</span></div>
          <div class="vs-row"><span class="vs-key">Combustible</span><span class="vs-val good">Ahorrado ${fuelSavedL} L / día</span></div>
          <div class="vs-row"><span class="vs-key">Cobertura</span><span class="vs-val good">${coveragePct} % (↑ 10 pts. vs. sin sistema)</span></div>
          <div class="vs-row"><span class="vs-key">Monitoreo</span><span class="vs-val good">Tiempo real</span></div>
          <div class="vs-row"><span class="vs-key">Emisiones CO₂</span><span class="vs-val good">${co2SavedKg} kg evitados / día</span></div>
          <div class="vs-row"><span class="vs-key">Datos históricos</span><span class="vs-val good">Trazabilidad completa</span></div>
          <div class="vs-row"><span class="vs-key">Respuesta a incidencias</span><span class="vs-val good">Proactiva y digital</span></div>
        </div>
      </div>
    </section>
  `;

  setTimeout(() => {
    sustainCharts.residuos = new Chart(document.getElementById('sc-residuos'), {
      type: 'doughnut',
      data: { labels: ROUTES.map(r => r.short), datasets: [{ data: residuos, backgroundColor: rutaColors, borderColor: '#121212', borderWidth: 2 }] },
      options: { responsive: true, maintainAspectRatio: false, cutout: '62%', plugins: { legend: { position: 'right', ...legendOpts }, tooltip: { callbacks: { label: c => ` ${c.label}: ${c.parsed} t` }, ...tt } } },
    });
    sustainCharts.co2ruta = new Chart(document.getElementById('sc-co2ruta'), {
      type: 'bar',
      data: { labels: rutaLabels, datasets: [{ label: 'CO₂ evitado (kg)', data: co2PerRoute, backgroundColor: rutaColors, borderRadius: 5, borderSkipped: false }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => ` ${c.dataset.label}: ${c.parsed.y} kg` }, ...tt } }, scales: { ...scalesXY, y: { ...scalesXY.y, beginAtZero: true } } },
    });
    sustainCharts.cobertura = new Chart(document.getElementById('sc-cobertura'), {
      type: 'line',
      data: { labels: ['Jue', 'Vie', 'Sáb', 'Dom', 'Lun', 'Mar', 'Hoy'], datasets: [{ label: 'Cobertura (%)', data: [68, 71, 63, 55, 72, 74, 70], borderColor: '#52B788', backgroundColor: 'rgba(82,183,136,0.07)', fill: true, tension: 0.4, pointBackgroundColor: '#52B788', pointRadius: 4, pointHoverRadius: 6 }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: legendOpts, tooltip: { ...tt } }, scales: { ...scalesXY, y: { ...scalesXY.y, min: 40, max: 100 } } },
    });
    sustainCharts.emisiones = new Chart(document.getElementById('sc-emisiones'), {
      type: 'bar',
      data: { labels: ['Ruta 1', 'Ruta 2', 'Ruta 3', 'Ruta 4', 'Ruta 5'], datasets: [
        { label: 'Sin EcoRuta (kg CO₂ total)', data: sinCO2, backgroundColor: 'rgba(231,76,60,0.65)', borderRadius: 3, borderSkipped: false },
        { label: 'Con EcoRuta (kg CO₂ total)', data: conCO2, backgroundColor: 'rgba(82,183,136,0.65)', borderRadius: 3, borderSkipped: false },
      ] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: legendOpts, tooltip: { callbacks: { label: c => ` ${c.dataset.label}: ${c.parsed.y} kg` }, ...tt } }, scales: { ...scalesXY, y: { ...scalesXY.y, beginAtZero: true } } },
    });
  }, 0);
}

const btnSust  = document.getElementById('btn-sust');
const sustModal = document.getElementById('sust-modal');
const sustClose = document.getElementById('sust-close');

btnSust.addEventListener('click', () => {
  renderSustModal();
  sustModal.classList.add('open');
  sustModal.setAttribute('aria-hidden', 'false');
});
sustClose.addEventListener('click', () => {
  sustModal.classList.remove('open');
  sustModal.setAttribute('aria-hidden', 'true');
  destroySustCharts();
});
sustModal.addEventListener('click', e => {
  if (e.target === sustModal) {
    sustModal.classList.remove('open');
    sustModal.setAttribute('aria-hidden', 'true');
    destroySustCharts();
  }
});

/* ══════════════════════════════════════════════════════════════════
   MI PARADA
   ══════════════════════════════════════════════════════════════════ */
function haversineKm([lat1, lon1], [lat2, lon2]) {
  const R = 6371;
  const toRad = d => d * Math.PI / 180;
  const dLat = toRad(lat2 - lat1), dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat/2)**2 + Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(dLon/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function findNearestStop(userCoord) {
  let best = null, bestDist = Infinity;
  for (const route of ROUTES) {
    for (const stop of route.stops) {
      const d = haversineKm(userCoord, stop.coord);
      if (d < bestDist) { bestDist = d; best = { route, stop, distKm: d }; }
    }
  }
  return best;
}

async function geocodeNominatim(rawQuery) {
  const q = encodeURIComponent(rawQuery.trim() + ', Guadalupe Victoria, Durango, México');
  const url = `https://nominatim.openstreetmap.org/search?q=${q}&format=json&limit=1&countrycodes=mx&accept-language=es`;
  const res = await fetch(url, { headers: { 'User-Agent': 'EcoRutaAlert/3.0' }, signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error('Error de red');
  const data = await res.json();
  if (!data.length) throw new Error('Dirección no encontrada');
  return [+data[0].lat, +data[0].lon];
}

let _userMarker = null, _nearestLine = null;

function clearParadaLayers() {
  if (_userMarker)  { map.removeLayer(_userMarker);  _userMarker  = null; }
  if (_nearestLine) { map.removeLayer(_nearestLine); _nearestLine = null; }
}

function paintParadaOnMap(userCoord, best) {
  clearParadaLayers();
  _userMarker = L.marker(userCoord, {
    icon: L.divIcon({
      className: '',
      html: `<div style="width:14px;height:14px;border-radius:50%;background:#3b82f6;border:2px solid #fff;box-shadow:0 0 0 4px rgba(59,130,246,0.30)"></div>`,
      iconSize: [14,14], iconAnchor: [7,7],
    }),
    zIndexOffset: 900,
  }).addTo(map).bindPopup('<b>Tu ubicación</b>');

  _nearestLine = L.polyline([userCoord, best.stop.coord], {
    color: best.route.color, weight: 2.5, dashArray: '7 5', opacity: 0.85,
  }).addTo(map);

  map.fitBounds(L.latLngBounds([userCoord, best.stop.coord]), { padding: [70,70], maxZoom: 16 });
}

function renderParadaResult(best) {
  const distM   = Math.round(best.distKm * 1000);
  const distStr = distM < 1000 ? `${distM} m` : `${best.distKm.toFixed(2)} km`;
  const statusLabel = { active:'En servicio', standby:'En espera', done:'Finalizado' }[best.route.status] ?? best.route.status;

  const el = document.getElementById('parada-result');
  el.style.display = '';
  el.innerHTML = `
    <div class="parada-result-header">
      <div class="parada-route-dot" style="background:${best.route.color}"></div>
      <span class="parada-route-name">${best.route.name}</span>
      <span class="parada-dist-badge">📍 ${distStr}</span>
    </div>
    <div class="parada-result-body">
      <div class="parada-field"><span class="parada-field-label">Punto de recolección</span><span class="parada-field-value">${best.stop.name}</span></div>
      <div class="parada-field"><span class="parada-field-label">Calle</span><span class="parada-field-value">${best.stop.street}</span></div>
      <div class="parada-divider-inner"></div>
      <div class="parada-field"><span class="parada-field-label">Horario estimado</span><span class="parada-eta-big">${best.stop.eta}</span></div>
      <div class="parada-field"><span class="parada-field-label">Camión asignado</span><span class="parada-field-value mono">${best.route.truckId}</span></div>
      <div class="parada-field"><span class="parada-field-label">Estado de ruta</span><span class="parada-field-value">${statusLabel}</span></div>
      <button class="parada-btn-ver-mapa" id="parada-ver-mapa" type="button">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 20l-5.447-2.724A2 2 0 0 1 2 15.382V5.618a1 1 0 0 1 1.447-.894L9 7m0 13V7m0 13l6-3m-6-10l6-3m0 16l5.553-2.276A2 2 0 0 0 22 17.382V7.618a1 1 0 0 0-1.447-.894L15 10m0 7V10"/></svg>
        Ver en el mapa
      </button>
    </div>`;

  document.getElementById('parada-ver-mapa').addEventListener('click', () => {
    paradaModal.classList.remove('open');
    paradaModal.setAttribute('aria-hidden', 'true');
  });
}

function setParadaStatus(msg, isError = false) {
  const el = document.getElementById('parada-status');
  if (!msg) { el.style.display = 'none'; return; }
  el.style.display = '';
  el.className = 'parada-status' + (isError ? ' error' : '');
  el.textContent = msg;
}

const paradaModal = document.getElementById('parada-modal');
const btnParada   = document.getElementById('btn-parada');
const paradaClose = document.getElementById('parada-close');
const paradaInput = document.getElementById('parada-input');
const btnBuscar   = document.getElementById('parada-buscar');
const btnGps      = document.getElementById('parada-gps');
const btnPin      = document.getElementById('parada-pin');
const pinBanner   = document.getElementById('pin-banner');
const pinCancel   = document.getElementById('pin-cancel');
const mapWrap     = document.querySelector('.map-wrap');

function openParadaModal() {
  paradaModal.classList.add('open');
  paradaModal.setAttribute('aria-hidden', 'false');
  setTimeout(() => paradaInput.focus(), 80);
}
function closeParadaModal() {
  paradaModal.classList.remove('open');
  paradaModal.setAttribute('aria-hidden', 'true');
  clearParadaLayers();
}

let _pickHandler = null;

function enterPickMode() {
  paradaModal.classList.remove('open');
  paradaModal.setAttribute('aria-hidden', 'true');
  pinBanner.style.display = 'flex';
  mapWrap.classList.add('map-picking');

  _pickHandler = e => {
    const userCoord = [e.latlng.lat, e.latlng.lng];
    exitPickMode();
    const best = findNearestStop(userCoord);
    paintParadaOnMap(userCoord, best);
    document.getElementById('parada-result').style.display = 'none';
    setParadaStatus(null);
    paradaModal.classList.add('open');
    paradaModal.setAttribute('aria-hidden', 'false');
    renderParadaResult(best);
  };
  map.once('click', _pickHandler);
}

function exitPickMode() {
  pinBanner.style.display = 'none';
  mapWrap.classList.remove('map-picking');
  if (_pickHandler) { map.off('click', _pickHandler); _pickHandler = null; }
}

btnPin.addEventListener('click', enterPickMode);
pinCancel.addEventListener('click', () => { exitPickMode(); openParadaModal(); });
btnParada.addEventListener('click', openParadaModal);
paradaClose.addEventListener('click', closeParadaModal);
paradaModal.addEventListener('click', e => { if (e.target === paradaModal) closeParadaModal(); });

async function handleBuscar() {
  const query = paradaInput.value.trim();
  if (!query) {
    setParadaStatus('Escribe una dirección o colonia para buscar.', true);
    paradaInput.focus();
    return;
  }
  document.getElementById('parada-result').style.display = 'none';
  setParadaStatus('Buscando dirección…');
  btnBuscar.disabled = true;
  try {
    const userCoord = await geocodeNominatim(query);
    const best = findNearestStop(userCoord);
    setParadaStatus(null);
    renderParadaResult(best);
    paintParadaOnMap(userCoord, best);
  } catch {
    setParadaStatus('No se encontró la dirección. Intenta con calle y colonia.', true);
  } finally {
    btnBuscar.disabled = false;
  }
}

btnBuscar.addEventListener('click', handleBuscar);
paradaInput.addEventListener('keydown', e => { if (e.key === 'Enter') handleBuscar(); });

btnGps.addEventListener('click', () => {
  if (!navigator.geolocation) { setParadaStatus('Tu navegador no soporta geolocalización.', true); return; }
  document.getElementById('parada-result').style.display = 'none';
  setParadaStatus('Obteniendo tu ubicación…');
  btnGps.disabled = true;
  navigator.geolocation.getCurrentPosition(
    pos => {
      const userCoord = [pos.coords.latitude, pos.coords.longitude];
      const best = findNearestStop(userCoord);
      setParadaStatus(null);
      renderParadaResult(best);
      paintParadaOnMap(userCoord, best);
      btnGps.disabled = false;
    },
    err => {
      const msgs = { 1:'Permiso denegado.', 2:'No se pudo obtener la ubicación.', 3:'Tiempo de espera agotado.' };
      setParadaStatus(msgs[err.code] || 'Error de geolocalización.', true);
      btnGps.disabled = false;
    },
    { timeout: 10000, maximumAge: 60000 }
  );
});

/* ══════════════════════════════════════════════════════════════════
   REPORTE CIUDADANO
   ══════════════════════════════════════════════════════════════════ */
const reportModal  = document.getElementById('report-modal');
const btnReport    = document.getElementById('btn-report');
const reportClose  = document.getElementById('report-close');
const reportSubmit = document.getElementById('report-submit');

function openReportModal()  { reportModal.classList.add('open');    reportModal.setAttribute('aria-hidden', 'false'); }
function closeReportModal() { reportModal.classList.remove('open'); reportModal.setAttribute('aria-hidden', 'true');  }

btnReport.addEventListener('click', openReportModal);
reportClose.addEventListener('click', closeReportModal);
reportModal.addEventListener('click', e => { if (e.target === reportModal) closeReportModal(); });

reportSubmit.addEventListener('click', () => {
  const tipo    = document.getElementById('report-type').value;
  const zona    = document.getElementById('report-zona').value.trim();
  const comment = document.getElementById('report-comment').value.trim();
  if (!tipo) { document.getElementById('report-type').focus(); return; }

  const tipoLabels = {
    'no-paso':'El camión no pasó', 'tarde':'Camión llegó tarde',
    'antes':'Pasó antes del horario', 'derrame':'Derrame de residuos', 'otro':'Incidente reportado',
  };

  const now  = new Date();
  const hhmm = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
  const msg  = `${tipoLabels[tipo]}${zona ? ' · ' + zona : ''}${comment ? ' — "' + comment + '"' : ''} (reporte ciudadano)`;
  HISTORY.unshift({ t: hhmm, kind: 'incident', msg });

  document.getElementById('report-type').value    = '';
  document.getElementById('report-zona').value    = '';
  document.getElementById('report-comment').value = '';

  closeReportModal();
  const toast = document.getElementById('report-toast');
  toast.style.display = 'flex';
  clearTimeout(toast._hideTimer);
  toast._hideTimer = setTimeout(() => { toast.style.display = 'none'; }, 3500);

  const am = document.getElementById('admin-modal');
  if (am && am.classList.contains('open')) renderAdmin();
});

/* ══════════════════════════════════════════════════════════════════
   ESCAPE GLOBAL
   ══════════════════════════════════════════════════════════════════ */
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  adminModal.classList.remove('open');
  sustModal.classList.remove('open');
  if (paradaModal.classList.contains('open')) closeParadaModal();
  if (reportModal.classList.contains('open')) closeReportModal();
});

/* ══════════════════════════════════════════════════════════════════
   CO₂ ODÓMETRO (estático al arrancar, basado en km estimados)
   ══════════════════════════════════════════════════════════════════ */
(function initCo2() {
  const totalKm = Object.values(ESTIMATED_KM).reduce((a, b) => a + b, 0);
  const co2 = (totalKm * 0.119).toFixed(2);
  const el = document.getElementById('hud-co2');
  if (el) el.textContent = co2 + ' kg';
})();

/* ══════════════════════════════════════════════════════════════════
   SPLASH SCREEN
   ══════════════════════════════════════════════════════════════════ */
(function initSplash() {
  const splash   = document.getElementById('splash');
  const btnEnter = document.getElementById('splash-enter');
  const cdEl     = document.getElementById('splash-countdown');

  const totalParadas = ROUTES.reduce((a, r) => a + r.stops.length, 0);
  const totalKm      = Math.round(Object.values(ESTIMATED_KM).reduce((a, b) => a + b, 0));

  function animCount(el, target, duration) {
    if (!el) return;
    const start = performance.now();
    (function tick(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(eased * target);
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    })(start);
  }

  animCount(document.getElementById('sp-rutas'),   ROUTES.length, 800);
  animCount(document.getElementById('sp-paradas'), totalParadas,  1200);
  animCount(document.getElementById('sp-km'),      totalKm,       1000);

  let secs = 5;
  const timer = setInterval(() => {
    secs--;
    if (cdEl) cdEl.textContent = secs;
    if (secs <= 0) { clearInterval(timer); dismiss(); }
  }, 1000);

  function dismiss() {
    clearInterval(timer);
    splash.classList.add('hiding');
    splash.addEventListener('transitionend', () => splash.remove(), { once: true });
  }

  btnEnter.addEventListener('click', dismiss);
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') dismiss();
  }, { once: true });
})();
