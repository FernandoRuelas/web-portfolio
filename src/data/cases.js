// Casos UX del portafolio.
// Para agregar un caso: crea su carpeta en public/casos/<carpeta>/,
// agrega una entrada aquí y sus textos en locale/*.json bajo ux.cases.<slug>.
// - prototype: HTML que se muestra dentro de un teléfono (opcional).
// - cover: imagen para la tarjeta del inicio cuando no hay prototipo.
// - images: imágenes que los textos del caso usan por clave.
// - site: dirección del producto en línea (opcional).
// - line: color de la línea del caso en la tarjeta del inicio.
const base = process.env.BASE_URL;
const tpm = `${base}casos/TPM`;
const gestiona = `${base}casos/gestiona`;
const red1 = `${base}casos/red1`;

export default [
  {
    slug: "gestiona",
    line: "var(--l-case-gestiona)",
    prototype: `${gestiona}/prototipo.html`,
    site: "https://gestiona.com.mx",
    docs: [],
    images: {
      flow: `${gestiona}/proceso/flujo-reserva.webp`,
      beforeBooking: `${gestiona}/antes/reserva-prototipo.webp`,
      beforeAccess: `${gestiona}/antes/acceso-sms.webp`,
      beforeLanding: `${gestiona}/antes/landing-agendo.webp`,
      afterBooking: `${gestiona}/despues/reserva.webp`,
      afterAccess: `${gestiona}/despues/acceso.webp`,
      afterLanding: `${gestiona}/despues/landing.webp`,
      guide: `${gestiona}/despues/guia.webp`,
      calendar: `${gestiona}/despues/calendario.webp`,
      desktop: `${gestiona}/despues/reserva-escritorio.webp`,
      report: `${gestiona}/despues/reporte.webp`,
      whatsapp: `${gestiona}/despues/whatsapp.webp`,
    },
  },
  {
    slug: "red1",
    line: "var(--l-case-red1)",
    cover: `${red1}/despues/portada.webp`,
    site: "https://red1-landing.vercel.app/",
    docs: [],
    images: {
      beforeHero: `${red1}/antes/portada.webp`,
      beforePlans: `${red1}/antes/paquetes.webp`,
      beforeMobile: `${red1}/antes/celular.webp`,
      afterHero: `${red1}/despues/portada.webp`,
      afterPlans: `${red1}/despues/paquetes.webp`,
      afterMobile: `${red1}/despues/celular.webp`,
      coverage: `${red1}/despues/cobertura.webp`,
      service: `${red1}/despues/servicio.webp`,
    },
  },
  {
    slug: "explicame",
    line: "var(--l-cases)",
    prototype: `${base}casos/explicame/prototipo.html`,
    docs: [
      { key: "brief", file: `${base}casos/explicame/reto-tecnico.pdf`, icon: "mdi-file-document-outline" },
      { key: "approach", file: `${base}casos/explicame/enfoque-producto-ux.pdf`, icon: "mdi-file-chart-outline" },
    ],
  },
  {
    slug: "tpm",
    line: "#0f8b8d",
    cover: `${tpm}/despues/monitoreo.png`,
    docs: [],
    images: {
      beforeDashboard: `${tpm}/antes/tablero.png`,
      beforeMonitoring: `${tpm}/antes/monitoreo.png`,
      beforeTrips: `${tpm}/antes/programar-viaje.png`,
      afterMonitoring: `${tpm}/despues/monitoreo.png`,
      afterProfiles: `${tpm}/despues/monitoreo-perfiles.png`,
      afterSummary: `${tpm}/despues/resumen.png`,
      afterTrips: `${tpm}/despues/viajes.png`,
      receipt: `${tpm}/despues/comprobante.png`,
    },
  },
];
