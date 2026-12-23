<template>
  <v-app>
    <div v-if="c" class="case" :style="themeVars">
      <!-- Barra superior -->
      <header class="case-bar">
        <v-btn text class="bar-back" :to="{ path: '/', hash: '#ux' }">
          <v-icon left>mdi-chevron-left</v-icon>{{ ux.back }}
        </v-btn>
        <span class="bar-name d-none d-sm-inline">Fernando R. Ruelas</span>
        <div class="bar-tools">
          <v-btn text small class="bar-lang" @click="toggleLang">{{ $i18n.locale === "es" ? "English" : "Español" }}</v-btn>
          <v-btn icon :aria-label="ux.toggleTheme" @click="toggleTheme"><v-icon>mdi-theme-light-dark</v-icon></v-btn>
        </div>
      </header>

      <!-- Historia + teléfono -->
      <div class="case-main" :class="{ 'no-phone': !c.prototype }">
        <div class="story">
          <!-- Portada -->
          <section class="hero">
            <div class="hero-top">
              <div class="hero-text">
                <p class="hero-client">{{ t.client }}</p>
                <p class="hero-quote" style="view-transition-name: case-quote">{{ t.quote }}</p>
                <p class="hero-quote-cap">{{ t.quoteCaption }}</p>
                <h1 class="hero-title">{{ t.title }}</h1>
                <p class="hero-summary">{{ t.summary }}</p>
              </div>
              <!-- Sin prototipo: la captura del resultado acompaña la portada -->
              <a v-if="!c.prototype && c.cover" class="hero-cover" :href="c.cover" target="_blank" rel="noopener">
                <span class="browser-bar"><i></i><i></i><i></i></span>
                <img :src="c.cover" :alt="t.title" />
              </a>
            </div>

            <dl class="hero-meta">
              <div v-for="m in t.meta" :key="m.label">
                <dt>{{ m.label }}</dt>
                <dd>{{ m.value }}</dd>
              </div>
            </dl>

            <div class="hero-actions">
              <v-btn v-if="c.prototype" color="#2F6FE4" dark depressed large :href="c.prototype" target="_blank" rel="noopener">
                <v-icon left>mdi-cellphone</v-icon>{{ ux.openPrototype }}
              </v-btn>
              <v-btn v-if="c.site" outlined large class="btn-doc" :href="c.site" target="_blank" rel="noopener">
                <v-icon left>mdi-open-in-new</v-icon>{{ ux.visitSite }}
              </v-btn>
              <v-btn v-for="d in docs" :key="d.key" outlined large class="btn-doc" :href="d.file" target="_blank" rel="noopener">
                <v-icon left>{{ d.icon }}</v-icon>{{ d.title }}
              </v-btn>
            </div>
          </section>

          <!-- El reto -->
          <section id="ctx" ref="ctx" class="block-ctx">
            <h2 class="sec-title">{{ t.context.title }}</h2>
            <p class="lead">{{ t.context.text }}</p>
            <ul class="constraints">
              <li v-for="(x, k) in t.context.constraints" :key="k">
                <v-icon small class="mr-2">{{ x.icon }}</v-icon>{{ x.text }}
              </li>
            </ul>
          </section>

          <div class="dnav-wrap">
            <p class="dnav-label">{{ ux.processLabel }}</p>
            <diamond-nav :phases="phaseNames" :active="active" :label="ux.processLabel" @select="goTo" />
          </div>

          <section
            v-for="(p, i) in t.phases"
            :id="'fase-' + (i + 1)"
            :key="i"
            ref="phases"
            :data-i="i"
            class="phase"
          >
            <p class="phase-step">{{ phaseStep(i) }} <span>{{ p.mode }}</span></p>
            <h2 class="sec-title">{{ p.title }}</h2>
            <p class="lead">{{ p.intro }}</p>

            <template v-for="(b, k) in p.blocks">
              <!-- Cifras -->
              <div v-if="b.type === 'stats'" :key="k" class="stats">
                <div v-for="s in b.items" :key="s.label" class="stat">
                  <span class="stat-num">{{ s.value }}</span>
                  <span class="stat-label">{{ s.label }}</span>
                </div>
              </div>

              <!-- Enunciado destacado -->
              <figure v-else-if="b.type === 'statement'" :key="k" class="statement">
                <figcaption>{{ b.label }}</figcaption>
                <blockquote>{{ b.text }}</blockquote>
              </figure>

              <div v-else :key="k" class="blk">
                <h3 v-if="b.title" class="blk-title">{{ b.title }}</h3>

                <ul v-if="b.type === 'list'" class="list">
                  <li v-for="(x, j) in b.items" :key="j">{{ x }}</li>
                </ul>

                <ol v-else-if="b.type === 'steps'" class="steps">
                  <li v-for="(x, j) in b.items" :key="j">
                    <span class="step-n">{{ j + 1 }}</span><span>{{ x }}</span>
                  </li>
                </ol>

                <ul v-else-if="b.type === 'discarded'" class="discarded">
                  <li v-for="(x, j) in b.items" :key="j">
                    <s>{{ x.idea }}</s>
                    <span>{{ x.why }}</span>
                  </li>
                </ul>

                <div v-else-if="b.type === 'compare'" class="compare">
                  <div v-for="(x, j) in b.items" :key="j" class="cmp">
                    <p class="cmp-from"><span>{{ ux.before }}</span>{{ x.from }}</p>
                    <p class="cmp-to"><span>{{ ux.after }}</span>{{ x.to }}</p>
                  </div>
                </div>

                <div v-else-if="b.type === 'tiers'" class="tiers">
                  <div v-for="(x, j) in b.items" :key="j" class="tier" :class="'tier-' + x.tone">
                    <p class="tier-who">{{ x.who }}</p>
                    <p class="tier-what">{{ x.what }}</p>
                  </div>
                </div>

                <div v-else-if="b.type === 'scenarios'" class="scenarios">
                  <div v-for="(x, j) in b.items" :key="j" class="scn">
                    <v-icon class="scn-ic">{{ x.icon }}</v-icon>
                    <p class="scn-name">{{ x.name }}</p>
                    <p class="scn-what">{{ x.what }}</p>
                  </div>
                </div>
                <!-- Antes / después con selector -->
                <div v-else-if="b.type === 'beforeAfter'" class="ba-list">
                  <figure v-for="(x, j) in b.items" :key="j" class="ba">
                    <div class="ba-head">
                      <p class="ba-title">{{ x.title }}</p>
                      <div class="ba-toggle" role="group" :aria-label="x.title">
                        <button type="button" :class="{ on: split(i, k, j) > 85 }" :aria-pressed="String(split(i, k, j) > 85)" @click="setSplit(i, k, j, 100)">{{ ux.before }}</button>
                        <button type="button" :class="{ on: split(i, k, j) < 15 }" :aria-pressed="String(split(i, k, j) < 15)" @click="setSplit(i, k, j, 0)">{{ ux.after }}</button>
                      </div>
                    </div>
                    <compare-slider
                      :before="img(x.before)"
                      :after="img(x.after)"
                      :before-alt="x.beforeCaption"
                      :after-alt="x.afterCaption"
                      :label="`${x.title}: ${ux.before} / ${ux.after}`"
                      :value-text="`${ux.before} ${split(i, k, j)}%`"
                      :value="split(i, k, j)"
                      @input="setSplit(i, k, j, $event)"
                    />
                    <figcaption class="ba-caps">
                      <a :href="img(x.before)" target="_blank" rel="noopener" :class="{ off: split(i, k, j) < 15 }">{{ x.beforeCaption }}</a>
                      <a :href="img(x.after)" target="_blank" rel="noopener" :class="{ off: split(i, k, j) > 85 }">{{ x.afterCaption }}</a>
                    </figcaption>
                  </figure>
                </div>

                <!-- Imagen con pie -->
                <figure v-else-if="b.type === 'figure'" v-draw-route class="fig">
                  <a :href="img(b.img)" target="_blank" rel="noopener"><img :src="img(b.img)" :alt="b.caption" loading="lazy" /></a>
                  <figcaption>{{ b.caption }}</figcaption>
                </figure>

                <!-- Dos caminos -->
                <div v-else-if="b.type === 'paths'" class="paths">
                  <div v-for="(x, j) in b.items" :key="j" class="path" :class="'path-' + x.tone">
                    <p class="path-label">{{ x.label }}</p>
                    <ol class="path-steps">
                      <li v-for="(st, n) in x.steps" :key="n">{{ st }}</li>
                    </ol>
                  </div>
                </div>

                <!-- Hallazgos numerados -->
                <div v-else-if="b.type === 'findings'" class="findings">
                  <div v-for="(x, j) in b.items" :key="j" class="finding">
                    <span class="step-n">{{ j + 1 }}</span>
                    <p class="scn-name">{{ x.name }}</p>
                    <p class="scn-what">{{ x.what }}</p>
                    <ul v-if="x.tags" class="chips">
                      <li v-for="tg in x.tags" :key="tg">{{ tg }}</li>
                    </ul>
                  </div>
                </div>

                <!-- Comparación de enfoques -->
                <div v-else-if="b.type === 'versus'" class="versus" role="table">
                  <div class="vs-row vs-head" role="row">
                    <span role="columnheader"></span>
                    <span role="columnheader" class="vs-a">{{ b.cols[0] }}</span>
                    <span role="columnheader" class="vs-b">{{ b.cols[1] }}</span>
                  </div>
                  <div v-for="(r, j) in b.rows" :key="j" class="vs-row" role="row">
                    <span role="rowheader" class="vs-k">{{ r.k }}</span>
                    <span role="cell" class="vs-a">{{ r.a }}</span>
                    <span role="cell" class="vs-b">{{ r.b }}</span>
                  </div>
                </div>

                <!-- Quién gana -->
                <div v-else-if="b.type === 'groups'" class="groups">
                  <div v-for="(x, j) in b.items" :key="j" class="group">
                    <span class="achv-ic-case"><v-icon>{{ x.icon }}</v-icon></span>
                    <p class="scn-name">{{ x.name }}</p>
                    <ul class="group-list">
                      <li v-for="(pt, n) in x.points" :key="n">{{ pt }}</li>
                    </ul>
                  </div>
                </div>
              </div>
            </template>

            <p v-if="p.note" class="note">
              <v-icon small class="mr-1">mdi-information-outline</v-icon>{{ p.note }}
            </p>
          </section>

          <!-- Cierre -->
          <section class="outcome">
            <h2 class="sec-title">{{ t.outcome.title }}</h2>
            <ul class="list">
              <li v-for="(x, j) in t.outcome.items" :key="j">{{ x }}</li>
            </ul>

            <template v-if="t.outcome.next">
              <h3 class="blk-title mt-10">{{ t.outcome.next.title }}</h3>
              <ul class="list">
                <li v-for="(x, j) in t.outcome.next.items" :key="j">{{ x }}</li>
              </ul>
            </template>

            <h3 v-if="docs.length" class="blk-title mt-10">{{ ux.docsTitle }}</h3>
            <div v-if="docs.length" class="docs">
              <a v-for="d in docs" :key="d.key" :href="d.file" target="_blank" rel="noopener" class="doc">
                <v-icon class="doc-ic">{{ d.icon }}</v-icon>
                <span class="doc-title">{{ d.title }}</span>
                <span class="doc-desc">{{ d.desc }}</span>
                <span class="doc-open">{{ ux.openPdf }}</span>
              </a>
            </div>
          </section>
        </div>

        <!-- Teléfono fijo (escritorio) -->
        <aside v-if="c.prototype" class="aside d-none d-md-flex">
          <div class="aside-inner">
            <phone-frame :src="c.prototype" :scale="phoneScale" :title="t.title" />
            <p class="aside-title">{{ ux.phoneTitle }}</p>
            <p class="aside-hint">{{ t.phoneHint }}</p>
          </div>
        </aside>
      </div>

      <footer class="case-foot">
        <v-btn text large class="bar-back" :to="{ path: '/', hash: '#ux' }">
          <v-icon left>mdi-chevron-left</v-icon>{{ ux.back }}
        </v-btn>
      </footer>
    </div>

    <div v-else class="pa-10 text-center">
      <p>{{ ux.notFound }}</p>
      <v-btn text color="primary" :to="{ path: '/', hash: '#ux' }">{{ ux.back }}</v-btn>
    </div>
  </v-app>
