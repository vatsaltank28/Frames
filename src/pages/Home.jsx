import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { Img, Words, Btn, Loop, Modal, FRAMES, Lights, Marquee, Cta } from '../components/ui.jsx';
import Flight from '../components/Flight.jsx';
import { stats, featured, partners, services, awards, showreel } from '../data.js';
import { gsap, ScrollTrigger, useScene, usePointer, canMove, wide } from '../motion.js';

const D = '/media/drone-film/', TRIO = [['/shows', 'Shows', 'shows/ibd5'], ['/studios', 'Studios', 'lot/gate'], ['/culture', 'Culture', 'culture/8894']];
function Hero() {
  const ref = useRef(null), vid = useRef(null); const [reel, setReel] = useState(false); const [paused, setPaused] = useState(false);
  useEffect(() => {
    const v = vid.current; if (!canMove()) { setPaused(true); return; }
    let timer; const start = () => { timer = setTimeout(() => { if (v.dataset.off) return; v.src = D + (matchMedia('(orientation: portrait)').matches ? 'hero-m.mp4' : 'hero.mp4'); v.play().catch(() => setPaused(true)); }, 600); };
    document.readyState === 'complete' ? start() : addEventListener('load', start, { once: true });
    const io = new IntersectionObserver(([e]) => { if (!v.dataset.off && v.src) e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }); io.observe(v); return () => { io.disconnect(); clearTimeout(timer); removeEventListener('load', start); };
  }, []);
  const toggle = () => { const v = vid.current; if (!v.src) v.src = D + (matchMedia('(orientation: portrait)').matches ? 'hero-m.mp4' : 'hero.mp4'); if (v.paused) { delete v.dataset.off; v.play(); setPaused(false); } else { v.dataset.off = 1; v.pause(); setPaused(true); } };
  // The film stays on, dimmed, while the three frames of the logo settle in front of it. Each one is a way in.
  usePointer(ref);
  useScene(ref, el => {
    const q = gsap.utils.selector(el), trio = v => { const t = q('.trio')[0]; if (t.inert !== v) t.inert = v; }; trio(true);
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: s => trio(s.progress < .4) } })
      .to(q('.hero-copy'), { y: -120, autoAlpha: 0, duration: .24 }, 0).to(q('.tint'), { opacity: 1, duration: .4 }, .06);
    [[-1.5, .5, -50], [1.1, -1.2, 60], [.5, 1.6, -80]].forEach(([x, y, r], i) => tl.fromTo(q('.fr')[i], { x: () => x * innerWidth * .5, y: () => y * innerHeight * .5, rotation: r, scale: 1.5, opacity: 0 }, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: .42, ease: 'power2.out' }, .16 + i * .07));
    tl.fromTo(q('.hero-next > *'), { y: 50, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: .05, duration: .16 }, .5).to({}, { duration: .14 });
  });
  return <section className="hero" ref={ref}><div className="hero-stage">
    <picture><source media="(orientation: portrait)" srcSet={D + 'poster-m.webp'} /><img className="fill" src={D + 'poster.webp'} width="1600" height="900" alt="" fetchPriority="high" /></picture>
    <video ref={vid} className="fill" muted loop playsInline preload="none" aria-label="A flight over and through the Frames studio lot at Film City" />
    <div className="shade" />
    <div className="tint" />
    <div className="hero-copy">
      <Words as="h1">Every frame has a story</Words>
      <div className="hero-row"><p data-r>Creating extraordinary stories through imagination, production and cinematic excellence.</p>
        <div className="acts" data-r><button type="button" className="btn" onClick={() => setReel(true)}>Watch the showreel</button><button type="button" className="btn ghost" onClick={toggle}>{paused ? 'Play film' : 'Pause film'}</button></div></div>
    </div>
    <nav className="trio" aria-label="Look inside Frames">{TRIO.map(([to, t, img], i) => { const [x, y, r, w, h, c] = FRAMES[i]; return <div className="fr" key={to} style={{ '--c': c, '--r': `${r}deg`, '--k': [26, -34, 44][i], left: `${(x - w / 2 + 290) / 5.8}%`, top: `${(y - h / 2 + 215) / 4.7}%`, width: `${w / 5.8}%`, height: `${h / 4.7}%` }}><Link to={to}><Img src={img} alt="" loading="eager" fetchPriority="low" w="(min-width:900px) 24vw, 42vw" /><span>{t}</span></Link></div>; })}</nav>
    <div className="hero-next">
      <h2>Extraordinary for 15 years</h2>
      <p>For us, each frame matters. Every frame is a canvas for comedy, drama, soaps, reality shows, documentaries, game shows, feature films, digital reels and branded content, and we keep experimenting with genres, languages and formats.</p>
      <p><Link className="more" to="/about">Meet Frames</Link></p>
    </div>
  </div>
    <Modal open={reel} onClose={() => setReel(false)} label="Frames showreel"><video src={showreel} controls autoPlay playsInline /></Modal>
  </section>;
}

