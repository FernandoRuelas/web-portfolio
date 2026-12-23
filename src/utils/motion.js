// Movimiento compartido: movimiento reducido, transiciones de vista y scroll sin trabajo de más.
export const reduceMotion = () => !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const canViewTransition = () => typeof document.startViewTransition === "function" && !reduceMotion();

// Cambia el tema con un círculo que nace en el botón. `apply` cambia el tema y regresa una promesa.
export function themeReveal(el, apply) {
  if (!canViewTransition()) return apply();
  const b = el.getBoundingClientRect();
  const x = b.left + b.width / 2;
  const y = b.top + b.height / 2;
  const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const root = document.documentElement;
  root.classList.add("vt-theme");
  const vt = document.startViewTransition(apply);
  vt.ready
    .then(() =>
      root.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 480, easing: "cubic-bezier(0.77, 0, 0.175, 1)", pseudoElement: "::view-transition-new(root)" }
      )
    )
    .catch(() => {});
  vt.finished.finally(() => root.classList.remove("vt-theme"));
}

// Llama a `fn` una vez por cuadro mientras hay scroll o cambia el tamaño. Regresa cómo apagarlo.
export function onScrollFrame(fn) {
  let id = 0;
  const run = () => {
    if (!id)
      id = requestAnimationFrame(() => {
        id = 0;
        fn();
      });
  };
  window.addEventListener("scroll", run, { passive: true });
  window.addEventListener("resize", run);
  run();
  return () => {
    cancelAnimationFrame(id);
    window.removeEventListener("scroll", run);
    window.removeEventListener("resize", run);
  };
}