</template>

<script>
import i18n from "@/i18n";
import cases from "@/data/cases";
import caseTheme from "@/data/caseTheme";
import PhoneFrame from "@/components/ux/PhoneFrame.vue";
import DiamondNav from "@/components/ux/DiamondNav.vue";
import CompareSlider from "@/components/ux/CompareSlider.vue";
import { themeReveal } from "@/utils/motion";

export default {
  name: "CaseStudyView",
  components: { PhoneFrame, DiamondNav, CompareSlider },
  data: () => ({ active: -1, observer: null, vh: window.innerHeight, ba: {} }),
  computed: {
    ux() {
      const m = this.$i18n.messages;
      return (m[this.$i18n.locale] && m[this.$i18n.locale].ux) || m.en.ux;
    },
    c() {
      return cases.find((x) => x.slug === this.$route.params.slug);
    },
    t() {
      return this.c ? this.ux.cases[this.c.slug] : null;
    },
    docs() {
      return this.c.docs.map((d) => ({ ...d, ...this.t.docs[d.key] }));
    },
    phaseNames() {
      return this.t.phases.map((p) => p.name);
    },
    themeVars() {
      return { ...caseTheme(this.$vuetify.theme.dark), "--case-accent": this.c && this.c.line };
    },
    // El teléfono cabe completo en la ventana, entre 0.62 y 0.85 de escala.
    phoneScale() {
      const s = (this.vh - 190) / 800;
      return Math.max(0.62, Math.min(0.85, Number(s.toFixed(2))));
    },
  },
  watch: {
    t: {
      immediate: true,
      handler(v) {
        if (v) document.title = `${v.title} | Fernando R. Ruelas`;
      },
    },
  },
  mounted() {
    window.addEventListener("resize", this.onResize);
    if (!this.c) return;
    this.observer = new IntersectionObserver(this.onIntersect, { rootMargin: "-35% 0px -60% 0px" });
    this.$nextTick(() => {
      this.observer.observe(this.$refs.ctx);
      (this.$refs.phases || []).forEach((el) => this.observer.observe(el));
    });
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.onResize);
    if (this.observer) this.observer.disconnect();
  },
  methods: {
    img(key) {
      return (this.c.images && this.c.images[key]) || key;
    },
    // Cuánto se ve del "antes" (0 a 100); empieza a la mitad para que se note que se puede mover
    split(i, k, j) {
      const v = this.ba[`${i}-${k}-${j}`];
      return v === undefined ? 50 : v;
    },
    setSplit(i, k, j, v) {
      this.$set(this.ba, `${i}-${k}-${j}`, v);
    },
    phaseStep(i) {
      return this.ux.phaseStep.replace("{n}", i + 1).replace("{total}", this.t.phases.length);
    },
    onIntersect(entries) {
      entries.forEach((e) => {
        if (e.isIntersecting) this.active = e.target.dataset.i !== undefined ? Number(e.target.dataset.i) : -1;
      });
    },
    onResize() {
      this.vh = window.innerHeight;
    },
    goTo(i) {
      const el = document.getElementById("fase-" + (i + 1));
      if (!el) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    },
    toggleLang() {
      const lang = this.$i18n.locale === "es" ? "en" : "es";
      localStorage.setItem("language", lang);
      i18n.locale = lang;
    },
    toggleTheme(e) {
      themeReveal(e.currentTarget, () => {
        const dark = !this.$vuetify.theme.dark;
        this.$vuetify.theme.dark = dark;
        localStorage.setItem("isDarkMode", dark);
        return this.$nextTick().then(() => this.$nextTick());
      });
    },
  },
};
</script>