function Stats() {
  const ref = useRef(null);
  useScene(ref, el => { el.querySelectorAll('[data-n]').forEach(n => { const o = { v: 0 }, to = +n.dataset.n; ScrollTrigger.create({ trigger: n, start: 'top 88%', once: true, onEnter: () => gsap.to(o, { v: to, duration: 1.5, ease: 'power3.out', onUpdate: () => { n.textContent = Math.round(o.v).toLocaleString('en-IN'); } }) }); });
    gsap.fromTo(el.querySelector('figure img'), { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }); });
  return <section className="stats pale" ref={ref}><Words>What that adds up to</Words>
    <dl>{stats.map(([n, l, d]) => <div key={l} data-r><dt>{l}</dt><dd className="fig"><span data-n={n}>{n.toLocaleString('en-IN')}</span>+</dd><dd>{d}</dd></div>)}</dl>
    <figure><Img src="shows/pravah-puruskar" w="(min-width:900px) 42vw, 100vw" alt="Dancers fill a pink-lit stage at the Star Pravah Parivar Puruskar" /></figure></section>;
}

function Featured() {
  const ref = useRef(null); const [on, setOn] = useState(0);
  // Sticky, not pinned: the browser holds the row still, so it can't jump.
  useScene(ref, el => {
    if (!wide()) return; const tr = el.querySelector('.reel'), dist = () => tr.scrollWidth - document.documentElement.clientWidth, fit = () => { el.style.height = `${innerHeight + dist()}px`; };
    fit(); ScrollTrigger.addEventListener('refreshInit', fit);
    gsap.to(tr, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true, onUpdate: s => setOn(Math.round(s.progress * (featured.length - 1))) } });
    return () => { ScrollTrigger.removeEventListener('refreshInit', fit); el.style.height = ''; };
  });
  const near = e => { if (wide() && canMove()) return; const t = e.currentTarget; setOn(Math.round(t.scrollLeft / t.firstElementChild.offsetWidth)); };
  return <section className="feat" ref={ref}><div className="feat-stage"><div className="head"><Words>Framed for television</Words><Btn to="/shows">All shows</Btn></div>
    <ul className="reel" onScroll={near}>{featured.map((s, i) => <li key={s.t} className={i === on ? 'on' : ''} onPointerEnter={e => e.pointerType === 'mouse' && setOn(i)}>
      <div className="pic"><Img src={s.i} w="(min-width:900px) 60vw, 86vw" alt={`${s.t} key art`} /><Loop src={`/media/shows/${s.v}.mp4`} on={i === on} className="fill" /></div><h3>{s.t}</h3><p>{s.n}</p></li>)}</ul></div></section>;
}
export const Logos = () => <section className="partners pale" aria-labelledby="pt"><Words id="pt">Partners in Frames</Words>
  <div className="mq"><div className="mq-t">{[0, 1].map(k => <ul key={k} aria-hidden={k ? true : undefined}>{partners.map(([f, n]) => <li key={f}><Img src={`partners/${f}`} alt={k ? '' : n} /></li>)}</ul>)}</div></div></section>;

function Services() {
  const [on, setOn] = useState(0);
  return <section className="serv"><Words>Frames with benefits</Words><p className="lead" data-r>From brainstorming to budgeting to executing, we’ve got you covered at every nook of the production panorama.</p>
    <div className="serv-g"><ul>{services.map(([t, d], i) => <li key={t} className={i === on ? 'on' : ''} data-r onPointerEnter={e => e.pointerType === 'mouse' && setOn(i)}><h3><button type="button" aria-expanded={i === on} aria-controls={`s${i}`} onClick={() => setOn(i)}>{t}</button></h3><div className="fold" id={`s${i}`}><div><p>{d}</p><Link className="more" to={`/contact?about=${encodeURIComponent(t)}`} tabIndex={i === on ? 0 : -1}>Talk to us about this</Link></div></div></li>)}</ul>
      <div className="serv-pic">{services.map(([t, , img, alt], i) => <Img key={t} src={img} alt={i === on ? alt : ''} className={i === on ? 'on' : ''} w="(min-width:900px) 40vw, 100vw" />)}</div></div></section>;
}
function CultureStrip() {
  const ref = useRef(null);
  useScene(ref, el => wide() && el.querySelectorAll('figure').forEach((f, i) => gsap.fromTo(f, { y: i % 2 ? 50 : 20 }, { y: i % 2 ? -50 : -20, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } })));
  const F = ({ n, a, c }) => <figure className={c}><div data-r="wipe"><Img src={`culture/${n}`} alt={a} w="(min-width:900px) 45vw, 90vw" /></div></figure>;
  return <section className="cult" ref={ref}><div className="cult-copy"><Words>Frames and Framers</Words><p data-r>A motley crew of dreamers and geniuses who believe in standing out rather than fitting in. We save the day for our clients with a collective passion for extraordinary frames.</p><p data-r><Link className="more" to="/culture">Step inside</Link></p></div>
    <F n="8894" c="a" a="Four Framers gathered round one laptop in the office lounge" /><F n="8713" c="b" a="Two colleagues working in front of a hand-illustrated wall" /><F n="8806" c="c" a="The office lounge, with an arched stained-glass door and a wall of picture frames" /></section>;
}
function Awards() {
  return <section className="awards"><Lights /><div className="head"><Words>Eternal sunshine of the spotless frames</Words><p data-r>A pride shelf we love to talk about. Each award captures a tale of our creativity and the boundaries we crossed to make it.</p></div>
    <Marquee label="Awards and recognition" speed={64}>{k => awards.map(([f, n]) => <li key={f} className="aw"><div><Img src={`awards/${f}`} alt="" /></div><p>{n}</p></li>)}</Marquee></section>;
}
export default () => <><Hero /><Flight /><Stats /><Featured /><Logos /><Services /><CultureStrip /><Awards /><Cta /></>;
