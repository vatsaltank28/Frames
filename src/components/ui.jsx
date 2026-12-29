import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import sizes from '../media.json';
import { canMove } from '../motion.js';

export function Img({ src, alt, w = '100vw', eager, ...p }) {
  const [W, H, sm] = sizes[src] || [1600, 900, 0];
  const small = Math.min(src.startsWith('culture') ? 900 : src.startsWith('team') ? 600 : 800, W);
  return <img src={`/media/${src}.webp`} srcSet={sm && small < W ? `/media/${src}-sm.webp ${small}w, /media/${src}.webp ${W}w` : undefined}
    sizes={sm ? w : undefined} width={W} height={H} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" {...p} />;
}
// Splits a headline into masked words. Screen readers get the plain sentence.
export function Words({ as: T = 'h2', children, ...p }) {
  return <T data-r="words" {...p}>{children.split(' ').map((w, i) => [i ? ' ' : '', <span className="w" key={i}><span style={{ '--i': i }}>{w}</span></span>])}</T>;
}
export function Btn({ to, href, children, tone = '', ...p }) {
  const ref = useRef(null);
  const move = e => {
    if (e.pointerType !== 'mouse' || !canMove()) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.translate = `${(e.clientX - r.x - r.width / 2) * .18}px ${(e.clientY - r.y - r.height / 2) * .28}px`;
  };
  const props = { ref, className: `btn ${tone}`, onPointerMove: move, onPointerLeave: () => { ref.current.style.translate = ''; }, ...p };
  if (to) return <Link to={to} {...props}>{children}</Link>;
  if (href) return <a href={href} {...props}>{children}</a>;
  return <button type="button" {...props}>{children}</button>;
}
// Muted loop that only downloads and plays while it is on screen.
export function Loop({ src, poster, on = true, className = '', ...p }) {
  const ref = useRef(null); const [near, setNear] = useState(false);
  useEffect(() => {
    if (!canMove()) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: '10%' });
    io.observe(ref.current); return () => io.disconnect();
  }, []);
  const play = near && on;
  useEffect(() => {
    const v = ref.current; if (!v) return;
    if (play) { if (!v.src) v.src = src; v.play().catch(() => {}); } else v.pause();
  }, [play, src]);
  return <video ref={ref} className={className} poster={poster} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} {...p} />;
}
// Studio spotlights that swing slowly and lean towards the pointer.
export function Lights() {
  const ref = useRef(null);
  useEffect(() => { const el = ref.current, p = el.parentElement; if (!canMove()) return; const f = e => { const r = p.getBoundingClientRect(); el.style.setProperty('--lx', ((e.clientX - r.x) / r.width * 2 - 1).toFixed(2)); }; p.addEventListener('pointermove', f, { passive: true }); return () => p.removeEventListener('pointermove', f); }, []);
  return <div className="lights" ref={ref} aria-hidden="true">{['#e3392e', '#ff6b1a', '#2f96d6', '#5cb03c'].map((c, i) => <i key={c} style={{ '--c': c, '--i': i }}><b /></i>)}</div>;
}
// A row that never stops: drag or swipe it, hover to hold it, or use the button.
export function Marquee({ children, label, speed = 60 }) {
  const box = useRef(null), row = useRef(null), held = useRef(false); const [off, setOff] = useState(false); const stop = useRef(false); stop.current = off;
  useEffect(() => {
    if (!canMove()) return; const b = box.current, t = row.current; let x = 0, v = 0, raf = 0, last = 0, on = false, drag = null, pace = 1;
    const tick = now => { raf = on ? requestAnimationFrame(tick) : 0; const dt = Math.min(.05, (now - last) / 1000); last = now; const W = t.firstElementChild.offsetWidth; if (!W) return;
      if (!drag) { pace += ((held.current || stop.current ? 0 : 1) - pace) * Math.min(1, dt * 5); x -= speed * pace * dt; x += v * dt; v *= Math.exp(-dt * 3); } x = ((x % W) - W) % W; t.style.transform = `translate3d(${x}px,0,0)`; };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }); io.observe(b);
    const dn = e => { if (e.button) return; drag = { p: e.clientX, t: e.timeStamp }; v = 0; b.setPointerCapture(e.pointerId); }, mv = e => { if (!drag) return; const d = e.clientX - drag.p, dt = Math.max(8, e.timeStamp - drag.t); x += d; v = v * .6 + d / dt * 400; drag = { p: e.clientX, t: e.timeStamp }; }, up = () => { drag = null; };
    const en = e => { if (e.pointerType === 'mouse') held.current = true; }, lv = () => { held.current = false; };
    const L = { pointerdown: dn, pointermove: mv, pointerup: up, pointercancel: up, pointerenter: en, pointerleave: lv }; for (const k in L) b.addEventListener(k, L[k]);
    return () => { on = false; cancelAnimationFrame(raf); io.disconnect(); for (const k in L) b.removeEventListener(k, L[k]); };
  }, [speed]);
  return <div className="run"><div className="run-b" ref={box}><div className="run-t" ref={row}>{[0, 1, 2].map(k => <ul key={k} aria-label={k ? undefined : label} aria-hidden={k ? true : undefined}>{children(k)}</ul>)}</div></div>
    <button type="button" className="btn ghost run-x" onClick={() => setOff(o => !o)}>{off ? 'Keep it moving' : 'Hold the row'}</button></div>;
}
export function Modal({ open, onClose, label, children }) {
  const ref = useRef(null);
  useEffect(() => { const d = ref.current; if (open && !d.open) d.showModal(); if (!open && d.open) d.close(); }, [open]);
  return <dialog ref={ref} className="modal" aria-label={label} onClose={onClose} onClick={e => e.target === ref.current && onClose()} data-lenis-prevent>
    {open && children}<button type="button" className="btn modal-x" onClick={onClose}>Close</button></dialog>;
}
export const FRAMES = [[-140, 30, 8, 250, 170, '#e3392e'], [105, -85, -16, 210, 160, '#2f96d6'], [45, 105, -42, 190, 170, '#5cb03c']];
export const Quad = ({ f: [x, y, r, w, h, c], ...p }) => <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="16" transform={`translate(${x} ${y}) rotate(${r})`} data-c={c} {...p} />;
export function Cta() {
  return <section className="cta" aria-labelledby="cta-h">
    <Words id="cta-h">Let’s create something extraordinary</Words>
    <div className="cta-row"><p data-r>Bring us a format, a script, a brand or a date you need a floor. We’ll take it from the first idea to the final master.</p><Btn to="/contact" tone="dark">Start a project</Btn></div>
  </section>;
}
