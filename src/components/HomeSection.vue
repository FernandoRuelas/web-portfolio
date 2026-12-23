<template>
  <section id="home" class="hero">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <h1 class="hero-title" :aria-label="$t('role')">
          <span v-for="(w, i) in $t('role').split(' ')" :key="i" class="hw" aria-hidden="true"><span :style="{ '--i': i }">{{ w }}</span></span>
        </h1>
        <p class="hero-tag">{{ $t("roleTagline") }}</p>

        <!-- Su proceso como una línea: cuatro estaciones que terminan en los casos -->
        <div class="route-hero" :aria-label="$t('processLabel')" role="group">
          <ol class="route-stops">
            <li v-for="(step, i) in steps" :key="step" :style="{ '--i': i }">
              <span class="r-dot" aria-hidden="true"></span>
              <span class="r-name">{{ step }}</span>
            </li>
          </ol>
          <a href="#ux" class="btn btn-line route-end" @click.prevent="$scrollTo('#ux')">
            {{ $t("seeCases") }}
            <v-icon small>mdi-arrow-down</v-icon>
          </a>
        </div>

        <div class="hero-actions">
          <a class="btn btn-ghost" :href="cvUrl" download="Fernando_Rodriguez_CV_UX_Designer_en.pdf">
            <v-icon small>mdi-download</v-icon>{{ $t("downloadCV") }}
          </a>
          <div class="hero-social">
            <a v-for="s in social" :key="s.icon" :href="s.href" target="_blank" rel="noopener" :aria-label="s.label" class="hdr-icon">
              <v-icon>{{ s.icon }}</v-icon>
            </a>
          </div>
        </div>
      </div>

      <figure class="roundel">
        <svg class="roundel-disc" viewBox="0 0 100 100" aria-hidden="true">
          <circle class="rd-fill" cx="50" cy="50" r="47.5" />
          <circle class="rd-ring" cx="50" cy="50" r="47.5" pathLength="1" />
        </svg>
        <!-- Dos copias del recorte: una dentro del círculo y otra que deja salir la cabeza por encima del anillo -->
        <img class="roundel-photo in" src="../assets/img/FernandoRuelas1.png" alt="" />
        <img class="roundel-photo out" src="../assets/img/FernandoRuelas1.png" alt="" />
        <!-- Nombre de la estación, como en los letreros: banda de color bajo el disco -->
        <figcaption class="roundel-name">Fernando R. Ruelas</figcaption>
      </figure>
    </div>
  </section>
</template>

<script>
export default {
  name: "HomeSection",
  computed: {
    cvUrl() {
      return `${process.env.BASE_URL}files/Fernando_Rodriguez_CV_UX_Designer_en.pdf`;
    },
    steps() {
      const m = this.$i18n.messages;
      return (m[this.$i18n.locale] || m.en).heroSteps;
    },
    social() {
      return [
        { icon: "mdi-linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/fernando-rodriguez-ruelas" },
        { icon: "mdi-github", label: "GitHub", href: "https://github.com/FernandoRuelas" },
        { icon: "mdi-instagram", label: "Instagram", href: "https://www.instagram.com/fernando_ruelas03?igsh=MWZjNml4OG1ydDF4Ng==" },
      ];
    },
  },
};
</script>

<style>
.hero {
  --line: var(--l-cases);
  text-align: left;
  padding: clamp(40px, 7vw, 96px) 0 0;
}
.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(32px, 5vw, 80px);
}
.hero-title {
  font-size: var(--t-display);
  font-weight: 800;
  line-height: 0.9;
  letter-spacing: -0.05em;
  margin: 0 0 26px -0.05em;
}
/* Cada palabra sube desde su renglón; el espacio extra evita cortar la "g" */
.hw {
  display: inline-block;
  overflow: hidden;
  padding: 0.08em 0.06em 0.2em 0.05em;
  margin: -0.08em 0.1em -0.2em 0;
  vertical-align: top;
}
.hw > span {
  display: inline-block;
  animation: word-up 760ms var(--ease-out) calc(var(--i) * 70ms) both;
}
.hero-tag {
  animation: soft-in 500ms ease 260ms both;
}
.hero-actions {
  animation: soft-in 400ms ease 700ms both;
}
@keyframes word-up {
  from {
    transform: translateY(110%);
  }
}
@keyframes soft-in {
  from {
    opacity: 0;
  }
}
.hero-tag {
  font-size: var(--t-lead);
  line-height: 1.45;
  color: var(--ink-2);
  max-width: 34ch;
  margin-bottom: 44px !important;
}