<style scoped>
.case {
  min-height: 100vh;
  background: var(--case-bg);
  color: var(--case-ink);
  text-align: left;
  font-size: 17px;
  line-height: 1.6;
}

/* Barra */
.case-bar {
  position: sticky;
  top: 0;
  z-index: 5;
  display: flex;
  align-items: center;
  gap: 12px;
  height: 60px;
  padding: 0 clamp(8px, 3vw, 40px);
  background: var(--case-bg);
  border-bottom: 1px solid var(--case-line);
}
.bar-back,
.bar-lang {
  text-transform: none !important;
  letter-spacing: 0 !important;
  font-weight: 600 !important;
  color: var(--case-ink) !important;
}
.bar-name {
  color: var(--case-muted);
  font-size: 15px;
}
.bar-tools {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 4px;
}

/* Portada */
.hero {
  padding: clamp(40px, 6vw, 80px) 0 clamp(24px, 3vw, 40px);
}
.hero-client {
  color: var(--case-muted);
  font-size: 16px;
  margin-bottom: 18px;
}
.hero-quote {
  font-family: var(--font);
  font-weight: 800;
  font-size: clamp(46px, 7vw, 112px);
  line-height: 0.94;
  letter-spacing: -0.045em;
  text-indent: -0.42em;
  text-wrap: balance;
  color: var(--case-accent, var(--case-blue));
  margin-bottom: 14px;
  max-width: 14ch;
}
.hero-quote-cap {
  color: var(--case-muted);
  font-size: 16px;
  max-width: 52ch;
  margin-bottom: 44px;
}
.hero-title {
  font-size: clamp(26px, 2.8vw, 40px);
  line-height: 1.15;
  font-weight: 700;
  max-width: 26ch;
  margin-bottom: 16px;
}
.hero-summary {
  font-size: clamp(17px, 1.3vw, 20px);
  color: var(--case-muted);
  max-width: 64ch;
  margin-bottom: 40px;
}
.hero-meta {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 24px 40px;
  padding: 28px 0;
  border-top: 1px solid var(--case-line);
  border-bottom: 1px solid var(--case-line);
  margin-bottom: 36px;
}
.hero-meta dt {
  font-size: 14px;
  color: var(--case-muted);
  margin-bottom: 4px;
}
.hero-meta dd {
  font-weight: 600;
  line-height: 1.4;
}
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.hero-actions .v-btn {
  text-transform: none;
  letter-spacing: 0;
  font-weight: 600;
}
.btn-doc {
  color: var(--case-ink) !important;
  border-color: var(--case-line) !important;
}

