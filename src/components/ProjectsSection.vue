<template>
  <section id="projects" class="station" :style="{ '--line': 'var(--l-projects)', '--on-line': '#13161a' }">
    <div class="wrap">
      <div v-draw-route class="sign">
        <span class="sign-disc" aria-hidden="true"><v-icon>mdi-view-grid-outline</v-icon></span>
        <h2 class="sign-title">{{ $t("personalProjects") }}</h2>
      </div>
      <p class="sign-sub">{{ $t("thereAreMyPersonalProjects") }}</p>

      <!-- Línea ámbar con tres estaciones: cada una lleva a su colección; todas están a la vista -->
      <nav class="seg" :aria-label="$t('personalProjects')">
        <a v-for="t in tabs" :key="t.id" :href="'#proj-' + t.id" class="seg-btn" @click.prevent="$scrollTo('#proj-' + t.id)">
          <span class="seg-dot" aria-hidden="true"></span>
          <span class="seg-name">{{ t.label }}</span>
        </a>
      </nav>

      <div id="proj-projects" class="proj-block">
        <h3 class="proj-head">{{ $t("projects") }}</h3>
        <ul class="proj-grid">
          <li v-for="(item, index) in projects" :key="index" class="proj">
            <button type="button" class="proj-btn" @click="openDialog(item)" @pointerenter="preview($event, index)">
              <span class="proj-media">
                <img :src="item.img" alt="" loading="lazy" class="proj-still" :class="{ ready: imgReady[index] }" @load="$set(imgReady, index, true)" />
                <!-- Las vistas animadas pesan: se piden hasta que alguien señala el proyecto -->
                <img v-if="previewOn[index]" :src="item.gif" alt="" class="proj-motion" :class="{ ready: motionReady[index] }" @load="$set(motionReady, index, true)" />
              </span>
              <span class="proj-title">{{ item.title }}</span>
            </button>
          </li>
        </ul>
      </div>

      <div class="figma-row">
        <div v-for="d in figmaDesigns" :id="'proj-' + d.id" :key="d.id" class="proj-block">
          <h3 class="proj-head">{{ d.label }}</h3>
          <!-- El iframe de Figma pesa: se carga solo cuando lo piden -->
          <div v-if="figmaOn[d.id]" class="figma-wrap">
            <p class="figma-loading" aria-live="polite">{{ $t("loadingFigma") }}</p>
            <iframe :title="d.label" :src="d.src" allowfullscreen class="figma-frame" :class="{ ready: figmaReady[d.id] }" @load="$set(figmaReady, d.id, true)"></iframe>
          </div>
          <button v-else type="button" class="figma-poster" @click="$set(figmaOn, d.id, true)">
            <v-icon large>mdi-vector-square</v-icon>
            <span class="btn btn-ghost">{{ $t("loadFigma") }}</span>
            <span class="figma-hint">{{ $t("figmaHint") }}</span>
          </button>
        </div>
      </div>
    </div>

    <v-dialog v-model="dialog" max-width="560" content-class="proj-dialog" transition="pd-pop">
      <div class="pd">
        <div class="pd-media" :style="{ backgroundImage: `url(${modalInfo.img})` }">
          <img v-if="dialog" :key="modalInfo.gif" :src="modalInfo.gif" alt="" />
        </div>
        <div class="pd-body">
          <h3 class="pd-title">{{ modalInfo.title }}</h3>
          <p class="pd-text">{{ modalInfo.description }}</p>
          <p class="pd-label">{{ $t("technologiesUsed") }}</p>
          <ul class="pd-tech">
            <li v-for="(item, index) in modalInfo.technologies" :key="index">
              <v-icon v-if="item.icon" small>{{ item.icon }}</v-icon>
              <img v-else :src="item.img" alt="" />
              {{ item.name }}
            </li>
          </ul>
          <div class="pd-actions">
            <button type="button" class="btn btn-ghost" @click="closeDialog">{{ $t("cancel") }}</button>
            <router-link v-if="modalInfo.caseSlug" class="btn btn-ghost" :to="{ name: 'case', params: { slug: modalInfo.caseSlug } }">{{ $t("ux.viewCase") }}</router-link>
            <a class="btn btn-line" :href="modalInfo.src" target="_blank" rel="noopener">{{ $t("try") }}<v-icon small>mdi-open-in-new</v-icon></a>
          </div>
        </div>
      </div>
    </v-dialog>
  </section>
