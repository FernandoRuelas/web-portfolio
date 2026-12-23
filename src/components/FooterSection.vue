<template>
  <section id="contactMe" class="station" :style="{ '--line': 'var(--l-contact)' }">
    <div class="wrap">
      <div v-draw-route class="sign">
        <span class="sign-disc" aria-hidden="true"><v-icon>mdi-email-outline</v-icon></span>
        <h2 class="sign-title">{{ $t("formTitle") }}</h2>
      </div>
      <p class="sign-sub">{{ $t("formSubtitle") }}</p>

      <div class="contact">
        <formulario-section></formulario-section>

        <aside class="direct">
          <p class="direct-title">{{ $t("directContact") }}</p>
          <ul>
            <li class="direct-mail">
              <button type="button" class="direct-link" @click="sendEmail">
                <v-icon>mdi-email-outline</v-icon>fernandor.ruelas@gmail.com
              </button>
              <button type="button" class="hdr-icon" :aria-label="copied ? $t('copied') : $t('copyEmail')" :title="copied ? $t('copied') : $t('copyEmail')" @click="copyEmail">
                <transition name="copy" mode="out-in">
                  <v-icon :key="String(copied)" small>{{ copied ? "mdi-check" : "mdi-content-copy" }}</v-icon>
                </transition>
              </button>
              <span class="sr-only" aria-live="polite">{{ copied ? $t("copied") : "" }}</span>
            </li>
            <li>
              <a class="direct-link" href="https://www.linkedin.com/in/fernando-rodriguez-ruelas" target="_blank" rel="noopener">
                <v-icon>mdi-linkedin</v-icon>LinkedIn
              </a>
            </li>
            <li>
              <a class="direct-link" href="tel:+526221562893"><v-icon>mdi-phone-outline</v-icon>622 156 2893</a>
            </li>
          </ul>
        </aside>
      </div>
    </div>

    <!-- Fin de la línea -->
    <footer class="foot">
      <div class="wrap foot-in">
        <span class="foot-end" aria-hidden="true"></span>
        <p>{{ $t("rights") }}, {{ new Date().getFullYear() }}</p>
        <div class="foot-social">
          <a href="https://github.com/FernandoRuelas" target="_blank" rel="noopener" aria-label="GitHub" class="hdr-icon"><v-icon>mdi-github</v-icon></a>
          <a href="https://www.instagram.com/fernando_ruelas03?igsh=MWZjNml4OG1ydDF4Ng==" target="_blank" rel="noopener" aria-label="Instagram" class="hdr-icon"><v-icon>mdi-instagram</v-icon></a>
        </div>
      </div>
    </footer>
  </section>
</template>

<script>
  import FormularioSection from "./FormularioSection.vue"
  export default {
    name: "ContactUs",
    props: {},
    components: {
        FormularioSection,
    },
  
    data: () => ({ copied: false }),
    beforeDestroy() {
      clearTimeout(this.copyTimer);
    },
    methods: {
      copyEmail() {
        navigator.clipboard.writeText("fernandor.ruelas@gmail.com").then(() => {
          this.copied = true;
          clearTimeout(this.copyTimer);
          this.copyTimer = setTimeout(() => (this.copied = false), 1800);
        }).catch(() => this.sendEmail());
      },

      call() {
        if (this.$vuetify.breakpoint.xs) {
          window.location.href = `tel:6221562893`;
        }
      },
  
      sendEmail() {
        const email = "fernandor.ruelas@gmail.com";
        const subject = encodeURIComponent("Trabajo");
        const body = encodeURIComponent("¡Hola! Me comunico desde tu portafolio web.");
  
        const deviceType = this.detectDevice();
        if (deviceType == "mobile") {
          window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
        } else {
          const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`;
  
          const link = document.createElement("a");
          link.href = gmailUrl;
          link.target = "_blank";
          link.click();
        }
      },
  
      detectDevice() {
        const userAgent = navigator.userAgent.toLowerCase();
        if (userAgent.includes("mobi") || userAgent.includes("android") || userAgent.includes("iphone")) {
          return "mobile";
        } else {
          return "desktop";
        }
      },
    },
  };
  </script>

<style>
.contact {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  gap: clamp(32px, 5vw, 80px);
  align-items: start;
}
.direct {
  padding: 28px;
  border-radius: 20px;
  background: var(--panel);
  border: 1px solid var(--rule);
}
.direct-title {
  font-weight: 800;
  font-size: var(--t-name);
  margin-bottom: 14px !important;
}
.direct ul {
  list-style: none;
  padding: 0 !important;
  margin: 0;
}
.direct-mail {
  display: flex;
  align-items: center;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
/* Copiar se vuelve palomita: el desenfoque une los dos íconos */
.copy-enter-active,
.copy-leave-active {
  transition: opacity 120ms ease, transform 140ms var(--ease-out), filter 120ms ease;
}
.copy-enter,
.copy-leave-to {
  opacity: 0;
  transform: scale(0.85);
  filter: blur(2px);
}
.direct-link:active {
  transform: scale(0.98);
}
.direct-link {
  transition: transform 160ms var(--ease-out);
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 48px;
  width: 100%;
  font-weight: 700;
  font-size: var(--t-body);
  font-variant-numeric: tabular-nums;
  color: var(--ink) !important;
  text-decoration: none;
  text-align: left;
  overflow-wrap: anywhere;
}
.direct-link .v-icon {
  color: var(--line) !important;
}
@media (hover: hover) and (pointer: fine) {
  .direct-link:hover {
    text-decoration: underline;
    text-underline-offset: 4px;
  }
}
.foot {
  margin-top: var(--section);
  border-top: 1px solid var(--rule);
}
.foot-in {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-top: 20px;
  padding-bottom: 20px;
}
.foot-in p {
  margin: 0 !important;
  font-size: var(--t-label);
  font-weight: 600;
  color: var(--ink-2);
}
.foot-end {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--l-contact);
}
.foot-social {
  display: flex;
  margin-left: auto;
}
@media (max-width: 959px) {
  .contact {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
