<template>
  <div class="cs" :class="{ dragging, tall: ratio < 1 }" :style="{ '--x': value + '%', aspectRatio: ratio }">
    <img :src="after" :alt="afterAlt" loading="lazy" draggable="false" @load="ratio = $event.target.naturalWidth / $event.target.naturalHeight" />
    <img class="cs-before" :src="before" :alt="beforeAlt" loading="lazy" draggable="false" />
    <span class="cs-line" aria-hidden="true"><span class="cs-knob"><v-icon small>mdi-arrow-left-right</v-icon></span></span>
    <!-- El control real es un rango: funciona con mouse, dedo y teclado -->
    <input
      type="range"
      min="0"
      max="100"
      :value="value"
      :aria-label="label"
      :aria-valuetext="valueText"
      @input="$emit('input', Number($event.target.value))"
      @pointerdown="dragging = true"
      @pointerup="dragging = false"
      @pointercancel="dragging = false"
      @keydown="dragging = true"
      @keyup="dragging = false"
      @blur="dragging = false"
    />
  </div>
</template>

<script>
// Comparador antes / después: `value` es cuánto se ve del "antes" (100 = todo).
export default {
  name: "CompareSlider",
  props: {
    before: { type: String, required: true },
    after: { type: String, required: true },
    beforeAlt: { type: String, default: "" },
    afterAlt: { type: String, default: "" },
    label: { type: String, default: "" },
    valueText: { type: String, default: "" },
    value: { type: Number, default: 50 },
  },
  // La caja toma la proporción de la captura: una de celular no queda perdida en un marco ancho
  data: () => ({ dragging: false, ratio: 16 / 9 }),
};
</script>

<style scoped>
.cs {
  position: relative;
  border-radius: 18px;
  overflow: hidden;
  background: var(--case-soft);
  border: 1px solid var(--case-line);
}
.cs.tall {
  max-width: 340px;
  margin: 0 auto;
}
.cs img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  user-select: none;
}
.cs-before {
  background: var(--case-soft);
  clip-path: inset(0 calc(100% - var(--x)) 0 0);
  transition: clip-path 420ms var(--ease-in-out);
}
.cs-line {
  position: absolute;
  inset: 0;
  transform: translateX(var(--x));
  transition: transform 420ms var(--ease-in-out);
  pointer-events: none;
}
.cs-line::before {
  content: "";
  position: absolute;
  left: -2px;
  top: 0;
  bottom: 0;
  width: 4px;
  background: var(--case-accent);
}
/* La perilla es una parada de la línea */
.cs-knob {
  position: absolute;
  left: -22px;
  top: calc(50% - 22px);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: var(--case-bg);
  border: 5px solid var(--case-accent);
  transition: transform 160ms var(--ease-out);
}
.cs-knob .v-icon {
  color: var(--case-ink) !important;
}
/* Al arrastrar sigue al dedo sin retraso */
.cs.dragging .cs-before,
.cs.dragging .cs-line {
  transition: none;
}
.cs.dragging .cs-knob {
  transform: scale(0.92);
}
.cs input {
  position: absolute;
  inset: 0 -22px;
  width: calc(100% + 44px);
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: ew-resize;
  touch-action: pan-y;
}
.cs input::-webkit-slider-thumb {
  width: 44px;
  height: 100vh;
}
.cs:focus-within {
  outline: 3px solid var(--case-accent);
  outline-offset: 3px;
}
@media (prefers-reduced-motion: reduce) {
  .cs-before,
  .cs-line,
  .cs-knob {
    transition: none;
  }
}
</style>
