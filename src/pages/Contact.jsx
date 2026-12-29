import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { Img, Words } from '../components/ui.jsx';
import { contact, services } from '../data.js';
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT; // optional: any service that accepts a JSON POST
const topics = ['A new show', 'Studio rental', ...services.map(s => s[0]), 'Something else'];
const rules = { first: v => v.trim() ? '' : 'Enter your first name.', last: v => v.trim() ? '' : 'Enter your last name.', email: v => /^\S+@\S+\.\S+$/.test(v) ? '' : 'Enter an email address, such as name@company.com.', phone: v => v.replace(/\D/g, '').length >= 8 ? '' : 'Enter a phone number with at least 8 digits.', details: v => v.trim().length > 9 ? '' : 'Tell us a little about the project.', ok: v => v ? '' : 'Tick this so we can reply to you.' };
export default function Contact() {
  const [q] = useSearchParams(); const [v, setV] = useState({ about: topics[0], first: '', last: '', company: '', email: '', phone: '', city: '', country: 'India', details: '', ok: false, web: '' }); const [err, setErr] = useState({}); const [state, setState] = useState('');
  useEffect(() => { const a = q.get('about'), f = q.get('floor'); setV(o => ({ ...o, about: topics.includes(a) ? a : o.about, details: f ? `I’d like to ask about ${f === 'Kalashetra' ? 'Kalashetra, Udaipur' : 'Studio ' + f + ', Film City'}. Our dates are ` : o.details })); }, [q]);
  const set = e => { const { name, type, checked, value } = e.target; const x = type === 'checkbox' ? checked : value; setV(o => ({ ...o, [name]: x })); if (err[name]) setErr(o => ({ ...o, [name]: rules[name]?.(x) })); };
  const send = async e => {
    e.preventDefault(); const bad = Object.fromEntries(Object.entries(rules).map(([k, f]) => [k, f(v[k])]).filter(x => x[1])); setErr(bad);
    if (Object.keys(bad).length) { document.getElementById('f-' + Object.keys(bad)[0]).focus(); return; }
    if (v.web) return;
    const { web, ok, ...data } = v;
    if (ENDPOINT) { setState('sending'); try { const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) }); if (!r.ok) throw 0; setState('sent'); } catch { setState('fail'); } return; }
    const body = `Name: ${v.first} ${v.last}\nCompany: ${v.company || '-'}\nPhone: ${v.phone}\nEmail: ${v.email}\nCity: ${v.city || '-'}, ${v.country}\n\n${v.details}`;
    location.href = `mailto:${contact.business}?subject=${encodeURIComponent(`${v.about}: ${v.first} ${v.last}`)}&body=${encodeURIComponent(body)}`; setState('mail');
  };
  const F = (n, label, p = {}) => { const T = p.as || 'input'; const { as, wide, ...r } = p; return <div className={`fld ${wide ? 'w' : ''}`}><label htmlFor={'f-' + n}>{label}{rules[n] ? '' : ' (optional)'}</label><T id={'f-' + n} name={n} value={v[n]} onChange={set} aria-invalid={!!err[n]} aria-describedby={err[n] ? 'e-' + n : undefined} required={!!rules[n]} {...r} />{err[n] && <p className="er" id={'e-' + n}>{err[n]}</p>}</div>; };
  return <><section className="con"><div className="con-l"><Words as="h1">Let’s make something</Words><p className="lead" data-r>Tell us about your show, your brand or the dates you need a floor.</p>
      <dl><div><dt>General enquiries</dt><dd><a href={contact.general[1]}>{contact.general[0]}</a></dd></div><div><dt>New business</dt><dd><a href={`mailto:${contact.business}`}>{contact.business}</a></dd></div><div><dt>Careers</dt><dd><a href={`mailto:${contact.careers}`}>{contact.careers}</a></dd></div><div><dt>Office</dt><dd><address>{contact.address.map(l => <span key={l}>{l}</span>)}</address><a href={contact.map} target="_blank" rel="noopener noreferrer">Open in Google Maps</a></dd></div><div><dt>Social</dt><dd className="soc">{contact.social.map(([t, h]) => <a key={t} href={h} target="_blank" rel="noopener noreferrer">{t}</a>)}</dd></div></dl></div>
    <form onSubmit={send} noValidate aria-label="Enquiry"><div className="fld w"><label htmlFor="f-about">What is it about?</label><select id="f-about" name="about" value={v.about} onChange={set}>{topics.map(t => <option key={t}>{t}</option>)}</select></div>
      {F('first', 'First name', { autoComplete: 'given-name' })}{F('last', 'Last name', { autoComplete: 'family-name' })}{F('company', 'Company', { autoComplete: 'organization', wide: 1 })}{F('email', 'Email', { type: 'email', autoComplete: 'email' })}{F('phone', 'Contact number', { type: 'tel', autoComplete: 'tel' })}{F('city', 'City', { autoComplete: 'address-level2' })}{F('country', 'Country', { autoComplete: 'country-name' })}{F('details', 'Project details', { as: 'textarea', rows: 5, wide: 1 })}
      <div className="hp" aria-hidden="true"><label>Website<input name="web" tabIndex={-1} autoComplete="off" value={v.web} onChange={set} /></label></div>
      <div className="fld w ck"><input type="checkbox" id="f-ok" name="ok" checked={v.ok} onChange={set} aria-invalid={!!err.ok} aria-describedby={err.ok ? 'e-ok' : undefined} /><label htmlFor="f-ok">Frames may use these details to reply to this enquiry.</label>{err.ok && <p className="er" id="e-ok">{err.ok}</p>}</div>
      <div className="w"><button className="btn dark" type="submit" disabled={state === 'sending'}>{ENDPOINT ? (state === 'sending' ? 'Sending' : 'Send enquiry') : 'Write the email'}</button>
        <p role="status" className="st">{state === 'mail' && <>Your email app should now show the message, ready to send. If it didn’t open, write to <a href={`mailto:${contact.business}`}>{contact.business}</a>.</>}{state === 'sent' && 'Thank you. Your enquiry has reached us.'}{state === 'fail' && <>That didn’t go through. Please try again, or write to <a href={`mailto:${contact.business}`}>{contact.business}</a>.</>}</p></div></form></section>
    <section className="gatepic"><Img src="lot/gate-sign" alt="The orange and grey main gate and the Frames sign on the blue wall at Film City" /></section></>;
}
