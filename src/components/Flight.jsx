import { useEffect, useRef, useState } from 'react';
import { Img, Btn } from './ui.jsx';
import { flight } from '../data.js';
import { canMove, scrollTo } from '../motion.js';

// The camera is drawn live from full-size photographs and their depth maps, so every scroll position is its own frame.
const VS = `#version 300 es
in vec2 uv; uniform sampler2D D; uniform vec2 c,v,look; uniform float push,zoom; out vec2 t;
void main(){ float d=texture(D,uv).r; t=uv; vec2 p=vec2(uv.x*2.-1.,1.-uv.y*2.);
 p=c+(p-c)*(1.+push*(.66+.34*d)); p-=look*(d-.45); vec2 q=(p-c)/v*zoom; gl_Position=vec4(q,.9-d*1.7,1.); }`;
const FS = `#version 300 es
precision highp float; in vec2 t; uniform sampler2D C; uniform float a; out vec4 o; void main(){ o=vec4(texture(C,t).rgb,a); }`;
const NX = 224, NY = 128, FADE = .3, smooth = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };

function engine(cv, dir) {
  const g = cv.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!g) return null;
  const p = g.createProgram(); for (const [k, s] of [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, FS]]) { const h = g.createShader(k); g.shaderSource(h, s); g.compileShader(h); g.attachShader(p, h); }
  g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) return null; g.useProgram(p);
  const vb = new Float32Array(NX * NY * 2), ib = new Uint16Array((NX - 1) * (NY - 1) * 6); let k = 0;
  for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { vb[k++] = x / (NX - 1); vb[k++] = y / (NY - 1); }
  k = 0; for (let y = 0; y < NY - 1; y++) for (let x = 0; x < NX - 1; x++) { const a = y * NX + x; ib.set([a, a + NX, a + 1, a + 1, a + NX, a + NX + 1], k); k += 6; }
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, vb, g.STATIC_DRAW); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ELEMENT_ARRAY_BUFFER, ib, g.STATIC_DRAW);
  const at = g.getAttribLocation(p, 'uv'); g.enableVertexAttribArray(at); g.vertexAttribPointer(at, 2, g.FLOAT, false, 0, 0);
  const U = {}; for (const n of ['D', 'C', 'c', 'v', 'look', 'push', 'zoom', 'a']) U[n] = g.getUniformLocation(p, n);
  g.uniform1i(U.C, 0); g.uniform1i(U.D, 1); g.enable(g.BLEND); g.blendFunc(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA); g.enable(g.DEPTH_TEST);
  const tex = {}, ready = []; const an = g.getExtension('EXT_texture_filter_anisotropic');
  const up = (im, mip) => { const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im); for (const w of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, w, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, mip ? g.LINEAR_MIPMAP_LINEAR : g.LINEAR); if (mip) { g.generateMipmap(g.TEXTURE_2D); if (an) g.texParameteri(g.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); } return t; };
  const bmp = u => fetch(u).then(r => { if (!r.ok) throw new Error(u); return r.blob(); }).then(b => createImageBitmap(b));
  const load = n => { if (tex[n]) return tex[n].job; tex[n] = {}; return tex[n].job = Promise.all([bmp(`${dir}${n}.webp`), bmp(`/media/flight/${n}-z.webp`)]).then(([c, d]) => { if (tex[n]) ready.push([n, c, d]); else { c.close(); d.close(); } }).catch(() => { delete tex[n]; }); };
  // Only the places around the camera stay in graphics memory.
  const keep = names => { for (const n in tex) if (tex[n].c && !names.includes(n)) { g.deleteTexture(tex[n].c); g.deleteTexture(tex[n].d); delete tex[n]; } };
  const draw = (s, t, a, extra, look) => {
    const x = tex[s.f]; if (!x?.c) return false; const sa = cv.width / cv.height, v = [Math.min(1, sa / x.asp), Math.min(1, x.asp / sa)], e = t;
    const c = [0, 1].map(i => (s.a[i] + (s.b[i] - s.a[i]) * e) * (1 - v[i])); g.uniform2f(U.c, ...c); g.uniform2f(U.v, ...v); g.uniform2f(U.look, look[0] * v[0], look[1] * v[1]);
    g.uniform1f(U.push, s.p * e + extra); g.uniform1f(U.zoom, 1.05); g.uniform1f(U.a, a);
    g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, x.c); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, x.d);
    g.clear(g.DEPTH_BUFFER_BIT); g.drawElements(g.TRIANGLES, ib.length, g.UNSIGNED_SHORT, 0); return true;
  };
  return { load, keep, lost: () => g.isContextLost(),
    // u runs from 0 to the number of places. Each place dissolves into the next over the last part of its stretch.
    render(u, look) {
      if (ready.length) { const [n, c, d] = ready.shift(); tex[n] ||= {}; g.activeTexture(g.TEXTURE0); tex[n].asp = c.width / c.height; const ct = up(c, true); tex[n].d = up(d); tex[n].c = ct; c.close(); d.close(); }
      const N = flight.length, i = Math.min(N - 1, Math.floor(u)), r = u - i, s = flight[i], L = 1 + FADE, prev = i ? FADE : 0;
      g.viewport(0, 0, cv.width, cv.height); const q = i < N - 1 ? smooth((r - (1 - FADE)) / FADE) : 0;
      const T = (r + prev) / (1 + prev); let ok = draw(s, T, 1, 0, look);
      if (q > 0) ok = draw(flight[i + 1], (r - 1 + FADE) / L, ok ? q : 1, 0, look) || ok; return ok; },
    size() { const k = Math.min(devicePixelRatio || 1, 1.5), w = Math.round(cv.clientWidth * k), h = Math.round(cv.clientHeight * k); if (w && h && (cv.width !== w || cv.height !== h)) { cv.width = w; cv.height = h; } },
    kill() { g.getExtension('WEBGL_lose_context')?.loseContext(); } };
}