/* Cuerpo */
.case-main {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: clamp(32px, 5vw, 96px);
  max-width: 1360px;
  margin: 0 auto;
  padding: 0 clamp(20px, 4vw, 56px);
}
.story {
  min-width: 0;
  max-width: 760px;
}
.aside {
  position: sticky;
  top: 84px;
  margin-top: clamp(40px, 6vw, 80px);
  align-self: start;
  justify-content: center;
}
.aside-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.aside-title {
  font-weight: 700;
  margin: 18px 0 2px;
}
.aside-hint {
  font-size: 14px;
  color: var(--case-muted);
  max-width: 34ch;
  line-height: 1.5;
}

.block-ctx,
.phase,
.outcome {
  padding: 56px 0;
  scroll-margin-top: 190px;
}
.block-ctx {
  padding-top: 24px;
}
.sec-title {
  font-family: var(--font);
  font-weight: 700;
  font-weight: 800;
  font-size: clamp(36px, 4.4vw, 64px);
  line-height: 1;
  letter-spacing: -0.035em;
  text-wrap: balance;
  margin-bottom: 16px;
}
.lead {
  font-size: clamp(17px, 1.25vw, 19px);
  max-width: 64ch;
  margin-bottom: 28px;
}
.constraints {
  list-style: none;
  padding: 0 !important;
  display: grid;
  gap: 10px;
}
.constraints li {
  display: flex;
  align-items: flex-start;
  padding: 14px 18px;
  border-radius: 14px;
  background: var(--case-soft);
}
.constraints .v-icon {
  color: var(--case-blue) !important;
  margin-top: 4px;
}

