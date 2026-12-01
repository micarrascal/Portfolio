import Lenis from 'lenis';

let lenis: Lenis | null = null;

/** Starts buttery inertial scrolling. Returns a cleanup function. */
export function startSmoothScroll() {
  if (typeof window === 'undefined') return () => {};
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  lenis = new Lenis({ autoRaf: true, lerp: 0.1, wheelMultiplier: 1 });
  return () => {
    lenis?.destroy();
    lenis = null;
  };
}

/** Scrolls to an element id, through Lenis when it's running. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -20, duration: 1.4 });
  else el.scrollIntoView({ behavior: 'smooth' });
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { duration: 1.6 });
  else window.scrollTo({ top: 0, behavior: 'smooth' });
}
