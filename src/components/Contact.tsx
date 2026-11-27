import { useState } from 'react';
import { profile } from '../data/profile';

export default function Contact() {
  const [status, setStatus] = useState('');
  async function copyEmail() {
    try { await navigator.clipboard.writeText(profile.email); setStatus('邮箱已复制'); }
    catch { setStatus(`邮箱 ${profile.email}`); }
  }
  return <section id="contact" className="contact">
    <div><p className="kicker">CONTACT</p><h2>联系我</h2><p>{profile.contact}</p></div>
    <div className="contact-actions"><a className="primary" href={`mailto:${profile.email}`}>{profile.email}</a><button className="secondary" onClick={copyEmail}>复制邮箱</button><span id="copy-status" role="status">{status}</span></div>
  </section>;
}