/* Mapa del proceso */
.dnav-wrap {
  position: sticky;
  top: 60px;
  z-index: 3;
  padding: 14px 0 12px;
  background: var(--case-bg);
  border-bottom: 1px solid var(--case-line);
}
.dnav-label {
  font-size: 14px;
  color: var(--case-muted);
  margin-bottom: 6px;
}
.dnav-wrap >>> .dnav-svg {
  max-width: 520px;
}

.phase + .phase {
  border-top: 1px solid var(--case-line);
}
.phase-step {
  font-weight: 700;
  color: var(--case-blue);
  font-size: 15px;
  margin-bottom: 8px;
}
.phase-step span {
  font-weight: 400;
  color: var(--case-muted);
  margin-left: 8px;
}

.blk {
  margin-top: 36px;
}
.blk-title {
  font-size: 19px;
  font-weight: 700;
  margin-bottom: 14px;
}
.list {
  padding-left: 22px !important;
}
.list li {
  margin-bottom: 10px;
  max-width: 64ch;
}
.list li::marker {
  color: var(--case-blue);
}

/* Cifras */
.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 28px;
  margin: 8px 0 12px;
}
.blk + .stats {
  margin-top: 44px;
}
.stat {
  display: flex;
  flex-direction: column;
}
/* Cada cifra es una parada: punto de línea arriba */
.stat::before {
  content: "";
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 5px solid var(--case-blue);
  margin-bottom: 14px;
}
.stat-num {
  font-family: var(--font);
  font-weight: 700;
  font-size: clamp(56px, 6vw, 84px);
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  color: var(--case-blue);
}
.stat-label {
  font-size: 15px;
  color: var(--case-muted);
  line-height: 1.4;
  margin-top: 6px;
}