</template>

<script>

export default {
  name: "ProjectsSection",
  data: () => ({
        hover: false,
    projects: [],
    dialog: false,

    modalInfo: {
      title: null,
      description: null,
      img: null,
      gif: null,
      src: null,
      caseSlug: null,
    },
    figmaOn: {},
    figmaReady: {},
    imgReady: {},
    previewOn: {},
    motionReady: {},
  }),
  created() {
    this.initText();
  },
  computed: {
    tabs() {
      return [
        { id: "projects", label: this.$t("projects") },
        { id: "web", label: this.$t("websiteDesign") },
        { id: "mobile", label: this.$t("mobileDesign") },
      ];
    },
    figmaDesigns() {
      return [
        { id: "web", label: this.$t("websiteDesign"), src: "https://embed.figma.com/design/uVxcbVGTG1NwLif634LWne/Web?node-id=0-1&embed-host=share" },
        { id: "mobile", label: this.$t("mobileDesign"), src: "https://embed.figma.com/design/UOcsysv9LapiZgsitCTib5/Movil?node-id=0-1&embed-host=share" },
      ];
    },
  },
  methods: {
  
    initText() {
      this.projects = [
        {
          img: require("../assets/img/projects/gestiona.webp"),
          title: this.$t("sectionProjects.gestiona"),
          description: this.$t("sectionProjects.gestionaDes"),
          src: "https://gestiona.com.mx",
          caseSlug: "gestiona",
          gif: require("../assets/gif/gestiona.webp"),
          technologies: [
            { img: null, name: "Next.js", icon: "mdi-triangle-outline" },
            { img: null, name: "React", icon: "mdi-react" },
            { img: null, name: "TypeScript", icon: "mdi-language-typescript" },
            { img: null, name: "Tailwind CSS", icon: "mdi-tailwind" },
            { img: null, name: "Supabase", icon: "mdi-database-outline" },
            { img: null, name: "Stripe", icon: "mdi-credit-card-outline" },
            { img: null, name: "WhatsApp API", icon: "mdi-whatsapp" },
          ],
        },
         {
          img: require("../assets/img/projects/ruelasteam.png"),
        title: this.$t("sectionProjects.ruelasTeam"),
          description: this.$t("sectionProjects.ruelasTeamDes"),
          src: "https://ruelasteam.com.mx",
          gif: require("../assets/gif/teamruelas.gif"),
          technologies: [
            { img: null, name: "Vue 3", icon: "mdi-vuejs", color: "green" },
            { img: null, name: "Vuetify 3", icon: "mdi-vuetify", color: "blue" },
            { img: null, name: "JS", icon: "mdi-language-javascript", color: "yellow" },
            { img: null, name: "CSS", icon: "mdi-language-css3", color: "blue" },
            { img: null, name: "HTML 5", icon: "mdi-language-html5", color: "orange" },
            { img: null, name: "Mercado pago", icon: "mdi-language-money", color: "green" },
          ],
        },

        {
          img: require("../assets/img/projects/documents.png"),
          title: this.$t("sectionProjects.documentsTitle"),
          description: this.$t("sectionProjects.documentsDesc"),
          src: "https://school-documents.vercel.app/",
          gif: require("../assets/gif/documents.gif"),
          technologies: [
            { img: null, name: "Vue", icon: "mdi-vuejs", color: "green" },
            { img: null, name: "Vuetify 2", icon: "mdi-vuetify", color: "blue" },
            { img: null, name: "JS", icon: "mdi-language-javascript", color: "yellow" },
            { img: null, name: "CSS", icon: "mdi-language-css3", color: "blue" },
            { img: null, name: "HTML 5", icon: "mdi-language-html5", color: "orange" },
          ],
        },
       
        {
          img: require("../assets/img/projects/phicologa-ruelas.png"),
         title: this.$t("sectionProjects.landingBrenda"),
          description: this.$t("sectionProjects.landingPsiclogDes"),
          src: "https://psycologa-brenda-ruelas.vercel.app",
          gif: require("../assets/gif/phicologa-ruelas.gif"),
          technologies: [
            { img: null, name: "Vue 3", icon: "mdi-vuejs", color: "green" },
            { img: null, name: "Vuetify 3", icon: "mdi-vuetify", color: "blue" },
            { img: null, name: "JS", icon: "mdi-language-javascript", color: "yellow" },
            { img: null, name: "CSS", icon: "mdi-language-css3", color: "blue" },
            { img: null, name: "HTML 5", icon: "mdi-language-html5", color: "orange" },
          ],
        },
        
        {
          img: require("../assets/img/projects/red1.png"),
          title: this.$t("sectionProjects.red1"),
          description: this.$t("sectionProjects.red1Des"),
          src: "https://red-1-one.vercel.app/",
          gif: require("../assets/gif/red1.gif"),
          technologies: [
            { img: null, name: "Vue", icon: "mdi-vuejs", color: "green" },
            { img: null, name: "Vuetify 2", icon: "mdi-vuetify", color: "blue" },
            { img: null, name: "JS", icon: "mdi-language-javascript", color: "yellow" },
            { img: null, name: "CSS", icon: "mdi-language-css3", color: "blue" },
            { img: null, name: "HTML 5", icon: "mdi-language-html5", color: "orange" },
            { img: require("../assets/img/technologies/Paypal.png"), name: "paypal", icon: null, color: null },
          ],
        },
        {
          img: require("../assets/img/projects/tracking.png"),
          title: this.$t("sectionProjects.trackingTitle"),
          description: this.$t("sectionProjects.trackingDesc"),
          src: "https://tracking-omega.vercel.app/",
          gif: require("../assets/gif/tracking.gif"),
          technologies: [
            { img: null, name: "Vue", icon: "mdi-vuejs", color: "green" },
            { img: null, name: "Vuetify 2", icon: "mdi-vuetify", color: "blue" },
            { img: null, name: "JS", icon: "mdi-language-javascript", color: "yellow" },
            { img: null, name: "CSS", icon: "mdi-language-css3", color: "blue" },
            { img: null, name: "HTML 5", icon: "mdi-language-html5", color: "orange" },
            { img: require("../assets/img/technologies/Google_Maps_Logo.png"), name: "google maps", icon: null, color: null },
            { img: require("../assets/img/technologies/driverJs.png"), name: "driver js", icon: null, color: null },
          ],
        },
         {
          img: require("../assets/img/projects/red1Update.png"),
        title: this.$t("sectionProjects.red1v2"),
          description: this.$t("sectionProjects.red1Des"),
          src: "https://red1-landing.vercel.app/",
          gif: require("../assets/gif/red1Update.gif"),
          technologies: [
            { img: null, name: "Vue 3", icon: "mdi-vuejs", color: "green" },
            { img: null, name: "Vuetify 3", icon: "mdi-vuetify", color: "blue" },
            { img: null, name: "JS", icon: "mdi-language-javascript", color: "yellow" },
            { img: null, name: "CSS", icon: "mdi-language-css3", color: "blue" },
            { img: null, name: "HTML 5", icon: "mdi-language-html5", color: "orange" },
          ],
        },
         
         
         {
          img: require("../assets/img/projects/landingPsicologa.png"),
          title: this.$t("sectionProjects.landingPsych"),
          description: this.$t("sectionProjects.landingPsiclogDes"),
          src: "https://landig-psychologist.vercel.app/",
          gif: require("../assets/gif/psicologa.gif"),
          technologies: [
            { img: null, name: "Vue", icon: "mdi-vuejs", color: "green" },
            { img: null, name: "Vuetify 2", icon: "mdi-vuetify", color: "blue" },
            { img: null, name: "JS", icon: "mdi-language-javascript", color: "yellow" },
            { img: null, name: "CSS", icon: "mdi-language-css3", color: "blue" },
            { img: null, name: "HTML 5", icon: "mdi-language-html5", color: "orange" },
            { img: require("../assets/img/technologies/image.png"), name: "Vue", icon: null, color: null },
          ],
        },
      ];
    },
    preview(e, index) {
      if (e.pointerType === "mouse") this.$set(this.previewOn, index, true);
    },
    openDialog(item) {
      this.modalInfo.img = item.img;
      this.modalInfo.title = item.title;
      this.modalInfo.description = item.description;
      this.modalInfo.gif = item.gif;
      this.modalInfo.src = item.src;
      this.modalInfo.caseSlug = item.caseSlug || null;
      this.modalInfo.technologies = item.technologies;

      this.dialog = true;
    },
    closeDialog() {
      this.dialog = false;
    },
  },
};
</script>

