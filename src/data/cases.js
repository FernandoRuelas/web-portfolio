// Casos UX del portafolio.
// Para agregar un caso: crea su carpeta en public/casos/<carpeta>/,
// agrega una entrada aquí y sus textos en locale/*.json bajo ux.cases.<slug>.
// - prototype: HTML que se muestra dentro de un teléfono (opcional).
// - cover: imagen para la tarjeta del inicio cuando no hay prototipo.
// - images: imágenes que los textos del caso usan por clave.
const base = process.env.BASE_URL;
const tpm = `${base}casos/TPM`;

export default [
  {
    slug: "explicame",
    prototype: `${base}casos/explicame/prototipo.html`,
    docs: [
      { key: "brief", file: `${base}casos/explicame/reto-tecnico.pdf`, icon: "mdi-file-document-outline" },
      { key: "approach", file: `${base}casos/explicame/enfoque-producto-ux.pdf`, icon: "mdi-file-chart-outline" },
    ],
  },
  {
    slug: "tpm",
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
