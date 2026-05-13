# EcoRuta Alert — Etapa 4

Sistema de rastreo GPS en tiempo real para el servicio de recolección de residuos del municipio de **Guadalupe Victoria, Durango, México**.

## Descripción

EcoRuta Alert es una plataforma web que muestra la ubicación en tiempo real de las unidades de recolección de basura. En esta etapa, los datos GPS provienen de un **ESP32-S3** con módulo NEO-6M (próximamente reemplazado por un **Teltonika FMC920**), los cuales se envían vía HTTP a un servidor Node.js local y se visualizan en un mapa interactivo con Leaflet.js.

## Stack Tecnológico

- **Frontend:** HTML + CSS + JavaScript vanilla · Leaflet.js · Chart.js
- **Backend:** Node.js puro (sin frameworks)
- **Hardware:** ESP32-S3 + GPS NEO-6M / Teltonika FMC920 (próximamente)
- **Mapas:** CARTO Dark Matter · OpenStreetMap · Nominatim
- **Túnel:** ngrok (para exponer el servidor al FMC920 vía SIM 4G)

## Estructura del Proyecto

```
├── index.html      # Aplicación principal (mapa + modales + HUD)
├── login.html      # Pantalla de acceso
├── app.js          # Lógica del mapa, marcador GPS Real, modales
├── styles.css      # Estilos globales
└── server.js       # Servidor Node.js — recibe y sirve coordenadas GPS
```

## Funcionalidades

- 🟡 **Marcador GPS Real** — se actualiza cada 5 segundos con la posición real del dispositivo
- 📡 **Servidor local** — recibe `POST /location` con `{ lat, lng, speed, timestamp }` y sirve `GET /location`
- 🗺️ **Mapa oscuro interactivo** — Leaflet.js con tiles CARTO Dark Matter
- 📊 **Panel de Sustentabilidad** — métricas de CO₂, combustible y ODS con Chart.js
- 🚨 **Reporte Ciudadano** — formulario para registrar incidencias
- 📍 **Mi Parada** — localizador del punto de recolección más cercano (GPS, texto o clic en mapa)
- 👮 **Panel Admin** — estado de flota, historial del día y exportación CSV
- ❌ **Sin señal GPS** — el HUD indica pérdida de conexión automáticamente

## Instalación y Uso

### 1. Clonar el repositorio
```bash
git clone https://github.com/JassJmz/EcoRuta-Alert-Etapa-4.git
cd EcoRuta-Alert-Etapa-4
```

### 2. Iniciar el servidor
```bash
node server.js
# EcoRuta server escuchando en http://localhost:3000
```

### 3. Abrir la aplicación
Abre `index.html` en el navegador.

### 4. Enviar coordenadas (prueba manual)
```bash
curl -X POST http://localhost:3000/location \
  -H "Content-Type: application/json" \
  -d '{"lat":24.4467,"lng":-104.1234,"speed":15.3,"timestamp":"2026-05-12T14:00:00Z"}'
```

## Configuración del Hardware

### ESP32-S3 + NEO-6M (actual)
El firmware en `src/main.cpp` (PlatformIO) envía un `POST /location` cada 5 segundos a:
```
http://192.168.68.112:3000/location
```

### Teltonika FMC920 (próximamente)
Se configurará vía **Teltonika Configurator** apuntando a la dirección pública generada por ngrok:
```bash
ngrok tcp 3000
# Forwarding tcp://0.tcp.ngrok.io:XXXXX -> localhost:3000
```
El `server.js` será actualizado para procesar el protocolo **Codec 8** del FMC920.

## Credenciales de Acceso

| Usuario | Contraseña     |
|---------|----------------|
| admin   | ecoruta2025    |

## ODS Relacionados

| ODS | Indicador |
|-----|-----------|
| 🟠 ODS 11 — Ciudades Sostenibles | 70% cobertura municipal |
| 🟡 ODS 12 — Producción Responsable | 65% residuos con trazabilidad |
| 🟢 ODS 13 — Acción por el Clima | 57% indicadores climáticos activos |

---

**Instituto Tecnológico Superior de la Región de los Llanos (ITSRLL)**  
Guadalupe Victoria, Durango · México · 2026