<style>
.seg {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  max-width: 560px;
  margin-bottom: 40px;
}
.seg::before {
  content: "";
  position: absolute;
  left: 16.66%;
  right: 16.66%;
  top: 11px;
  height: var(--route);
  border-radius: var(--route);
  background: var(--line);
}
.seg-btn {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  font-weight: 700;
  font-size: var(--t-small);
  color: var(--ink-2);
  transition: color 160ms ease;
}
.seg-dot {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--ground);
  border: 5px solid var(--line);
  transition: background-color 160ms ease, transform 200ms var(--ease-out);
}
.seg-btn {
  text-decoration: none;
  color: var(--ink-2) !important;
}
@media (hover: hover) and (pointer: fine) {
  .seg-btn:hover {
    color: var(--ink) !important;
  }
  .seg-btn:hover .seg-dot {
    background: var(--line);
  }
}
.proj-grid {
  list-style: none;
  padding: 0 !important;
  display: grid;
  gap: 32px 24px;
}
.proj {
  display: flex;
}
@media (min-width: 600px) {
  .proj-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
/* Mosaico: el primero manda y los dos últimos cierran la fila */
@media (min-width: 960px) {
  .proj-grid {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
  .proj {
    grid-column: span 2;
  }
  .proj:first-child {
    grid-column: span 4;
    grid-row: span 2;
  }
  .proj:first-child .proj-media {
    flex: 1;
    aspect-ratio: auto;
  }
  .proj:first-child .proj-media img {
    object-fit: cover;
    object-position: left top;
  }
  .proj:first-child .proj-title {
    font-size: var(--t-item);
    line-height: 1.17;
    letter-spacing: -0.02em;
  }
  .proj:nth-child(n + 7) {
    grid-column: span 3;
  }
}
.proj-btn {
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: 100%;
  text-align: left;
  color: var(--ink);
}
.proj-media {
  position: relative;
  display: block;
  /* Las capturas son de escritorio (≈2:1): el marco sigue su proporción y se ven completas */
  aspect-ratio: 2 / 1;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid var(--rule);
  background: var(--panel);
  transition: transform 240ms var(--ease-out), box-shadow 240ms var(--ease-out);
}
.proj-media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center top;
}
/* La captura aparece con un fundido al terminar de cargar, en vez de saltar */
.proj-still {
  opacity: 0;
  transition: opacity 240ms ease, transform 400ms var(--ease-out);
}
.proj-still.ready {
  opacity: 1;
}
.proj-motion {
  opacity: 0;
  transition: opacity 200ms ease;
}
.proj-btn:active .proj-media {
  transform: scale(0.98);
  transition-duration: 120ms;
}
.seg-btn:active .seg-dot {
  transform: scale(0.9);
}
.proj-title {
  font-weight: 800;
  font-size: var(--t-name);
  line-height: 1.3;
}
@media (hover: hover) and (pointer: fine) {
  .proj-btn:hover .proj-media {
    transform: translateY(-3px);
    box-shadow: var(--shadow);
  }
  .proj-btn:hover .proj-still {
    transform: scale(1.025);
  }
  .proj-btn:hover .proj-motion.ready {
    opacity: 1;
  }
}
.proj-btn:active .proj-media {
  transform: scale(0.98);
}
.proj-block {
  scroll-margin-top: 96px;
}
.proj-head {
  font-size: var(--t-item);
  font-weight: 800;
  letter-spacing: -0.015em;
  margin-bottom: 20px;
}
.figma-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr));
  gap: 24px;
  margin-top: 72px;
}
.figma-wrap {
  position: relative;
}
.figma-loading {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  margin: 0 !important;
  color: var(--ink-2);
  font-weight: 700;
}
.figma-frame {
  position: relative;
  opacity: 0;
  transition: opacity 300ms ease;
}
.figma-frame.ready {
  opacity: 1;
}
.figma-poster {
  transition: transform 160ms var(--ease-out);
}
.figma-poster:active {
  transform: scale(0.98);
}
.figma-frame,
.figma-poster {
  display: block;
  width: 100%;
  height: 440px;
  border: 1px solid var(--rule);
  border-radius: 16px;
  background: var(--panel);
}
.figma-poster {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  color: var(--ink);
}
.figma-poster .v-icon {
  color: var(--line) !important;
}
.figma-hint {
  font-size: var(--t-label);
  color: var(--ink-2);
}
@media (hover: hover) and (pointer: fine) {
  .figma-poster:hover .btn-ghost {
    border-color: var(--ink);
  }
}
.proj-dialog {
  border-radius: 20px !important;
}
/* El diálogo aparece desde casi su tamaño, centrado; sale más rápido de lo que entra */
.pd-pop-enter-active {
  transition: opacity 200ms ease, transform 260ms var(--ease-out);
}
.pd-pop-leave-active {
  transition: opacity 150ms ease, transform 180ms var(--ease-out);
}
.pd-pop-enter,
.pd-pop-leave-to {
  opacity: 0;
  transform: scale(0.96);
}
@media (prefers-reduced-motion: reduce) {
  .pd-pop-enter,
  .pd-pop-leave-to {
    transform: none;
  }
}
.pd {
  background: var(--panel);
  color: var(--ink);
  text-align: left;
}
.pd-media {
  height: 260px;
  background: top / cover no-repeat;
}
.pd-media img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
}
.pd-body {
  padding: 24px 28px 28px;
}
.pd-title {
  font-size: var(--t-item);
  font-weight: 800;
  letter-spacing: -0.02em;
  margin-bottom: 10px;
}
.pd-text {
  color: var(--ink-2);
  line-height: 1.6;
  margin-bottom: 22px !important;
}
.pd-label {
  font-weight: 800;
  margin-bottom: 10px !important;
}
.pd-tech {
  list-style: none;
  padding: 0 !important;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 26px;
}
.pd-tech li {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--t-label);
  font-weight: 600;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--rule);
}
.pd-tech img {
  width: 16px;
  height: 16px;
  object-fit: contain;
}
.pd-tech .v-icon {
  color: var(--ink-2) !important;
}
.pd-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  flex-wrap: wrap;
}
@media (prefers-reduced-motion: reduce) {
  .proj-media,
  .proj-still,
  .proj-motion {
    transition: none;
  }
  .proj-btn:hover .proj-media,
  .proj-btn:hover .proj-still {
    transform: none;
  }
}
</style>
