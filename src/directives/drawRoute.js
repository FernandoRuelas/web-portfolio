// v-draw-route: la línea se dibuja una sola vez cuando entra en pantalla.
// Sin IntersectionObserver o con movimiento reducido, la línea queda dibujada desde el inicio.
const reduce = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default {
  inserted(el) {
    if (reduce() || !("IntersectionObserver" in window)) return;
    const box = el.getBoundingClientRect();
    // Si ya está a la vista al cargar, no se esconde para luego mostrarla
    if (box.top < window.innerHeight * 0.85) return;
    el.classList.add("route-pending");
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        el.classList.remove("route-pending");
        io.disconnect();
      },
      { rootMargin: "0px 0px -20% 0px" }
    );
    io.observe(el);
    el._drawRouteIO = io;
  },
  unbind(el) {
    if (el._drawRouteIO) el._drawRouteIO.disconnect();
  },
};
