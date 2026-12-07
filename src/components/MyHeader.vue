<template>
  <header class="hdr" :class="{ scrolled: haveScroll }">
    <div class="hdr-in">
      <button type="button" class="hdr-icon d-md-none" :aria-label="$t('menu')" :aria-expanded="String(drawer)" @click="drawer = !drawer">
        <v-icon>{{ drawer ? "mdi-close" : "mdi-menu" }}</v-icon>
      </button>

      <a href="#home" class="brand" @click.prevent="go('#home')">Fernando R. Ruelas</a>

      <!-- La navegación es un mapa de línea: cada sección es una estación -->
      <nav class="line-nav d-none d-md-block" aria-label="Secciones">
        <ol class="line-map" :style="{ '--at': activeIndex }">
          <!-- El tren: un marcador que viaja por el riel hasta la estación actual -->
          <li class="train" aria-hidden="true" :style="{ '--line': items[activeIndex].color }"></li>
          <li v-for="item in items" :key="item.id" :style="{ '--line': item.color }">
            <a
              :href="item.id"
              class="stop"
              :class="{ on: activeSection === item.id }"
              :aria-current="activeSection === item.id ? 'true' : null"
              @click.prevent="go(item.id)"
            >
              <span class="stop-dot" aria-hidden="true"></span>
              <span class="stop-name">{{ item.title }}</span>
            </a>
          </li>
        </ol>
      </nav>

      <div class="hdr-actions">
        <button type="button" class="hdr-icon hdr-lang" :aria-label="$t('language')" @click="changedLanguage($i18n.locale === 'es' ? 'en' : 'es')">
          {{ $i18n.locale === "es" ? "EN" : "ES" }}
        </button>
        <button type="button" class="hdr-icon" :aria-label="$t('theme')" @click="toggleDarkMode">
          <v-icon>{{ isDark ? "mdi-weather-sunny" : "mdi-weather-night" }}</v-icon>
        </button>
        <a class="btn btn-ghost hdr-cv d-none d-sm-inline-flex" :href="cvUrl" download="Fernando_Rodriguez_CV_UX_Designer_en.pdf">
          <v-icon small>mdi-download</v-icon>{{ $t("downloadCV") }}
        </a>
      </div>
    </div>

    <transition name="drop">
      <nav v-if="drawer" class="drawer d-md-none" aria-label="Secciones">
        <ol class="drawer-map">
          <li v-for="item in items" :key="item.id" :style="{ '--line': item.color }">
            <a :href="item.id" class="stop" :class="{ on: activeSection === item.id }" @click.prevent="go(item.id)">
              <span class="stop-dot" aria-hidden="true"></span>
              <span class="stop-name">{{ item.title }}</span>
            </a>
          </li>
        </ol>
        <a class="btn btn-ghost" :href="cvUrl" download="Fernando_Rodriguez_CV_UX_Designer_en.pdf">
          <v-icon small>mdi-download</v-icon>{{ $t("downloadCV") }}
        </a>
      </nav>
    </transition>
  </header>
</template>

<script>
import i18n from "@/i18n";

export default {
  name: "MyHeader",
  data: () => ({
    drawer: false,
    activeSection: "#home",
    haveScroll: false,
    isDark: localStorage.getItem("isDarkMode") === "true",
  }),
  mounted() {
    window.addEventListener("scroll", this.onScroll, { passive: true });
    this.onScroll();
  },
  beforeDestroy() {
    window.removeEventListener("scroll", this.onScroll);
  },
  computed: {
    activeIndex() {
      return Math.max(0, this.items.findIndex((i) => i.id === this.activeSection));
    },
    cvUrl() {
      return `${process.env.BASE_URL}files/Fernando_Rodriguez_CV_UX_Designer_en.pdf`;
    },
    items() {
      return [
        { title: this.$t("home"), id: "#home", color: "var(--ink)" },
        { title: this.$t("uxCase"), id: "#ux", color: "var(--l-cases)" },
        { title: this.$t("projects"), id: "#projects", color: "var(--l-projects)" },
        { title: this.$t("aboutMe"), id: "#aboutMe", color: "var(--l-exp)" },
        { title: this.$t("contactMe"), id: "#contactMe", color: "var(--l-contact)" },
      ];
    },
  },
  watch: {
    isDark(val) {
      this.$vuetify.theme.dark = val;
      localStorage.setItem("isDarkMode", val);
    },
  },
  methods: {
    go(id) {
      this.drawer = false;
      this.$scrollTo(id);
    },
    toggleDarkMode() {
      this.isDark = !this.isDark;
    },
    changedLanguage(language) {
      localStorage.setItem("language", language);
      i18n.locale = language;
    },
    onScroll() {
      const y = window.scrollY;
      this.haveScroll = y > 0;
      for (const section of this.items) {
        const el = document.querySelector(section.id);
        if (el) {
          const top = el.offsetTop - 120;
          if (y >= top && y < top + el.offsetHeight) this.activeSection = section.id;
        }
      }
    },
  },
};
</script>

