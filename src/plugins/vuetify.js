import Vue from "vue";
import Vuetify from "vuetify/lib/framework";

Vue.use(Vuetify);

const isDarkMode = localStorage.getItem("isDarkMode") === "true";

export default new Vuetify({
  theme: {
    dark: isDarkMode, // Inicialmente en el estado guardado en localStorage
    themes: {
      light: {
        primary: "#C8195F",
        customBlue: "#E3F2FD",
      },
      dark: {
        primary: "#FF4D8D",
        card: "#1A2431",
        customBlue: "#11111E",
      },
    },
  },
});
