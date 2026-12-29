import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { Img, Words, Btn, Loop, Cta } from '../components/ui.jsx';
import { Logos } from './Home.jsx';
import { categories, catalogue, featured, culture, contact, stats } from '../data.js';

const Head = ({ h, children, img, alt, video }) => <section className={`ph ${img ? '' : 'plain'}`}>{img && <Img src={img} alt={alt} eager className="fill drift" />}{video && <Loop src={video} className="fill" />}{img && <div className="shade" />}<div className="ph-c"><Words as="h1">{h}</Words><p data-r>{children}</p></div></section>;

export function About() {
  const reel = ['Wheel of Fortune host on set', 'Two leads of a daily soap', 'Two guests on a reality show set', 'The Me Honar Superstar judges', 'Hosts with the winner’s trophy', 'Two guests on a talk show sofa', 'A winner lifting an award', 'The Hip Hop India judges'];
  return <><Head h="For us, every frame matters" img="shows/planet-healers" alt="A presenter recording outdoors for Planet Healers" video="/media/shows/av.mp4">Fifteen years of content that spans genres, languages and platforms.</Head>
    <section className="two"><Words>Something for everyone</Words><div className="prose">
      <p data-r className="lead">The belly laughs of our comedies, the engaging tales of our daily soaps, the inspiration of our documentaries, the adrenaline of our talent shows.</p>
      <p data-r>Our content has streamed on JioHotstar, Amazon MX Player, Flipkart Originals and Viu among others, and lit up screens on Sony, Star Plus, Discovery, NGC, Colors, Star Maa, Star Pravah and Zee Marathi. We’re especially proud of Wheel of Fortune, India’s Best Dancer, Hip Hop India, Super Dancer, Me Honar Superstar, Datebaazi and Discovery School Super League, and of our award-winning documentary Planet Healers.</p>
      <p data-r>From Hindi to English, Punjabi to Marathi, Bengali to Tamil, Telugu to Malayalam and beyond, our range across languages and genres makes us one of the most sought-out production houses in India.</p></div></section>
    <ul className="strip" aria-label="Moments from our shows">{reel.map((a, i) => <li key={i}><Img src={`about/reel-${i + 1}`} alt={a} /></li>)}</ul>
    <section className="ladakh"><Words>Ladakh, 2011</Words><div><p className="lead" data-r>October winds swaying the poplars. A beautiful sunny day. A cafe overlooking the Himalayas in Leh.</p><p data-r>Two old buddies, Hemant and Ranjeet. Two pints of beer and grubs of ideas for starters. One shared motto: to create extraordinary content. That’s how Frames was born, and the rest is sweet history.</p></div></section>
    <section className="founders pale"><Words>Frames’ Samaritans</Words>
      <article><div data-r="wipe"><Img src="team/hemant-ruprell" alt="Hemant Ruprell" w="(min-width:900px) 48vw, 100vw" /></div><h3>Hemant Ruprell</h3><p>With more than two decades in media and entertainment, Hemant heads and manages shows of all formats. He looks after their creative and production needs and guides the team to the successful close of an assignment.</p></article>
      <article><div data-r="wipe"><Img src="team/ranjeet-thakur" alt="Ranjeet Thakur" w="(min-width:900px) 48vw, 100vw" /></div><h3>Ranjeet Thakur</h3><p>Across a career of more than two decades, Ranjeet has worked on a wide variety of shows for many networks. He understands the pulse of the audience and has proven it time and again.</p></article></section>
    <section className="row4"><Words>Where we stand today</Words><dl>{[...stats.map(([n, l]) => [n.toLocaleString('en-IN') + '+', l]), ['3,000+', 'Fiction episodes'], ['9', 'Languages']].map(([n, l]) => <div key={l} data-r><dt>{l}</dt><dd>{n}</dd></div>)}</dl><p data-r>Empanelled with the National Film Development Corporation (NFDC) and the Information &amp; Public Relations Department, Bihar (IPRD).</p></section>
    <Logos /><Cta /></>;
}
export function Shows() {
  const [q, setQ] = useSearchParams(); const cat = categories.find(c => c.toLowerCase().replace(/ /g, '-') === q.get('type')) || '';
  const list = useMemo(() => catalogue.filter(s => !cat || s.cat === cat), [cat]);
  const pick = c => setQ(c ? { type: c.toLowerCase().replace(/ /g, '-') } : {}, { replace: true, preventScrollReset: true });
  const [on, setOn] = useState(-1); const top = featured.slice(0, 7);
  return <><Head h="Across the FramesVerse" img="shows/pravah-puruskar" alt="Dancers fill a pink-lit awards stage" video="/media/shows/hiphop.mp4">We are evokers of emotions, launchpads of legends, tellers of tales and voices for causes.</Head>
    <section className="now"><Words>Latest from the floor</Words><ul>{top.map((s, i) => <li key={s.t} onPointerEnter={() => setOn(i)} onPointerLeave={() => setOn(-1)}><div className="pic" data-r="wipe"><Img src={s.i} w="(min-width:900px) 50vw, 100vw" alt={`${s.t} key art`} /><Loop src={`/media/shows/${s.v}.mp4`} on={on === i} className={`fill hov ${on === i ? 'on' : ''}`} /></div><h3>{s.t}</h3><p>{s.n}</p></li>)}</ul></section>
    <section className="cat pale" id="catalogue"><Words>The full slate</Words><div className="tabs" role="group" aria-label="Filter shows by type"><button type="button" aria-pressed={!cat} onClick={() => pick('')}>All</button>{categories.map(c => <button type="button" key={c} aria-pressed={c === cat} onClick={() => pick(c)}>{c}</button>)}</div>
      <p className="count" role="status">{cat ? `${list.length} in ${cat.toLowerCase()}` : `${list.length} titles`}</p>
      <ul className="grid" key={cat}>{list.map((s, i) => <li key={s.t + s.cat} style={{ '--i': i % 8 }}><Img src={s.i} alt={`${s.t} artwork`} /><h3>{s.t}</h3><p>{s.n ? `${s.n}, ${s.cat.toLowerCase()}` : s.cat}</p></li>)}</ul></section><Cta /></>;
}
export function Culture() {
  return <><Head h="Frames and Framers" img="culture/8806" alt="The office lounge, with an arched stained-glass door and a wall of picture frames">The ultimate zany, frolicky corner of the universe, where Framers reign supreme.</Head>
    <section className="two"><Words>We own a different drum</Words><div className="prose"><p className="lead" data-r>We don’t just march to the beat of a different drum, we own it too.</p><p data-r>We’re a motley crew of dreamers and geniuses who believe in standing out rather than fitting in. We save the day for our clients with our collective passion for extraordinary frames and sangrias! Well, strike that. Just frames.</p></div></section>
    <section className="wall"><Words>A day at the office</Words><ul>{culture.filter(c => c[0] !== '8806').map(([n, a]) => <li key={n}><figure><div data-r="wipe"><Img src={`culture/${n}`} alt={a} w="(min-width:900px) 50vw, 100vw" /></div><figcaption>{a}</figcaption></figure></li>)}</ul></section>
    <section className="bts"><Words>And a day on the lot</Words><div><figure data-r="wipe"><Img src="lot/set-crane" alt="Camera, reflectors and a crane set up on the studio lane" w="100vw" /></figure><figure data-r="wipe"><Img src="lot/workshop" alt="Crew building a set under the canopy" w="50vw" /></figure><figure data-r="wipe"><Img src="lot/rehearsal-hall" alt="The rehearsal hall, with a timber floor and painted wall" w="50vw" /></figure></div><Btn to="/studios">Visit the studios</Btn></section>
    <section className="join"><Words>Think you’re a Framer?</Words><Btn to="/careers" tone="dark">Join the club</Btn></section></>;
}
export function Careers() {
  const mail = `mailto:${contact.careers}?subject=${encodeURIComponent('My workframe: application to join Frames')}&body=${encodeURIComponent('Hello Frames,\n\nName:\nWhat I do:\nLink to my work:\nCity:\n\n(Please attach your resume.)')}`;
  return <><Head h="The Frames Club" img="culture/8620" alt="Editors at work on the office floor">You think you have it in you to be a Framer? Send us your workframe and we’ll get back to you before the sun goes down.</Head>
    <section className="apply"><Words>Send us your workframe</Words><div><p className="lead" data-r>Submit your resume to <a href={mail}>{contact.careers}</a>.</p><p data-r>Tell us what you do and link to work you’re proud of. We don’t list openings here, so write to us whatever your craft.</p><p data-r><Btn href={mail}>Email your resume</Btn></p></div><figure data-r="wipe"><Img src="culture/8787" alt="The team around the conference table" w="(min-width:900px) 50vw, 100vw" /></figure></section>
    <section className="disc pale"><Words>The work we make</Words><p data-r className="lead">Every kind of show needs its own kind of Framer.</p><ul>{categories.map(c => <li key={c} data-r><Link to={`/shows?type=${c.toLowerCase().replace(/ /g, '-')}#catalogue`}>{c}</Link></li>)}</ul></section>
    <section className="join"><Words>Meet the people first</Words><Btn to="/culture" tone="dark">See our culture</Btn></section></>;
}
export const Missing = () => <><Head h="This frame is missing" img="lot/floor-door" alt="An empty studio floor with its loading door open">The page you were looking for isn’t here. Try the shows, or head back to the start.</Head><section className="join"><Words>Back to the lot</Words><Btn to="/" tone="dark">Go to the homepage</Btn></section></>;
