<template>
  <section id="ux" class="ux" :style="themeVars">
    <header class="ux-head">
      <h1 class="text-1-subtitle">{{ ux.title }}</h1>
      <p class="text-2-subtitle mb-0">{{ ux.subtitle }}</p>
    </header>

    <!-- Vista de catálogo: todos los casos a la vista; el detalle vive en /casos/:slug -->
    <ul class="ux-grid">
      <li v-for="c in items" :key="c.slug" class="case-card">
        <div class="case-visual" :class="{ 'has-cover': !c.prototype }" aria-hidden="true">
          <phone-frame v-if="c.prototype" :src="c.prototype" :scale="0.56" :interactive="false" />
          <div v-else class="browser">
            <div class="browser-bar"><i></i><i></i><i></i></div>
            <img :src="c.cover" alt="" loading="lazy" />
          </div>
        </div>

        <div class="case-body">
          <p class="case-client">{{ c.text.client }}</p>
          <h2 class="case-quote">
            <!-- El enlace cubre toda la tarjeta (ver .case-link::after) -->
            <router-link class="case-link" :to="{ name: 'case', params: { slug: c.slug } }">{{ c.text.quote }}</router-link>
          </h2>
          <p class="case-summary">{{ c.text.summary }}</p>

          <ul class="case-tags">
            <li v-for="t in c.text.tags.slice(0, 3)" :key="t">{{ t }}</li>
          </ul>

          <div class="case-foot">
            <span class="case-more">
              {{ ux.viewCase }}
              <v-icon small>mdi-chevron-right</v-icon>
            </span>
            <a v-if="c.prototype" class="case-proto" :href="c.prototype" target="_blank" rel="noopener">
              <v-icon small>mdi-cellphone</v-icon>{{ ux.tryPrototype }}
            </a>
          </div>
        </div>
      </li>
    </ul>
  </section>
</template>

<script>
import "../style/GeneralStyle.css";
import cases from "@/data/cases";
import caseTheme from "@/data/caseTheme";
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
    themeVars() {
      return caseTheme(this.$vuetify.theme.dark);
    },
  },
};
</script>

<style scoped>
.ux {
  padding: 96px clamp(16px, 4vw, 56px) 48px;
}
.ux-head {
  margin-bottom: 40px;
}
.ux-grid {
  list-style: none;
  padding: 0 !important;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 380px), 1fr));
  gap: 24px;
  max-width: 1360px;
  margin: 0 auto;
}

.case-card {
  position: relative;
  display: flex;
  flex-direction: column;
  text-align: left;
  background: var(--case-soft);
  border-radius: 24px;
  color: var(--case-ink);
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.case-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 24px 48px -28px rgba(15, 23, 42, 0.45);
}
.case-card:focus-within {
  outline: 3px solid var(--case-blue);
  outline-offset: 3px;
}

/* Vista previa recortada: el teléfono asoma, la captura se sale del borde */
.case-visual {
  height: 280px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding-top: 36px;
  overflow: hidden;
  background: radial-gradient(120% 100% at 50% 100%, var(--case-blue-tint), transparent 75%);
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
  box-shadow: 0 24px 48px -24px rgba(15, 23, 42, 0.35), 0 0 0 1px var(--case-line);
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

.case-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 28px clamp(22px, 2.5vw, 36px) 28px;
}
.case-client {
  font-size: 14px;
  color: var(--case-muted);
  margin-bottom: 12px;
}
.case-quote {
  font-family: "Barlow Condensed", sans-serif;
  font-weight: 600;
  font-size: clamp(28px, 2.6vw, 38px);
  line-height: 1.05;
  letter-spacing: -0.01em;
  margin-bottom: 14px;
}
.case-link {
  color: var(--case-blue) !important;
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
  font-size: 16px;
  line-height: 1.55;
  color: var(--case-muted);
  margin-bottom: 20px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.case-tags {
  list-style: none;
  padding: 0 !important;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 24px;
}
.case-tags li {
  font-size: 13px;
  padding: 4px 12px;
  border-radius: 999px;
  border: 1px solid var(--case-line);
  background: var(--case-bg);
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
  font-weight: 700;
  color: var(--case-blue);
}
.case-more .v-icon {
  color: inherit;
  transition: transform 0.2s ease;
}
.case-card:hover .case-more .v-icon {
  transform: translateX(3px);
}
/* Queda por encima del enlace de la tarjeta para abrir el prototipo directo */
.case-proto {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
  color: var(--case-ink) !important;
  text-decoration: none;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--case-line);
  background: var(--case-bg);
}
.case-proto .v-icon {
  color: inherit;
}
.case-proto:hover {
  border-color: var(--case-blue);
}

@media (prefers-reduced-motion: reduce) {
  .case-card,
  .case-more .v-icon {
    transition: none;
  }
  .case-card:hover {
    transform: none;
  }
}
@media (max-width: 599px) {
  .case-visual {
    height: 220px;
  }
}
</style>