/* Enunciados */
.statement {
  margin: 28px 0 0;
  padding: 28px 32px;
  border-radius: 20px;
  background: var(--case-soft);
}
.statement figcaption {
  font-size: 14px;
  color: var(--case-muted);
  margin-bottom: 8px;
}
.statement blockquote {
  font-size: clamp(23px, 2.2vw, 32px);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.2;
  text-wrap: balance;
}

/* Pasos */
.steps {
  list-style: none;
  padding: 0 !important;
  display: grid;
  gap: 14px;
}
.steps li {
  display: grid;
  grid-template-columns: 40px 1fr;
  gap: 14px;
  align-items: start;
}
.step-n {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: var(--case-blue);
  color: #fff;
  font-family: var(--font);
  font-weight: 700;
  font-size: 20px;
}
.steps li > span:last-child {
  padding-top: 7px;
}

/* Ideas descartadas */
.discarded {
  list-style: none;
  padding: 0 !important;
}
.discarded li {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.4fr);
  gap: 20px;
  padding: 16px 0;
  border-bottom: 1px solid var(--case-line);
}
.discarded s {
  font-weight: 600;
  text-decoration-color: var(--case-muted);
  text-decoration-thickness: 2px;
}
.discarded span {
  color: var(--case-muted);
}

/* Antes y después */
.compare {
  display: grid;
  gap: 14px;
}
.cmp {
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid var(--case-line);
}
.cmp p {
  margin: 0;
  padding: 18px 20px;
  font-size: 16px;
  line-height: 1.5;
}
.cmp span {
  display: block;
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 6px;
}
.cmp-from {
  color: var(--case-muted);
}
.cmp-to {
  background: var(--case-blue-tint);
}
.cmp-to span {
  color: var(--case-blue);
}

/* Niveles IA / alumno / coach */
.tiers {
  display: grid;
  gap: 10px;
}
.tier {
  display: grid;
  grid-template-columns: minmax(0, 0.7fr) minmax(0, 1.6fr);
  gap: 20px;
  padding: 18px 22px;
  border-radius: 16px;
  border: 2px solid;
}
.tier p {
  margin: 0;
}
.tier-who {
  font-weight: 700;
}
.tier-ai {
  background: var(--case-violet-tint);
  border-color: var(--case-violet);
}
.tier-ai .tier-who {
  color: var(--case-violet);
}
.tier-user {
  background: var(--case-blue-tint);
  border-color: var(--case-blue);
}
.tier-user .tier-who {
  color: var(--case-blue);
}
.tier-coach {
  background: var(--case-amber-tint);
  border-color: var(--case-amber);
}
.tier-coach .tier-who {
  color: var(--case-amber);
}

