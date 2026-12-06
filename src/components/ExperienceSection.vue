<template>
  <div class="mt-5">
    <h1 class="text-1-subtitle mb-10" data-aos="fade-up">{{ $t("experience") }}</h1>

    <v-timeline data-aos="fade-up">
      <v-timeline-item v-for="(year, i) in years" :key="i" :color="year.color" small>
        <template v-slot:opposite>
          <span :class="`headline font-weight-bold ${year.color}--text`"> {{ year.year }} - {{ year.endYear }}</span>
        </template>
        <div class="py-4">
          <h2 :class="`headline font-weight-light mb-4 ${year.color}--text`">
            {{ year.title }}
          </h2>
          <ul class="exp-list">
            <li v-for="(item, j) in year.items" :key="j">{{ item }}</li>
          </ul>
        </div>
      </v-timeline-item>
    </v-timeline>
  </div>
</template>

<script>
import "../style/GeneralStyle.css";
export default {
  data: () => ({}),
  computed: {
    years() {
      // Mismo contenido y orden que el CV
      const list = (key) => this.$i18n.messages[this.$i18n.locale][key] || this.$i18n.messages.en[key];
      return [
        {
          color: "green",
          year: "2023",
          endYear: this.$t("present"),
          title: this.$t("expWorkTitle"),
          items: list("expWorkItems"),
        },
        {
          color: "cyan",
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
.exp-list {
  text-align: left;
  padding-left: 22px !important;
  padding-right: 8px;
}
.exp-list li {
  margin-bottom: 6px;
  line-height: 1.55;
}
</style>