export default function Flight() {
  const ref = useRef(null), cv = useRef(null), bar = useRef(null), row = useRef(null); const [at, setAt] = useState(0); const [live, setLive] = useState(false); const [photo, setPhoto] = useState(false); const N = flight.length;
  useEffect(() => {
    if (!canMove()) return; const el = ref.current; let E, raf = 0, cur = -1, last = 0, k = -1, on = false, good = 0, tried = 0; const look = [0, 0], aim = [0, 0];
    const target = () => { const r = el.getBoundingClientRect(); return Math.min(.9999, Math.max(0, -r.top / (r.height - innerHeight))) * N; };
    const near = i => { if (!E) return; const js = [i, i + 1, i - 1, i + 2].filter(j => flight[j]).map(j => flight[j].f); E.keep(js); js.forEach(E.load); };
    const tick = now => {
      raf = on ? requestAnimationFrame(tick) : 0; const dt = Math.min(.05, (now - last) / 1000); last = now; const t = target(); if (cur < 0) cur = t; cur += (t - cur) * (1 - Math.exp(-dt * 9));
      for (const i of [0, 1]) look[i] += (aim[i] - look[i]) * (1 - Math.exp(-dt * 3));
      let ok = false; if (E && !E.lost()) { E.size(); ok = E.render(cur, [look[0] + Math.sin(now / 2600) * .012, look[1] + Math.cos(now / 3100) * .008]); }
      // If a picture is late or the graphics card gives up, show the plain photograph of this place and keep trying.
      if (ok) { good = now; setLive(true); setPhoto(false); } else { if (now - good > 900) { setLive(false); setPhoto(true); } if (now - tried > 1500) { tried = now; near(Math.max(0, k)); } }
      bar.current.style.transform = `scaleX(${cur / N})`; const i = Math.min(N - 1, Math.floor(cur + FADE / 2)); if (i !== k) { k = i; setAt(i); near(i); }
    };
    // Start the graphics engine while the page is quiet, not in the middle of a scroll.
    const boot = () => E ||= engine(cv.current, `/media/flight/${matchMedia('(max-width: 899px)').matches ? 'm/' : ''}`); let idle = setTimeout(() => { idle = 0; boot(); }, 2200);
    const c = cv.current, lost = e => { e.preventDefault(); E = null; }, back = () => { boot(); near(Math.max(0, k)); }; c.addEventListener('webglcontextlost', lost); c.addEventListener('webglcontextrestored', back);
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting; if (!on) return;
      boot(); near(Math.max(0, k)); good = performance.now();
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    }, { rootMargin: '60% 0px' }); io.observe(el);
    const mv = e => { if (e.pointerType === 'mouse') { aim[0] = (e.clientX / innerWidth - .5) * .07; aim[1] = (.5 - e.clientY / innerHeight) * .05; } }; el.addEventListener('pointermove', mv);
    return () => { on = false; clearTimeout(idle); cancelAnimationFrame(raf); io.disconnect(); el.removeEventListener('pointermove', mv); c.removeEventListener('webglcontextlost', lost); c.removeEventListener('webglcontextrestored', back); E?.kill(); };
  }, [N]);
  // keep the current place in view in the row of stops
  useEffect(() => { const b = row.current?.children[at]; if (b) row.current.scrollTo({ left: b.offsetLeft - row.current.offsetLeft - row.current.clientWidth / 2 + b.offsetWidth / 2, behavior: canMove() ? 'smooth' : 'auto' }); }, [at]);
  const go = i => { const el = ref.current; scrollTo(el.offsetTop + (el.offsetHeight - innerHeight) * (i + .3) / N); };
  return <section className="flight" ref={ref} style={{ '--n': N }} aria-labelledby="fl"><div className="flight-stage">
    <Img src="lot/aerial-lot" alt="The Frames studio lot at Film City from above: orange and grey stages behind a blue wall" className="fill" />{photo && <img key={flight[at].f} className="fill still" src={`/media/flight/m/${flight[at].f}.webp`} alt="" onError={e => { e.currentTarget.style.opacity = 0; }} />}<canvas ref={cv} className={`fill ${live ? 'live' : ''}`} aria-hidden="true" />
    <div className="flight-top"><h2 id="fl">Fly through our lot</h2><Btn to="/studios">See the studios</Btn></div>
    <div className="flight-bot"><div className="place" key={at}><p className="place-t">{flight[at].t}</p><p>{flight[at].d}</p></div>
      <div className="stops" ref={row} role="group" aria-label="Jump to a place on the lot">{flight.map((f, i) => <button type="button" key={f.t} aria-label={f.t} aria-pressed={i === at} onClick={() => go(i)}><span>{f.t}</span></button>)}</div>
      <div className="fbar" aria-hidden="true"><i ref={bar} /></div>
      <p className="note">Camera moves reconstructed from photographs of the lot.</p></div>
  </div></section>;
}