/* Escenarios */
.scenarios {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
}
.scn {
  padding: 18px;
  border-radius: 16px;
  background: var(--case-soft);
}
.scn-ic {
  color: var(--case-blue) !important;
  margin-bottom: 8px;
}
.scn-name {
  font-weight: 700;
  margin-bottom: 4px;
}
.scn-what {
  font-size: 15px;
  color: var(--case-muted);
  line-height: 1.5;
  margin: 0;
}

.note {
  margin-top: 28px;
  font-size: 15px;
  color: var(--case-muted);
  max-width: 64ch;
}

/* Documentos */
.docs {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 14px;
}
.doc {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 22px;
  border-radius: 18px;
  border: 1px solid var(--case-line);
  color: var(--case-ink) !important;
  text-decoration: none;
  transition: border-color 0.2s ease;
}
.doc:hover,
.doc:focus-visible {
  border-color: var(--case-blue);
}
.doc-ic {
  color: var(--case-blue) !important;
  margin-bottom: 8px;
  align-self: flex-start;
}
.doc-title {
  font-weight: 700;
}
.doc-desc {
  font-size: 15px;
  color: var(--case-muted);
  line-height: 1.5;
}
.doc-open {
  margin-top: 10px;
  font-weight: 600;
  font-size: 15px;
  color: var(--case-blue);
}

.case-foot {
  max-width: 1360px;
  margin: 0 auto;
  padding: 24px clamp(20px, 4vw, 56px) 64px;
  border-top: 1px solid var(--case-line);
}

/* Portada con captura (casos sin prototipo) */
.no-phone .hero-quote {
  font-size: clamp(42px, 4.6vw, 76px);
  max-width: none;
}
.no-phone .hero-top {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  gap: clamp(32px, 4vw, 64px);
  align-items: center;
}
.hero-cover {
  display: block;
  border-radius: 14px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 30px 60px -24px rgba(15, 23, 42, 0.35), 0 0 0 1px var(--case-line);
  margin-bottom: 40px;
}
.hero-cover img {
  display: block;
  width: 100%;
  height: auto;
}
.browser-bar {
  display: flex;
  gap: 6px;
  padding: 10px 12px;
  background: #eef1f5;
}
.browser-bar i {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #cfd6e0;
}

/* Sin teléfono: la historia usa todo el ancho */
.case-main.no-phone {
  grid-template-columns: minmax(0, 1fr);
}
.no-phone .story {
  max-width: 1120px;
}
.no-phone .dnav-wrap >>> .dnav-svg {
  max-width: 600px;
}

/* Antes / después */
.ba-list {
  display: grid;
  gap: 40px;
}
.ba {
  margin: 0;
}
.ba-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}
.ba-title {
  font-weight: 700;
  margin: 0;
}
.ba-toggle {
  display: inline-flex;
  padding: 4px;
  border-radius: 999px;
  background: var(--case-soft);
  border: 1px solid var(--case-line);
}
.ba-toggle button {
  text-transform: none;
  letter-spacing: 0;
  padding: 8px 20px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 15px;
  color: var(--case-muted);
  transition: background 0.2s ease, color 0.2s ease;
}
.ba-toggle button.on {
  background: var(--case-blue);
  color: #fff;
}
.ba-toggle button:focus-visible {
  outline: 2px solid var(--case-blue);
  outline-offset: 2px;
}
.ba figcaption,
.fig figcaption {
  font-size: 15px;
  color: var(--case-muted);
  margin-top: 10px;
  max-width: 70ch;
}
.ba-caps {
  max-width: none !important;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}
