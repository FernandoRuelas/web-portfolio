<template>
  <transition name="pop">
    <button v-show="showButton" type="button" class="to-top" :aria-label="$t('backToTop')" :style="{ '--p': scrollProgress }" @click="scrollToTop">
      <v-icon>mdi-arrow-up</v-icon>
    </button>
  </transition>
</template>

<script>
export default {
  name: "BtnScroll",
  data: () => ({ showButton: false, scrollProgress: 0 }),
  mounted() {
    window.addEventListener("scroll", this.updateScroll, { passive: true });
  },
  beforeDestroy() {
    window.removeEventListener("scroll", this.updateScroll);
  },
  methods: {
    updateScroll() {
      const scrollTop = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      this.scrollProgress = max > 0 ? Math.round((scrollTop / max) * 100) : 0;
      this.showButton = scrollTop > 400;
    },
    scrollToTop() {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    },
  },
};
</script>

<style>
/* El avance de lectura se dibuja como un anillo de línea alrededor del botón */
.to-top {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 6;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: conic-gradient(var(--ink) calc(var(--p) * 1%), var(--rule) 0);
  box-shadow: var(--shadow);
  transition: transform 160ms var(--ease-out);
}
.to-top::before {
  content: "";
  position: absolute;
  inset: 5px;
  border-radius: 50%;
  background: var(--panel);
}
.to-top .v-icon {
  position: relative;
  color: var(--ink) !important;
}
.to-top:active {
  transform: scale(0.94);
}
.pop-enter-active {
  transition: opacity 200ms ease, transform 220ms var(--ease-out);
}
.pop-leave-active {
  transition: opacity 140ms ease, transform 160ms var(--ease-out);
}
.pop-enter,
.pop-leave-to {
  opacity: 0;
  transform: scale(0.9);
}
@media (prefers-reduced-motion: reduce) {
  .to-top,
  .pop-enter-active,
  .pop-leave-active {
    transition: none;
  }
}
</style>