<style>
.hdr {
  position: sticky;
  top: 0;
  z-index: 5;
  background: transparent;
  transition: background-color 200ms ease, box-shadow 200ms ease;
}
.hdr.scrolled {
  background: var(--ground);
  box-shadow: 0 1px 0 var(--rule);
}
.hdr-in {
  display: flex;
  align-items: center;
  gap: 24px;
  max-width: var(--wrap);
  margin: 0 auto;
  padding: 14px var(--gutter);
}
.brand {
  font-weight: 800;
  font-size: 18px;
  letter-spacing: -0.01em;
  color: var(--ink) !important;
  text-decoration: none;
  white-space: nowrap;
}
.line-nav {
  flex: 1;
  display: flex;
  justify-content: center;
}
.line-map,
.drawer-map {
  list-style: none;
  padding: 0 !important;
  margin: 0;
}
.line-map {
  display: flex;
  position: relative;
}
/* Riel que une las estaciones */
.line-map li {
  position: relative;
  width: 108px;
}
.line-map li.train {
  position: absolute;
  z-index: 2;
  left: 0;
  top: 0;
  width: 108px;
  height: 21px;
  pointer-events: none;
  transform: translateX(calc(var(--at) * 108px));
  transition: transform 420ms var(--ease-in-out);
}
.line-map li.train::before {
  content: "";
  position: absolute;
  left: 50%;
  top: 0;
  width: 21px;
  height: 21px;
  margin-left: -10.5px;
  border-radius: 50%;
  background: var(--line);
  transform: scale(1.1);
  transition: background-color 320ms ease;
}
/* Tramo de riel hacia la siguiente estación */
.line-map li:not(.train):not(:last-child)::after {
  content: "";
  position: absolute;
  left: 50%;
  width: 100%;
  top: 9px;
  height: 3px;
  background: var(--rule);
}
.stop {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 0 14px;
  text-decoration: none;
  color: var(--ink-2) !important;
  font-size: 14px;
  font-weight: 600;
}
.stop-dot {
  width: 21px;
  height: 21px;
  border-radius: 50%;
  background: var(--ground);
  border: 3px solid var(--rule);
  transition: background-color 220ms var(--ease-out), border-color 220ms var(--ease-out), transform 220ms var(--ease-out);
}
.stop.on {
  color: var(--ink) !important;
  font-weight: 800;
}
.stop.on .stop-dot {
  border-color: var(--line);
}
@media (hover: hover) and (pointer: fine) {
  .stop:hover .stop-dot {
    border-color: var(--line);
  }
  .stop:hover {
    color: var(--ink) !important;
  }
}
.hdr-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-left: auto;
}
.hdr-icon {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: var(--ink);
  font-weight: 800;
  font-size: 14px;
  text-decoration: none !important;
  transition: background-color 160ms ease;
}
.hdr-icon .v-icon {
  color: var(--ink) !important;
}
@media (hover: hover) and (pointer: fine) {
  .hdr-icon:hover {
    background: var(--rule);
  }
}
.hdr-cv {
  min-height: 42px;
  margin-left: 6px;
}

/* Menú móvil: la misma línea, en vertical */
.drawer {
  padding: 8px var(--gutter) 24px;
  background: var(--ground);
  box-shadow: 0 1px 0 var(--rule);
}
.drawer-map {
  position: relative;
  margin-bottom: 20px;
}
.drawer-map::before {
  content: "";
  position: absolute;
  left: 9px;
  top: 14px;
  bottom: 14px;
  width: 3px;
  border-radius: 3px;
  background: var(--rule);
}
.drawer-map .stop.on .stop-dot {
  background: var(--line);
}
.drawer-map .stop {
  flex-direction: row;
  gap: 16px;
  padding: 10px 0;
  font-size: 18px;
}
.drop-enter-active {
  transition: opacity 200ms ease, transform 240ms var(--ease-out);
}
.drop-leave-active {
  transition: opacity 140ms ease, transform 160ms var(--ease-out);
}
.drop-enter,
.drop-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
@media (prefers-reduced-motion: reduce) {
  .stop-dot,
  .line-map li.train,
  .line-map li.train::before,
  .drop-enter-active,
  .drop-leave-active {
    transition: none;
  }
}
</style>