.ba-caps a {
  color: inherit;
  text-decoration: none;
  transition: opacity 200ms ease;
}
.ba-caps a.off {
  opacity: 0.35;
}
@media (hover: hover) and (pointer: fine) {
  .ba-caps a:hover {
    text-decoration: underline;
    text-underline-offset: 4px;
  }
}
.fig {
  margin: 0;
}
/* La captura se descubre de arriba a abajo, una sola vez */
.fig a {
  display: block;
  border-radius: 18px;
  overflow: hidden;
  clip-path: inset(0);
  transition: clip-path 760ms var(--ease-in-out);
}
.fig.route-pending a {
  clip-path: inset(0 0 100% 0);
}
.fig img {
  transition: transform 400ms var(--ease-out);
}
@media (hover: hover) and (pointer: fine) {
  .fig a:hover img {
    transform: scale(1.015);
  }
}
.fig img {
  display: block;
  width: 100%;
  border-radius: 18px;
  border: 1px solid var(--case-line);
}

/* Dos caminos */
.paths {
  display: grid;
  gap: 14px;
}
.path {
  padding: 20px 22px;
  border-radius: 18px;
  border: 1px solid var(--case-line);
}
.path-label {
  font-weight: 700;
  margin-bottom: 12px;
}
.path-steps {
  list-style: none;
  padding: 0 !important;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 4px;
}
.path-steps li {
  font-size: 15px;
}
.path-steps li + li::before {
  content: "›";
  margin: 0 10px 0 6px;
  color: var(--case-muted);
}
.path-bad .path-label,
.path-bad li {
  color: var(--case-muted);
}
.path-good {
  background: var(--case-blue-tint);
  border-color: transparent;
}
.path-good .path-label {
  color: var(--case-blue);
}
.path-good li {
  font-weight: 600;
}

/* Hallazgos */
.findings {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 14px;
}
.finding {
  padding: 22px;
  border-radius: 18px;
  background: var(--case-soft);
}
.finding .step-n {
  width: 34px;
  height: 34px;
  font-size: 18px;
  margin-bottom: 12px;
}
.chips {
  list-style: none;
  padding: 0 !important;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
}
.chips li {
  font-size: 13px;
  padding: 4px 10px;
  border-radius: 8px;
  border: 1px dashed var(--case-muted);
  color: var(--case-muted);
}

/* Comparación */
.versus {
  border: 1px solid var(--case-line);
  border-radius: 18px;
  overflow: hidden;
}
.vs-row {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1fr) minmax(0, 1fr);
}
.vs-row span {
  padding: 14px 18px;
  font-size: 16px;
  border-top: 1px solid var(--case-line);
}
.vs-head span {
  border-top: 0;
  font-weight: 700;
}
.vs-k {
  font-weight: 600;
}
.vs-a {
  color: var(--case-muted);
}
.vs-b {
  background: var(--case-blue-tint);
  font-weight: 600;
}
.vs-head .vs-b {
  color: var(--case-blue);
}

/* Quién gana */
.groups {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 14px;
}
.group {
  padding: 22px;
  border-radius: 18px;
  background: var(--case-soft);
}
.achv-ic-case {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: var(--case-blue-tint);
  margin-bottom: 14px;
}
.achv-ic-case .v-icon {
  color: var(--case-blue) !important;
}
.group-list {
  padding-left: 18px !important;
  margin: 0;
}
.group-list li {
  font-size: 15px;
  color: var(--case-muted);
  margin-bottom: 4px;
}
@media (prefers-reduced-motion: reduce) {
  .fig img {
    transition: none;
  }
}

@media (max-width: 959px) {
  .no-phone .hero-top {
    grid-template-columns: minmax(0, 1fr);
  }
  .case-main {
    grid-template-columns: minmax(0, 1fr);
  }
  .dnav-wrap {
    top: 60px;
  }
}
@media (max-width: 599px) {
  .vs-row {
    grid-template-columns: 1fr 1fr;
  }
  .vs-head span:first-child {
    display: none;
  }
  .vs-k {
    grid-column: 1 / -1;
    padding-bottom: 0 !important;
  }
  .vs-row .vs-a,
  .vs-row .vs-b {
    border-top: 0;
  }
  .discarded li,
  .tier,
  .cmp {
    grid-template-columns: 1fr;
  }
  .discarded li {
    gap: 4px;
  }
  .tier {
    gap: 4px;
  }
}
</style>
