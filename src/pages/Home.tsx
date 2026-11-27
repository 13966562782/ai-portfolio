import { useEffect } from 'react';
import { education, experiences, profile } from '../data/profile';
import Skills from '../components/Skills';
import StrengthsSummary from '../components/StrengthsSummary';
import Projects from '../components/Projects';
import Contact from '../components/Contact';

export default function Home() {
  useEffect(() => { document.title = `${profile.name} · AI 开发作品集`; }, []);
  return <>
    <section className="hero personal-hero" aria-label="个人介绍">
      <div className="personal-intro"><p className="kicker">{profile.tagline}</p><h1>{profile.name}</h1><h2>{profile.role}</h2><p className="intro">{profile.intro}</p>
        <div className="actions"><a className="primary" href="#projects">浏览项目 <span aria-hidden="true">↗</span></a><a className="secondary" href="#contact">联系我 <span aria-hidden="true">→</span></a></div>
      </div>
      <aside className="personal-focus" aria-labelledby="focus-title">
        <p className="kicker">WHAT I BUILD</p><h3 id="focus-title">让模型理解需求，<br />让智能融入业务。</h3>
        <p className="focus-lead">从需求分析到应用交付，将模型能力转化为业务中的实际功能。</p>
        <ol className="focus-list">{profile.focus.map((item, index) => <li key={item.title}><span className="focus-index" aria-hidden="true">0{index + 1}</span><div><h4>{item.title}</h4><p>{item.description}</p></div></li>)}</ol>
        <a className="personal-resume-link" href="#experience">了解我的工作经历 <span aria-hidden="true">↗</span></a>
      </aside>
      <StrengthsSummary />
    </section>
    <Skills />
    <Projects />
    <section id="experience"><p className="kicker">EXPERIENCE</p><h2>工作经历</h2><div className="timeline">{experiences.map(item =>
      <article key={item.title}><time>{item.date}</time><div><h3>{item.title}</h3><p className="role">{item.role}</p><p className="experience-summary">{item.summary}</p><details className="experience-details">
        <summary aria-label={`${item.title}的工作详情`}><span className="when-closed">查看详情</span><span className="when-open">收起详情</span><span className="experience-chevron" aria-hidden="true">⌄</span></summary>
        <ul className="experience-highlights">{item.highlights.map(highlight =>
        <li key={highlight}>{highlight}</li>,
      )}</ul></details></div></article>,
    )}</div></section>
    <section id="education"><p className="kicker">EDUCATION</p><h2>教育背景与校园经历</h2><div className="timeline">{education.map(item =>
      <article key={item.title}><time>{item.date}</time><div><h3>{item.title}</h3><p className="role">{item.role}</p><ul className="education-highlights">{item.highlights.map(highlight =>
        <li key={highlight.label}><strong>{highlight.label}</strong><p>{highlight.content}</p></li>,
      )}</ul></div></article>,
    )}</div></section>
    <Contact />
  </>;
}
