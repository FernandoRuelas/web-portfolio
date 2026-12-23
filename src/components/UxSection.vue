<template>
  <section id="ux" class="station" :style="{ '--line': 'var(--l-cases)' }">
    <div class="wrap">
      <div v-draw-route class="sign">
        <span class="sign-disc" aria-hidden="true"><v-icon>mdi-map-marker-path</v-icon></span>
        <h2 class="sign-title">{{ ux.title }}</h2>
      </div>
      <p class="sign-sub">{{ ux.subtitle }}</p>

      <!-- Cada caso es un panel. En escritorio se apilan: el siguiente llega encima del anterior -->
      <ul ref="stack" class="stack" @focusin="showFocused">
        <li v-for="c in items" :key="c.slug" class="stack-item" :style="{ '--line': c.line }">
          <article class="case-card">
            <div class="case-body">
              <p class="case-client">{{ c.text.client }}</p>
              <h3 class="case-quote" :style="leaving === c.slug ? { viewTransitionName: 'case-quote' } : null">
                <!-- El enlace cubre todo el panel (ver .case-link::after) -->
                <router-link class="case-link" :to="{ name: 'case', params: { slug: c.slug } }" @click.native="leaving = c.slug">{{ c.text.quote }}</router-link>
              </h3>
              <p class="case-summary">{{ c.text.summary }}</p>

              <!-- Cuatro paradas del doble diamante -->
              <ol v-draw-route class="case-line" :aria-label="ux.processLabel">
                <li v-for="p in c.text.phases" :key="p.name">
                  <span class="cl-dot" aria-hidden="true"></span>
                  <span class="cl-name">{{ p.name }}</span>
                </li>
              </ol>

              <div class="case-foot">
                <span class="case-more">
                  {{ ux.viewCase }}
                  <v-icon small>mdi-arrow-right</v-icon>
                </span>
                <a v-if="c.prototype" class="case-proto" :href="c.prototype" target="_blank" rel="noopener">
                  <v-icon small>mdi-cellphone</v-icon>{{ ux.tryPrototype }}
                </a>
              </div>
            </div>

            <div class="case-visual" :class="{ 'has-cover': !c.prototype }" aria-hidden="true">
              <phone-frame v-if="c.prototype" :src="c.prototype" :scale="$vuetify.breakpoint.mdAndUp ? 0.86 : 0.62" :interactive="false" />
              <div v-else class="browser">
                <div class="browser-bar"><i></i><i></i><i></i></div>
                <img :src="c.cover" alt="" loading="lazy" />
              </div>
            </div>
            <span class="case-shade" aria-hidden="true"></span>
          </article>
        </li>
      </ul>
    </div>
  </section>
</template>

<script>
import cases from "@/data/cases";
import PhoneFrame from "@/components/ux/PhoneFrame.vue";
import { onScrollFrame, reduceMotion } from "@/utils/motion";

export default {
  name: "UxSection",
  components: { PhoneFrame },
  // Caso al que se está entrando: solo su frase viaja a la página siguiente
  data: () => ({ leaving: null }),
  mounted() {
    if (!reduceMotion()) this.stopScroll = onScrollFrame(this.recede);
  },
  beforeDestroy() {
    if (this.stopScroll) this.stopScroll();
  },
  methods: {
    stacked() {
      return getComputedStyle(this.$refs.stack.children[0]).position === "sticky";
    },
    // El panel cubierto se aleja un poco conforme el siguiente lo tapa
    recede() {
      const rows = [...this.$refs.stack.children];
      const on = this.stacked();
      const boxes = rows.map((r) => r.getBoundingClientRect());
      rows.forEach((row, i) => {
        const next = boxes[i + 1];
        const p = on && next ? Math.max(0, Math.min(1, (boxes[i].bottom - next.top) / boxes[i].height)) : 0;
        const card = row.firstElementChild;
        card.style.transform = p ? `scale(${1 - p * 0.05})` : "";
        card.lastElementChild.style.opacity = p * 0.55;
      });
    },
    // Con teclado, un panel tapado se trae al frente
    showFocused(e) {
      if (!this.stacked() || !e.target.matches(":focus-visible")) return;
      const rows = [...this.$refs.stack.children];
      const i = rows.findIndex((r) => r.contains(e.target));
      const gap = parseFloat(getComputedStyle(this.$refs.stack).rowGap) || 0;
      const top = this.$refs.stack.getBoundingClientRect().top + window.scrollY;
      window.scrollTo(0, top + i * (rows[i].offsetHeight + gap) - 92);
    },
  },
  computed: {
    ux() {
      const m = this.$i18n.messages;
      return (m[this.$i18n.locale] && m[this.$i18n.locale].ux) || m.en.ux;
    },
    items() {
      return cases.map((c) => ({ ...c, text: this.ux.cases[c.slug] }));
    },
  },
};
</script>

