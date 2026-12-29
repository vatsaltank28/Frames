import { useEffect, useRef, useState } from 'react';
import { Img, Words, Btn, Lights, Modal } from '../components/ui.jsx';
import { floors, rooms, lot, kala } from '../data.js';
import { gsap, useScene, canMove } from '../motion.js';

// A floor drawn to scale in 3D. It turns slowly by itself until you drag it or use the arrow keys.
function Box({ f }) {
  const [a, setA] = useState(35); const [d, setD] = useState([f.l, f.w, f.h]); const drag = useRef(null), touched = useRef(false), svg = useRef(null), now = useRef(d); now.current = d;
  useEffect(() => { // walk the walls from the last floor's size to this one
    const to = [f.l, f.w, f.h]; if (!canMove()) { setD(to); return; } const o = { ...now.current }; const t = gsap.to(o, { 0: to[0], 1: to[1], 2: to[2], duration: .8, ease: 'power3.inOut', onUpdate: () => setD([o[0], o[1], o[2]]) }); return () => t.kill();
  }, [f]);
  useEffect(() => { if (!canMove()) return; let raf = 0, on = false, last = 0; const tick = t => { raf = on && !touched.current ? requestAnimationFrame(tick) : 0; const dt = Math.min(50, t - last); last = t; if (!touched.current) setA(v => v + dt * .006); };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }); io.observe(svg.current); return () => { on = false; cancelAnimationFrame(raf); io.disconnect(); }; }, []);
  const r = a * Math.PI / 180, P = (x, y, z) => { const X = x * Math.cos(r) - y * Math.sin(r), Y = x * Math.sin(r) + y * Math.cos(r); return [X * 2.5, Y * 1.05 - z * 2.3, Y]; };
  const [l, w, h] = d, x = l / 2, y = w / 2, c = [[-x, -y], [x, -y], [x, y], [-x, y]];
  const poly = pts => pts.map(p => p.slice(0, 2).map(v => v.toFixed(1)).join()).join(' ');
  const sides = c.map((p, i) => { const q = c[(i + 1) % 4], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2; return { i, p, q, mx, my, m: P(mx, my, 0)[2] }; });
  const walls = sides.filter(k => k.m < 0).sort((a, b) => a.m - b.m), front = sides.filter(k => k.m >= 0);
  const grid = []; for (let i = -x + 10; i < x; i += 10) grid.push([P(i, -y, 0), P(i, y, 0)]); for (let i = -y + 10; i < y; i += 10) grid.push([P(-x, i, 0), P(x, i, 0)]);
  const man = P(x * .3, y * .3, 0), hold = () => { touched.current = true; }, tall = walls[0] && P(...walls[0].q, h);
  return <svg ref={svg} className="box" viewBox="-250 -205 500 330" role="slider" tabIndex={0} aria-label={`Studio ${f.id} drawn to scale. Turn it with the arrow keys.`} aria-valuemin={0} aria-valuemax={359} aria-valuenow={Math.round((a % 360 + 360) % 360)}
    onKeyDown={e => { const k = { ArrowLeft: -10, ArrowRight: 10 }[e.key]; if (k) { e.preventDefault(); hold(); setA(v => v + k); } }}
    onPointerDown={e => { hold(); drag.current = [e.clientX, a]; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={e => drag.current && setA(drag.current[1] - (e.clientX - drag.current[0]) * .4)} onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}>
    <polygon points={poly(c.map(p => P(...p, 0)))} fill="#e4e1da" />{grid.map((g, i) => <polyline key={i} points={poly(g)} stroke="#c6c2ba" strokeWidth=".8" fill="none" />)}
    {walls.map(k => <polygon key={k.i} points={poly([P(...k.p, 0), P(...k.q, 0), P(...k.q, h), P(...k.p, h)])} fill={k.i % 2 ? '#ff6b1a' : '#1f7fc4'} />)}
    <polygon points={poly(c.map(p => P(...p, h)))} fill="none" stroke="#f4f5f3" strokeOpacity=".5" strokeDasharray="3 4" />
    <g transform={`translate(${man[0]} ${man[1]})`} fill="#15171b"><circle cy="-12.6" r="1.9" /><rect x="-2" y="-10.4" width="4" height="10.4" rx="1.4" /></g>
    <g className="dims">{front.map(k => { const t = P(k.mx * 1.14, k.my * 1.14, 0); return <text key={k.i} x={t[0]} y={t[1] + 12} textAnchor="middle">{k.i % 2 ? f.w : f.l} ft</text>; })}{tall && <text x={tall[0]} y={tall[1] - 7} textAnchor="middle">{f.h} ft high</text>}</g>
  </svg>;
}
const PICS = { 'Shooting floor': ['floor-door', 'An empty floor, loading door open'], 'Make-up rooms': ['makeup-room', 'A make-up room with lit mirrors'], 'Rehearsal halls': ['rehearsal-hall', 'The rehearsal hall'], 'Meeting rooms': ['meeting-room', 'A meeting room on the lot'], 'General make-up rooms': ['makeup-long', 'The long make-up room'] };
function Floors() {
  const [n, setN] = useState(0), f = floors[n]; const [room, setRoom] = useState('Shooting floor'); const list = [['Shooting floor', `${f.l} × ${f.w} ft`, 1], ...rooms[f.pair]]; const cur = list.some(r => r[0] === room) ? room : 'Shooting floor';
  return <section className="floors"><Lights /><Words>Choose a floor</Words><div className="tabs" role="group" aria-label="Studio floors">{floors.map((k, i) => <button type="button" key={k.id} aria-pressed={i === n} onClick={() => setN(i)}>Studio {k.id}</button>)}</div>
    <div className="floor-g"><Box f={f} /><div className="floor-i" aria-live="polite"><p className="area">{(f.l * f.w).toLocaleString('en-IN')} sq ft</p><p className="lead">{f.l} ft long, {f.w} ft wide and {f.h} ft high. The figure on the floor is six feet tall.</p><Btn to={`/contact?about=${encodeURIComponent('Studio rental')}&floor=${f.id}`}>Ask about Studio {f.id}</Btn></div>
      <figure className="view">{Object.entries(PICS).map(([k, [i, a]]) => <Img key={k} src={`lot/${i}`} alt={k === cur ? a : ''} className={k === cur ? 'on' : ''} w="(min-width:900px) 58vw, 100vw" />)}<figcaption>{PICS[cur][1]}</figcaption></figure>
      <div className="floor-r"><h3>On the lot with Studios {f.pair ? '3 and 4' : '1 and 2'}</h3><ul>{list.map(([t, z, q]) => { const b = <><span>{t}</span><span>{z || 'Size on request'}</span><b>{q}</b></>; return <li key={t}>{PICS[t] ? <button type="button" aria-pressed={t === cur} onClick={() => setRoom(t)} onPointerEnter={e => e.pointerType === 'mouse' && setRoom(t)}>{b}</button> : <div>{b}</div>}</li>; })}</ul></div></div></section>;
}
export default function Studios() {
  const [open, setOpen] = useState(-1); const ref = useRef(null);
  useScene(ref, el => gsap.fromTo(el.querySelector('.ph img'), { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: '+=900', scrub: true } }));
  const step = d => setOpen(o => (o + d + lot.length) % lot.length);
  return <div ref={ref}><section className="ph tall"><Img src="lot/aerial-roofs" alt="The Frames studio lot from above: two large stages with a lane between them" eager className="fill" /><div className="shade" /><div className="ph-c"><Words as="h1">Four floors at Film City</Words><p data-r>Rehearse, dress, shoot and store on one lot in Goregaon East, Mumbai.</p></div></section>
    <Floors />
    <section className="film"><Words>See the lot in motion</Words><video controls preload="none" playsInline poster="/media/drone-film/poster.webp" width="1920" height="1080"><source src="/media/drone-film/film.mp4" type="video/mp4" /></video><p className="note">A drone-style flight reconstructed from photographs of the lot.</p></section>
    <section className="around"><Words>Around the lot</Words><ul>{lot.map(([i, a], k) => <li key={i}><button type="button" onClick={() => setOpen(k)} aria-label={`Enlarge: ${a}`}><Img src={`lot/${i}`} alt={a} w="(min-width:900px) 34vw, 50vw" /></button></li>)}</ul>
      <Modal open={open >= 0} onClose={() => setOpen(-1)} label="Photograph">{open >= 0 && <figure className="lb" onKeyDown={e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}><Img src={`lot/${lot[open][0]}`} alt={lot[open][1]} eager /><figcaption>{lot[open][1]}</figcaption><div><button type="button" className="btn" onClick={() => step(-1)}>Previous</button><button type="button" className="btn" onClick={() => step(1)}>Next</button></div></figure>}</Modal></section>
    <section className="fc"><figure data-r="wipe"><Img src="lot/aerial-filmcity" alt="Film City buildings among trees, from above" w="(min-width:900px) 60vw, 100vw" /></figure><div><Words>Inside Film City</Words><p data-r>Dadasaheb Phalke Chitranagari is an integrated studio complex beside Sanjay Gandhi National Park. The state government built it in 1977 and renamed it in 2001 in memory of Dadasaheb Phalke. It covers more than 520 acres, with around 42 outdoor locations and 16 studios.</p></div><figure data-r="wipe"><Img src="lot/filmcity-lake" alt="A lake under trees at Film City" w="50vw" /></figure><figure data-r="wipe"><Img src="lot/filmcity-meadow" alt="A small house on a green meadow at Film City" w="50vw" /></figure></section>
    <section className="kala"><div className="kala-h"><Img src="kalashetra/studio" alt="The Kalashetra studio among terraced green hills" className="fill" /><div className="shade" /><Words>Kalashetra, Udaipur</Words></div>
      <div className="kala-b"><p className="lead" data-r>Udaipur’s first film studio: a soundproof hall with rooms to stay on location, set among natural hills.</p><dl>{kala.map(([a, b]) => <div key={b} data-r><dt>{b}</dt><dd>{a}</dd></div>)}</dl><Btn to={`/contact?about=${encodeURIComponent('Studio rental')}&floor=Kalashetra`}>Ask about Kalashetra</Btn></div>
      <ul className="kala-p">{[['green-screen', 'A shoot in front of a green screen'], ['rooms', 'A deluxe room on location'], ['makeup', 'A make-up room with lit mirrors'], ['lake', 'A lake among the hills'], ['valley', 'The valley around the studio'], ['hills', 'Terraced hills above the studio']].map(([i, a]) => <li key={i} data-r="wipe"><Img src={`kalashetra/${i}`} alt={a} w="(min-width:900px) 40vw, 100vw" /></li>)}</ul></section></div>;
}
