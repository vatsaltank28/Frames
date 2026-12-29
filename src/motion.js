import { useEffect, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
const client = typeof window !== 'undefined';
if (client) { gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true }); }
export { gsap, ScrollTrigger };
export const useIso = client ? useLayoutEffect : useEffect;
export const canMove = () => client && document.documentElement.classList.contains('motion');
export const wide = () => matchMedia('(min-width: 900px)').matches;
let lenis;
export const scrollTo = (y, now) => (lenis ? lenis.scrollTo(y, { immediate: now, duration: 1.4, force: true }) : window.scrollTo(0, y));
export function startLenis() {
  if (!canMove() || !matchMedia('(pointer: fine)').matches) return () => {};
  lenis = new Lenis({ lerp: 0.11 });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = t => lenis?.raf(t * 1000);
  gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
  return () => { gsap.ticker.remove(tick); lenis?.destroy(); lenis = undefined; };
}
// Scoped GSAP: everything created inside is reverted on unmount.
export function useScene(ref, fn, deps = []) {
  useIso(() => {
    if (!canMove() || !ref.current) return;
    const ctx = gsap.context(self => fn(ref.current, self), ref);
    return () => ctx.revert();
  }, deps);
}
// Eased pointer position as --px and --py (-1..1) on an element, for layers that lean towards the pointer.
export function usePointer(ref) {
  useEffect(() => {
    const el = ref.current; if (!el || !canMove() || !matchMedia('(pointer: fine)').matches) return;
    const to = k => { const o = { v: 0 }, f = gsap.quickTo(o, 'v', { duration: .9, ease: 'power3', onUpdate: () => el.style.setProperty(k, o.v.toFixed(3)) }); return f; };
    const x = to('--px'), y = to('--py'), mv = e => { const r = el.getBoundingClientRect(); x((e.clientX - r.x) / r.width * 2 - 1); y((e.clientY - Math.max(0, r.y)) / Math.min(innerHeight, r.height) * 2 - 1); };
    el.addEventListener('pointermove', mv); return () => el.removeEventListener('pointermove', mv);
  }, []);
}
// Pictures tip a few degrees towards the pointer.
export function useTilt() {
  useEffect(() => {
    if (!canMove() || !matchMedia('(pointer: fine)').matches) return; let cur;
    const f = e => { const el = e.target.closest?.('.aw>div,.now .pic,.grid li,.wall figure>div,.founders article>div,.kala-p li,.serv-pic'); if (cur && cur !== el) cur.style.rotate = ''; cur = el; if (!el) return;
      const r = el.getBoundingClientRect(), x = (e.clientX - r.x) / r.width - .5, y = (e.clientY - r.y) / r.height - .5; el.style.rotate = `${-y || .001} ${x || .001} 0 ${(Math.hypot(x, y) * 11).toFixed(2)}deg`; };
    document.addEventListener('pointermove', f, { passive: true }); return () => document.removeEventListener('pointermove', f);
  }, []);
}
// One observer reveals every [data-r] element once.
export function useReveals(key) {
  useEffect(() => {
    if (!canMove()) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '100000px 200px 0px 200px', threshold: 0 });
    const scan = () => document.querySelectorAll('[data-r]:not(.in)').forEach(n => io.observe(n));
    scan(); const mo = new MutationObserver(scan); mo.observe(document.getElementById('root'), { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [key]);
}
