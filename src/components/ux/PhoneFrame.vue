<template>
  <div class="phone" :style="{ width: w + 'px', height: h + 'px' }">
    <div class="phone-screen">
      <iframe
        :src="src"
        :title="title"
        :tabindex="interactive ? 0 : -1"
        :style="{ transform: `scale(${scale})`, pointerEvents: interactive ? 'auto' : 'none' }"
        loading="lazy"
        @load="loaded = true"
      ></iframe>
      <div v-if="!loaded" class="phone-loading">
        <v-progress-circular indeterminate size="28" width="3" color="#3B82F6"></v-progress-circular>
      </div>
    </div>
  </div>
</template>

<script>
// El prototipo está pensado para 390 × 780 px; aquí se escala sin perder proporción.
const SCREEN_W = 390;
const SCREEN_H = 780;
const BEZEL = 10;

export default {
  name: "PhoneFrame",
  props: {
    src: { type: String, required: true },
    title: { type: String, default: "Prototipo" },
    scale: { type: Number, default: 0.8 },
    interactive: { type: Boolean, default: true },
  },
  data: () => ({ loaded: false }),
  computed: {
    w() {
      return Math.round(SCREEN_W * this.scale) + BEZEL * 2;
    },
    h() {
      return Math.round(SCREEN_H * this.scale) + BEZEL * 2;
    },
  },
};
</script>

<style scoped>
.phone {
  position: relative;
  flex: none;
  padding: 10px;
  border-radius: 44px;
  background: #1c1f26;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.06) inset, 0 30px 60px -20px rgba(30, 64, 175, 0.45);
}
.phone-screen {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 34px;
  background: #fff;
}
.phone-screen iframe {
  width: 390px;
  height: 780px;
  border: 0;
  transform-origin: 0 0;
  display: block;
}
.phone-loading {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: #fff;
}
</style>
