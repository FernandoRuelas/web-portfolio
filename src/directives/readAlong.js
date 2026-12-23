// v-read-along: las palabras (hijos directos) se iluminan conforme el texto sube por la pantalla.
// Con movimiento reducido todo el texto queda encendido.
import { onScrollFrame, reduceMotion } from "@/utils/motion";

function paint(el) {
  const box = el.getBoundingClientRect();
  const vh = window.innerHeight;
  // Empieza cuando el texto entra al 80% de la pantalla y termina cuando su final llega al 60%
  const p = (vh * 0.8 - box.top) / (box.height + vh * 0.2);
  const lit = Math.round(Math.max(0, Math.min(1, p)) * el.children.length);
  for (let i = 0; i < el.children.length; i++) el.children[i].classList.toggle("dim", i >= lit);
}

export default {
  inserted(el) {
    if (!reduceMotion()) el._readAlong = onScrollFrame(() => paint(el));
  },
  componentUpdated(el) {
    if (el._readAlong) paint(el);
  },
  unbind(el) {
    if (el._readAlong) el._readAlong();
  },
};
