<template>
  <section id="aboutMe" class="station" :style="{ '--line': 'var(--l-exp)' }">
    <div class="wrap">
      <div v-draw-route class="sign">
        <span class="sign-disc" aria-hidden="true"><v-icon>mdi-account-outline</v-icon></span>
        <h2 class="sign-title">{{ $t("aboutMe") }}</h2>
      </div>

      <div class="about">
        <!-- El texto se enciende palabra por palabra al ritmo del scroll -->
        <p v-read-along class="about-text"><span v-for="(w, i) in $t('aboutMeDes').split(' ')" :key="i">{{ w }}{{ " " }}</span></p>
        <a class="btn btn-ghost about-cv" :href="cvUrl" download="Fernando_Rodriguez_CV_UX_Designer_en.pdf">
          <v-icon small>mdi-download</v-icon>{{ $t("downloadCV") }}
        </a>
      </div>

      <!-- Logros: cuatro paradas sobre la misma línea -->
      <h3 class="sub-title">{{ $t("achievementsWork") }}</h3>
      <ol v-draw-route class="achv">
        <li v-for="(item, index) in achievements" :key="index" :style="{ '--k': index }">
          <span class="achv-dot" aria-hidden="true"></span>
          <p class="achv-value">{{ item.value }}</p>
          <p class="achv-title">{{ item.title }}</p>
          <p class="achv-text">{{ item.text }}</p>
        </li>
      </ol>

      <h3 class="sub-title">{{ $t("skillsTitle") }}</h3>
      <dl class="skills">
        <div v-for="g in skillGroups" :key="g.name" class="skill-row">
          <dt>{{ g.name }}</dt>
          <dd>
            <ul>
              <li v-for="s in g.items" :key="s">{{ s }}</li>
            </ul>
          </dd>
        </div>
      </dl>

      <experience-section></experience-section>
    </div>
  </section>
</template>

<script>
import ExperienceSection from "./ExperienceSection.vue";

export default {
  name: "AboutMeSection",
  components: { ExperienceSection },
  computed: {
    cvUrl() {
      return `${process.env.BASE_URL}files/Fernando_Rodriguez_CV_UX_Designer_en.pdf`;
    },
    achievements() {
      return [1, 2, 3, 4].map((i) => ({
        value: this.$t(`achievementsWork${i}Value`),
        title: this.$t(`achievementsWork${i}Title`),
        text: this.$t(`achievementsWork${i}Des`),
      }));
    },
    skillGroups() {
      const m = this.$i18n.messages;
      return (m[this.$i18n.locale] || m.en).skillGroups;
    },
  },
};
</script>

<style>
.about {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 40px 48px;
  margin: clamp(28px, 4vw, 56px) 0 0;
}
.about-text {
  font-size: var(--t-statement);
  font-weight: 700;
  line-height: 1.22;
  letter-spacing: -0.025em;
  margin: 0 !important;
}
.about-text span {
  transition: opacity 240ms ease;
}
.about-text .dim {
  opacity: 0.2;
}
.sub-title {
  font-size: var(--t-subhead);
  font-weight: 800;
  letter-spacing: -0.02em;
  margin: clamp(72px, 8vw, 104px) 0 28px;
}

/* Logros sobre una línea */
.achv {
  position: relative;
  list-style: none;
  padding: 0 !important;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 32px;
}
/* Se dibuja una vez al entrar en pantalla (ver v-draw-route) */
.achv::before {
  transform-origin: left center;
  transition: transform 700ms var(--ease-in-out);
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 10px;
  height: var(--route);
  border-radius: var(--route);
  background: var(--line);
}
.achv li {
  position: relative;
}
.achv-dot {
  transition: opacity 200ms ease, transform 240ms var(--ease-out);
  transition-delay: calc(120ms + var(--k) * 160ms);
}
.achv.route-pending::before {
  transform: scaleX(0);
}
.achv.route-pending .achv-dot {
  opacity: 0;
  transform: scale(0.7);
  transition-delay: 0ms;
}
.achv-dot {
  display: block;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--ground);
  border: 5px solid var(--line);
  margin-bottom: 22px;
}
.achv-value {
  font-size: var(--t-figure);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.03em;
  margin-bottom: 10px !important;
  min-height: 2.1em;
  display: flex;
  align-items: flex-end;
}
.achv-title {
  font-weight: 800;
  font-size: var(--t-name);
  margin-bottom: 6px !important;
}
.achv-text {
  font-size: var(--t-small);
  line-height: 1.55;
  color: var(--ink-2);
  margin: 0 !important;
}

/* Habilidades según el CV */
.skills {
  margin: 0;
  border-top: 1px solid var(--rule);
}
.skill-row {
  display: grid;
  grid-template-columns: minmax(160px, 0.3fr) 1fr;
  gap: 8px 32px;
  padding: 20px 0;
  border-bottom: 1px solid var(--rule);
}
.skill-row dt {
  font-weight: 800;
}
.skill-row dd {
  margin: 0;
}
.skill-row ul {
  list-style: none;
  padding: 0 !important;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.skill-row li {
  font-size: var(--t-small);
  font-weight: 600;
  padding: 5px 12px;
  border-radius: 999px;
  background: var(--panel);
  border: 1px solid var(--rule);
}

@media (max-width: 959px) {
  .achv {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .achv::before {
    display: none;
  }
}
@media (max-width: 599px) {
  .about {
    margin-left: 0;
  }
  .achv {
    grid-template-columns: minmax(0, 1fr);
  }
  /* En móvil la línea corre vertical, como en Experiencia */
  .achv::before {
    display: block;
    left: 10px;
    right: auto;
    top: 12px;
    bottom: 12px;
    width: var(--route);
    height: auto;
    transform-origin: center top;
  }
  .achv.route-pending::before {
    transform: scaleY(0);
  }
  .achv li {
    padding-left: 52px;
  }
  .achv-dot {
    position: absolute;
    left: 0;
    top: 4px;
    margin: 0;
  }
  .achv-value {
    min-height: 0;
  }
  .skill-row {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
