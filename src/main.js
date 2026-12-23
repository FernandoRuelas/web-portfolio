import Vue from 'vue'
import App from './App.vue'
import vuetify from './plugins/vuetify'
import router from './router'
var VueScrollTo = require('vue-scrollto');
import i18n from './i18n';
import "./style/tokens.css";
import VueMarqueeSlider from 'vue-marquee-slider';
import drawRoute from './directives/drawRoute';
import readAlong from './directives/readAlong';

Vue.directive('draw-route', drawRoute);
Vue.directive('read-along', readAlong);
const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;


Vue.use(VueMarqueeSlider)

// You can also pass in the default options
Vue.use(VueScrollTo, {
     container: "body",
     // Desplazamiento entre estaciones: acelera y frena como un tren; sin animación con movimiento reducido
     duration: reduceMotion ? 0 : 600,
     easing: [0.77, 0, 0.175, 1],
     offset: -60,
     force: true,
     cancelable: true,
     onStart: false,
     onDone: false,
     onCancel: false,
     x: true,
     y: true
})

Vue.config.productionTip = false

new Vue({
  vuetify,
  i18n,
  router,
  render: h => h(App)
}).$mount('#app')
