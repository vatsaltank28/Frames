import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { nav, contact, meta } from '../data.js';
import { FRAMES, Quad } from './ui.jsx';
import { ScrollTrigger, canMove, scrollTo, startLenis, useReveals, useTilt } from '../motion.js';

export function Header() {
  const { pathname } = useLocation(); const [hide, setHide] = useState(false); const [solid, setSolid] = useState(false); const menu = useRef(null);
  useEffect(() => { menu.current?.close(); }, [pathname]);
  useEffect(() => {
    let last = scrollY;
    const f = () => { const y = scrollY; setSolid(y > 80); if (Math.abs(y - last) > 6) { setHide(y > last && y > 500); last = y; } };
    f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f);
  }, []);
  const links = nav.map(([to, t]) => <NavLink key={to} to={to}>{t}</NavLink>);
  return <header className={`top ${hide ? 'hide' : ''} ${solid ? 'solid' : ''}`}>
    <a className="skip" href="#main">Skip to content</a>
    <Link to="/" className="brand" aria-label="Frames Production Company, home"><img src="/media/logo-light.webp" width="900" height="301" alt="" /></Link>
    <nav aria-label="Main">{links}</nav>
    <button type="button" className="burger" onClick={() => menu.current.showModal()} aria-haspopup="dialog">Menu</button>
    <dialog ref={menu} className="menu" aria-label="Menu" data-lenis-prevent>
      <button type="button" className="burger" onClick={() => menu.current.close()}>Close</button>
      <nav aria-label="Mobile">{links}</nav>
      <p><a href={contact.general[1]}>{contact.general[0]}</a><a href={`mailto:${contact.business}`}>{contact.business}</a></p>
    </dialog>
  </header>;
}
export function Footer() {
  return <footer className="foot">
    <div className="foot-cols">
      <div><p className="foot-lead">Frames Production Company</p><p>A television and OTT content creation company, making shows in Mumbai since 2011. Empanelled with NFDC and IPRD Bihar.</p></div>
      <nav aria-label="Footer"><Link to="/">Home</Link>{nav.map(([to, t]) => <Link key={to} to={to}>{t}</Link>)}</nav>
      <div className="stack">{contact.social.map(([t, h]) => <a key={t} href={h} target="_blank" rel="noopener noreferrer">{t}</a>)}</div>
      <address>{contact.address.map(l => <span key={l}>{l}</span>)}<a href={contact.general[1]}>{contact.general[0]}</a><a href={`mailto:${contact.business}`}>{contact.business}</a></address>
    </div>
    <svg className="foot-name" viewBox="0 0 1000 150" role="img" aria-label="Frames"><text x="500" y="146" textAnchor="middle" textLength="996" lengthAdjust="spacingAndGlyphs">FRAMES</text></svg>
    <p className="legal">© {new Date().getFullYear()} Frames Production Company. All rights reserved.</p>
  </footer>;
}
// First visit only: the logo's three frames draw themselves, then fly past the camera.
function Intro() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    try { if (!canMove() || sessionStorage.seen) return; sessionStorage.seen = 1; } catch { return; }
    setOn(true); const t = setTimeout(() => setOn(false), 950); return () => clearTimeout(t);
  }, []);
  if (!on) return null;
  return <button type="button" className="intro" onClick={() => setOn(false)}><svg viewBox="-420 -320 840 640" aria-hidden="true">{FRAMES.map((f, i) => <g key={i} style={{ '--i': i }}><Quad f={f} fill="none" stroke={f[5]} strokeWidth="26" pathLength="1" /></g>)}</svg><span>Skip intro</span></button>;
}
export function Behaviour() {
  const { pathname, hash } = useLocation(); const first = useRef(true); const [wipe, setWipe] = useState(0);
  useEffect(() => { window.__up = 1; return startLenis(); }, []);
  useEffect(() => {
    document.title = (meta[pathname.replace(/\/+$/, '') || '/'] || ['Page not found | Frames Production Company'])[0];
    if (!first.current) { scrollTo(0, true); if (canMove()) setWipe(n => n + 1); document.getElementById('main')?.focus({ preventScroll: true }); }
    first.current = false;
    const t = setTimeout(() => { ScrollTrigger.refresh(); if (hash) { const n = document.getElementById(hash.slice(1)); if (n) scrollTo(n.getBoundingClientRect().top + scrollY - 70, true); } }, 120);
    return () => clearTimeout(t);
  }, [pathname, hash]);
  useReveals(pathname); useTilt();
  return <><Intro />{wipe > 0 && <div className="wipe" key={wipe} aria-hidden="true" />}</>;
}
