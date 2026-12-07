<template>
  <div class="exp">
    <h3 class="sub-title">{{ $t("experience") }}</h3>

    <!-- Trayectoria como línea vertical: cada etapa es una estación -->
    <ol v-draw-route class="exp-line">
      <li v-for="(year, i) in years" :key="i" class="exp-stop" :style="{ '--k': i }">
        <span class="exp-dot" aria-hidden="true"></span>
        <p class="exp-when">{{ year.year }} – {{ year.endYear }}</p>
        <h4 class="exp-title">{{ year.title }}</h4>
        <ul class="exp-list">
          <li v-for="(item, j) in year.items" :key="j">{{ item }}</li>
        </ul>
      </li>
    </ol>
  </div>
</template>

<script>
export default {
  name: "ExperienceSection",
  computed: {
    years() {
      // Mismo contenido y orden que el CV
      const list = (key) => this.$i18n.messages[this.$i18n.locale][key] || this.$i18n.messages.en[key];
      return [
        {
          year: "2023",
          endYear: this.$t("present"),
          title: this.$t("expWorkTitle"),
          items: list("expWorkItems"),
        },
        {
          year: "2019",
          endYear: "2023",
          title: this.$t("expEduTitle"),
          items: list("expEduItems"),
        },
      ];
    },
  },
};
</script>

<style scoped>
.exp-line {
  position: relative;
  list-style: none;
  padding: 0 !important;
  margin: 0;
}
.exp-line::before {
  transform-origin: center top;
  transition: transform 800ms var(--ease-in-out);
  content: "";
  position: absolute;
  left: 10px;
  top: 12px;
  bottom: 0;
  width: var(--route);
  border-radius: var(--route);
  background: var(--line);
}
.exp-stop {
  position: relative;
  padding: 0 0 56px 64px;
}
.exp-stop:last-child {
  padding-bottom: 0;
}
.exp-dot {
  position: absolute;
  left: 0;
  top: 0;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--ground);
  border: 5px solid var(--line);
  transition: opacity 200ms ease, transform 240ms var(--ease-out);
  transition-delay: calc(80ms + var(--k) * 420ms);
}
.exp-line.route-pending::before {
  transform: scaleY(0);
}
.exp-line.route-pending .exp-dot {
  opacity: 0;
  transform: scale(0.7);
  transition-delay: 0ms;
}
.exp-when {
  font-weight: 800;
  font-size: var(--t-small);
  color: var(--ink-2);
  margin-bottom: 6px !important;
  font-variant-numeric: tabular-nums;
}
.exp-title {
  font-size: var(--t-item);
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.2;
  margin-bottom: 16px;
}
.exp-list {
  padding-left: 20px !important;
  max-width: 72ch;
}
.exp-list li {
  font-size: var(--t-body);
  line-height: 1.6;
  color: var(--ink-2);
  margin-bottom: 8px;
}
.exp-list li::marker {
  color: var(--line);
}
</style>
