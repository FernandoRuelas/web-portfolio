<template>
  <section id="ux" class="station" :style="{ '--line': 'var(--l-cases)' }">
    <div class="wrap">
      <div class="sign">
        <span class="sign-disc" aria-hidden="true"><v-icon>mdi-map-marker-path</v-icon></span>
        <h2 class="sign-title">{{ ux.title }}</h2>
      </div>
      <p class="sign-sub">{{ ux.subtitle }}</p>

      <!-- Catálogo: todos los casos a la vista; el detalle vive en /casos/:slug -->
      <ul class="ux-grid">
        <li v-for="c in items" :key="c.slug" class="case-card" :style="{ '--line': c.line }">
          <div class="case-visual" :class="{ 'has-cover': !c.prototype }" aria-hidden="true">
            <phone-frame v-if="c.prototype" :src="c.prototype" :scale="0.56" :interactive="false" />
            <div v-else class="browser">
              <div class="browser-bar"><i></i><i></i><i></i></div>
              <img :src="c.cover" alt="" loading="lazy" />
            </div>
          </div>

          <!-- Cada caso es una línea con sus cuatro paradas del doble diamante -->
          <ol class="case-line" :aria-label="ux.processLabel">
            <li v-for="p in c.text.phases" :key="p.name">
              <span class="cl-dot" aria-hidden="true"></span>
              <span class="cl-name">{{ p.name }}</span>
            </li>
          </ol>

          <div class="case-body">
            <p class="case-client">{{ c.text.client }}</p>
            <h3 class="case-quote">
              <!-- El enlace cubre toda la tarjeta (ver .case-link::after) -->
              <router-link class="case-link" :to="{ name: 'case', params: { slug: c.slug } }">{{ c.text.quote }}</router-link>
            </h3>
            <p class="case-summary">{{ c.text.summary }}</p>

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
        </li>
      </ul>
    </div>
  </section>
</template>

<script>
import cases from "@/data/cases";
import PhoneFrame from "@/components/ux/PhoneFrame.vue";

export default {
  name: "UxSection",
  components: { PhoneFrame },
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
.ux-grid {
  list-style: none;
  padding: 0 !important;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 400px), 1fr));
  gap: 28px;
}

.case-card {
  position: relative;
  display: flex;
  flex-direction: column;
  background: var(--panel);
  border: 1px solid var(--rule);
  border-radius: 24px;
  overflow: hidden;
  transition: box-shadow 240ms var(--ease-out), border-color 240ms ease;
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
  height: 280px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding-top: 36px;
  overflow: hidden;
  background: var(--ground);
}
.case-visual > * {
  transition: transform 240ms var(--ease-out);
}
.case-visual.has-cover {
  justify-content: flex-start;
  padding: 36px 0 0 36px;
}
.browser {
  width: 135%;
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
  padding: 0 clamp(18px, 2vw, 28px) !important;
  margin: -13px 0 0;
}
.case-line::before {
  content: "";
  position: absolute;
  left: clamp(18px, 2vw, 28px);
  right: clamp(18px, 2vw, 28px);
  top: 10px;
  height: var(--route);
  border-radius: var(--route);
  background: var(--line);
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
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 22px clamp(22px, 2.5vw, 34px) 28px;
}
.case-client {
  font-size: var(--t-label);
  font-weight: 600;
  color: var(--ink-2);
  margin-bottom: 10px !important;
}
.case-quote {
  font-weight: 800;
  font-size: var(--t-title);
  line-height: 1.08;
  letter-spacing: -0.025em;
  margin-bottom: 14px;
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
  margin-bottom: 24px !important;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.case-foot {
  margin-top: auto;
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
@media (max-width: 599px) {
  .case-visual {
    height: 220px;
  }
}
</style>