<style scoped>
.stack {
  list-style: none;
  padding: 0 !important;
  margin: 0;
  display: grid;
  gap: 28px;
}
.case-card {
  position: relative;
  display: grid;
  background: var(--panel);
  border: 1px solid var(--rule);
  border-radius: 28px;
  overflow: hidden;
  transform-origin: center top;
  transition: box-shadow 240ms var(--ease-out), border-color 240ms ease;
}
.case-shade {
  position: absolute;
  inset: 0;
  z-index: 3;
  background: var(--ground);
  opacity: 0;
  pointer-events: none;
}
@media (min-width: 960px) {
  .case-card {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
    height: clamp(560px, calc(100vh - 132px), 720px);
  }
}
/* Solo se apilan si el panel cabe completo en la pantalla */
@media (min-width: 960px) and (min-height: 680px) and (prefers-reduced-motion: no-preference) {
  .stack-item {
    position: sticky;
    top: 92px;
  }
}
@media (hover: hover) and (pointer: fine) {
  /* La tarjeta no se mueve: suben la vista previa y el tren recorre las paradas */
  .case-card:hover {
    box-shadow: var(--shadow);
    border-color: var(--line);
  }
  .case-card:hover .case-visual > * {
    transform: translateY(-6px);
  }
  .case-card:hover .cl-dot {
    background: var(--line);
  }
  .case-card:hover .case-more .v-icon {
    transform: translateX(3px);
  }
}
.case-card:focus-within {
  outline: 3px solid var(--line);
  outline-offset: 3px;
}

.case-visual {
  min-width: 0;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding-top: 56px;
  overflow: hidden;
  background: var(--ground);
}
.case-visual > * {
  transition: transform 240ms var(--ease-out);
}
.case-visual.has-cover {
  justify-content: flex-start;
  padding: 72px 0 0 48px;
}
.browser {
  width: 175%;
  flex: none;
  border-radius: 12px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 24px 48px -24px rgba(15, 23, 42, 0.35), 0 0 0 1px rgba(15, 23, 42, 0.08);
}
.browser-bar {
  display: flex;
  gap: 6px;
  padding: 9px 12px;
  background: #eef1f5;
}
.browser-bar i {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #cfd6e0;
}
.browser img {
  display: block;
  width: 100%;
  height: auto;
}

/* Línea del caso: riel de color con cuatro paradas */
.case-line {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  list-style: none;
  padding: 0 !important;
  margin: auto 0 34px;
  max-width: 520px;
}
.case-line::before {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 10px;
  transform-origin: left center;
  transition: transform 700ms var(--ease-in-out);
  height: var(--route);
  border-radius: var(--route);
  background: var(--line);
}
.case-line.route-pending::before {
  transform: scaleX(0);
}
.case-line li {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}
.case-line li:last-child {
  align-items: flex-end;
}
.case-line li:nth-child(2),
.case-line li:nth-child(3) {
  align-items: center;
}
.cl-dot {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--panel);
  border: 5px solid var(--line);
  transition: background-color 160ms ease;
}
/* Las paradas se llenan en orden al pasar el cursor; al salir se vacían juntas */
.case-card:hover .case-line li:nth-child(2) .cl-dot {
  transition-delay: 60ms;
}
.case-card:hover .case-line li:nth-child(3) .cl-dot {
  transition-delay: 120ms;
}
.case-card:hover .case-line li:nth-child(4) .cl-dot {
  transition-delay: 180ms;
}
.cl-name {
  font-size: var(--t-label);
  font-weight: 700;
  color: var(--ink-2);
}

.case-body {
  min-width: 0;
  display: flex;
  flex-direction: column;
  padding: clamp(26px, 3.6vw, 52px);
}
.case-client {
  font-size: var(--t-label);
  font-weight: 600;
  color: var(--ink-2);
  margin-bottom: 10px !important;
}
.case-quote {
  font-weight: 800;
  font-size: var(--t-quote);
  line-height: 1;
  letter-spacing: -0.04em;
  margin-bottom: 20px;
  /* La comilla cuelga fuera del margen: las letras quedan alineadas */
  text-indent: -0.42em;
  text-wrap: balance;
}
.case-link {
  color: var(--ink) !important;
  text-decoration: none;
  outline: none;
}
.case-link::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
}
.case-summary {
  font-size: var(--t-body);
  line-height: 1.6;
  color: var(--ink-2);
  max-width: 52ch;
  margin-bottom: 32px !important;
}
.case-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}
.case-more {
  font-weight: 800;
  color: var(--ink);
}
.case-more .v-icon {
  color: var(--line) !important;
  transition: transform 200ms var(--ease-out);
}
/* Queda por encima del enlace de la tarjeta para abrir el prototipo directo */
.case-proto {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 40px;
  font-size: var(--t-label);
  font-weight: 700;
  color: var(--ink) !important;
  text-decoration: none;
  padding: 0 14px;
  border-radius: 999px;
  border: 2px solid var(--rule);
}
.case-proto {
  transition: transform 160ms var(--ease-out), border-color 160ms ease;
}
.case-proto:active {
  transform: scale(0.97);
}
.case-proto .v-icon {
  color: inherit !important;
}
@media (hover: hover) and (pointer: fine) {
  .case-proto:hover {
    border-color: var(--line);
  }
}
@media (prefers-reduced-motion: reduce) {
  .case-visual > *,
  .case-line::before,
  .case-more .v-icon {
    transition: none;
  }
  .case-card:hover .case-visual > * {
    transform: none;
  }
  .case-card:hover .cl-dot {
    transition-delay: 0ms !important;
  }
}
@media (max-width: 959px) {
  .case-visual {
    order: -1;
    height: 320px;
    padding-top: 36px;
  }
  .case-visual.has-cover {
    padding: 40px 0 0 28px;
  }
  .browser {
    width: 140%;
  }
  .case-line {
    margin-top: 0;
  }
}
</style>
