<template>
  <nav class="dnav" :aria-label="label">
    <svg viewBox="0 0 600 112" class="dnav-svg">
      <g
        v-for="(s, i) in shapes"
        :key="i"
        class="dnav-half"
        :class="{ on: active === i, done: active > i }"
        role="link"
        tabindex="0"
        :aria-current="active === i ? 'step' : null"
        @click="$emit('select', i)"
        @keydown.enter.space.prevent="$emit('select', i)"
      >
        <polygon :points="s.points" />
        <text :x="s.x" y="54" text-anchor="middle" class="dnav-num">{{ i + 1 }}</text>
        <text :x="s.x" y="106" text-anchor="middle" class="dnav-name">{{ phases[i] }}</text>
      </g>
    </svg>
  </nav>
</template>

<script>
export default {
  name: "DiamondNav",
  props: {
    phases: { type: Array, required: true },
    active: { type: Number, default: -1 },
    label: { type: String, default: "" },
  },
  data: () => ({
    shapes: [
      { points: "8,46 148,4 148,88", x: 104 },
      { points: "148,4 288,46 148,88", x: 192 },
      { points: "312,46 452,4 452,88", x: 408 },
      { points: "452,4 592,46 452,88", x: 496 },
    ],
  }),
};
</script>

<style scoped>
.dnav-svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}
.dnav-half {
  cursor: pointer;
  outline: none;
}
.dnav-half polygon {
  fill: var(--case-soft);
  stroke: var(--case-blue);
  stroke-width: 1.5;
  transition: fill 0.35s ease;
}
.dnav-half.done polygon {
  fill: var(--case-blue-tint);
}
.dnav-half.on polygon {
  fill: var(--case-blue);
}
.dnav-half:hover polygon {
  fill: var(--case-blue-tint);
}
.dnav-half.on:hover polygon {
  fill: var(--case-blue);
}
.dnav-half:focus-visible polygon {
  stroke-width: 3.5;
}
.dnav-num {
  font-family: "Barlow Condensed", sans-serif;
  font-size: 22px;
  font-weight: 700;
  fill: var(--case-blue);
}
.dnav-half.on .dnav-num {
  fill: #fff;
}
.dnav-name {
  font-family: "Barlow Condensed", sans-serif;
  font-size: 17px;
  font-weight: 600;
  fill: var(--case-muted);
}
.dnav-half.on .dnav-name {
  fill: var(--case-ink);
}
@media (prefers-reduced-motion: reduce) {
  .dnav-half polygon {
    transition: none;
  }
}
</style>
