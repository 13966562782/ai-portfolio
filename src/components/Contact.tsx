import { useState } from 'react';
import { profile } from '../data/profile';

export default function Contact() {
  const [status, setStatus] = useState('');
  async function copyContact(value: string, label: string) {
    setStatus('');
    try { await navigator.clipboard.writeText(value); setStatus(`${label}已复制`); }
    catch { setStatus(`复制未成功，请手动复制${label}：${value}`); }
  }
  return <section id="contact" className="contact" aria-labelledby="contact-title">
    <div className="contact-intro">
      <p className="kicker">LET’S CONNECT <span aria-hidden="true">↗</span></p>
      <h2 id="contact-title">联系我<span>聊聊新的可能。</span></h2>
      <p className="contact-description">{profile.contact}</p>
      <span className="contact-signature">王宇畅 <span aria-hidden="true">/</span> 大模型应用开发工程师</span>
    </div>
    <div className="contact-methods">
      <div className="contact-method">
        <span className="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></svg></span>
        <div className="contact-method-info"><span className="contact-label">邮箱 <span>EMAIL</span></span><a className="contact-value contact-email" href={`mailto:${profile.email}`}>{profile.email}<span aria-hidden="true">↗</span></a></div>
        <button className="contact-copy" onClick={() => copyContact(profile.email, '邮箱')}>复制邮箱</button>
      </div>
      <div className="contact-method">
        <span className="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 10 10 0 0 1-3.5-.6L4 21l1.2-4.5A8.5 8.5 0 1 1 21 11.5Z" /><circle cx="9" cy="11" r=".8" fill="currentColor" stroke="none" /><circle cx="15" cy="11" r=".8" fill="currentColor" stroke="none" /></svg></span>
        <div className="contact-method-info"><span className="contact-label">微信 <span>WECHAT</span></span><span className="contact-value">{profile.wechat}</span></div>
        <button className="contact-copy" onClick={() => copyContact(profile.wechat, '微信号')}>复制微信号</button>
      </div>
      <div className="contact-method">
        <span className="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-7-7l2-2-2-5Z" strokeLinejoin="round" /></svg></span>
        <div className="contact-method-info"><span className="contact-label">电话 <span>PHONE</span></span><a className="contact-value contact-email" href={`tel:${profile.phone}`}>{profile.phone}<span aria-hidden="true">↗</span></a></div>
        <button className="contact-copy" onClick={() => copyContact(profile.phone, '电话号码')}>复制电话</button>
      </div>
      <span id="copy-status" role="status" aria-live="polite" aria-atomic="true">{status}</span>
    </div>
  </section>;
}