/* Línea del proceso */
.route-hero {
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 14px 0;
  margin-bottom: 36px;
}
.route-stops {
  position: relative;
  display: flex;
  list-style: none;
  padding: 0 !important;
  margin: 0;
}
.route-stops::before {
  content: "";
  position: absolute;
  left: 0;
  right: -14px;
  /* El riel sale de la última parada y llega hasta el botón */
  top: 21px;
  height: var(--route);
  border-radius: var(--route);
  background: var(--line);
  transform-origin: left center;
  /* Acelera y frena como un tren: 800ms con ease-in-out */
  animation: route-draw 800ms var(--ease-in-out) 150ms both;
}
.route-stops li {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  width: clamp(76px, 7vw, 100px);
}
.r-dot {
  width: 26px;
  height: 26px;
  margin-top: 11px;
  border-radius: 50%;
  background: var(--ground);
  border: 5px solid var(--line);
  animation: dot-in 240ms var(--ease-out) both;
}
/* Cada parada aparece justo cuando la línea la alcanza (tiempos calculados sobre la curva) */
.route-stops li:nth-child(1) .r-dot {
  animation-delay: 420ms;
}
.route-stops li:nth-child(2) .r-dot {
  animation-delay: 510ms;
}
.route-stops li:nth-child(3) .r-dot {
  animation-delay: 550ms;
}
.route-stops li:nth-child(4) .r-dot {
  animation-delay: 635ms;
}
.r-name {
  font-size: var(--t-small);
  font-weight: 700;
  color: var(--ink);
}
.route-end {
  min-height: 52px;
  margin-left: 14px;
  position: relative;
  /* Llega al final, cuando el riel ya alcanzó el botón */
  animation: end-in 300ms var(--ease-out) 800ms both;
}
@keyframes end-in {
  from {
    opacity: 0;
    transform: translateX(-10px);
  }
}
@keyframes route-draw {
  from {
    transform: scaleX(0);
  }
}
@keyframes dot-in {
  from {
    transform: scale(0.7);
    opacity: 0;
  }
}

.hero-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px 20px;
}
.hero-social {
  display: flex;
  gap: 2px;
}

/* Retrato dentro de un letrero de estación */
.roundel {
  position: relative;
  margin: 0;
  aspect-ratio: 1;
  max-width: 480px;
  width: 100%;
  justify-self: end;
}
.roundel-disc {
  position: absolute;
  left: 5%;
  top: 10%;
  width: 90%;
  height: 90%;
  overflow: visible;
}
.rd-fill {
  fill: var(--panel);
}
.rd-ring {
  fill: none;
  stroke: var(--line);
  stroke-width: 5;
  stroke-dasharray: 1;
  transform: rotate(90deg);
  transform-origin: center;
  animation: ring-draw 900ms var(--ease-in-out) 120ms both;
}
.roundel-photo {
  animation: photo-in 620ms var(--ease-out) 420ms both;
}
@keyframes ring-draw {
  from {
    stroke-dashoffset: 1;
  }
}
@keyframes photo-in {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
}
@keyframes plate-in {
  from {
    opacity: 0;
    transform: translate(-50%, 8px);
  }
}
.roundel-photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center bottom;
}
.roundel-photo.in {
  clip-path: circle(41% at 50% 55%);
}
.roundel-photo.out {
  clip-path: inset(0 0 52% 0);
}

.roundel-name {
  position: absolute;
  left: 50%;
  bottom: -18px;
  transform: translateX(-50%);
  white-space: nowrap;
  animation: plate-in 320ms var(--ease-out) 860ms both;
  padding: 8px 18px;
  border-radius: 10px;
  background: var(--line);
  color: var(--on-line);
  font-weight: 800;
  font-size: var(--t-name);
}
@media (max-width: 959px) {
  .hero-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .roundel {
    order: -1;
    max-width: 280px;
    justify-self: start;
    margin-bottom: 40px;
  }
}
@media (max-width: 599px) {
  .route-stops li {
    width: 76px;
  }
  .route-stops::before {
    right: 38px;
  }
  .route-end {
    margin-left: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .route-stops::before,
  .r-dot,
  .hw > span,
  .rd-ring,
  .roundel-photo,
  .roundel-name {
    animation: none;
  }
  .route-end {
    animation: fade-only 300ms ease both;
  }
  @keyframes fade-only {
    from {
      opacity: 0;
    }
  }
}
</style>
