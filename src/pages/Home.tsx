import { useEffect } from 'react';
import { education, experiences, profile } from '../data/profile';
import skills from '../data/skills.json';
import WorkflowDemo from '../components/WorkflowDemo';
import Projects from '../components/Projects';
import Contact from '../components/Contact';

export default function Home() {
  useEffect(() => { document.title = `${profile.name} · AI 开发作品集`; }, []);
  return <>
    <section className="hero"><div><p className="kicker"><i /> {profile.tagline}</p><h1>{profile.name}</h1><h2>{profile.role}</h2><p className="intro">{profile.intro}</p>
      <div className="actions"><a className="primary" href="#projects">浏览项目</a><a className="secondary" href="#experience">查看履历 ↗</a></div>
    </div><WorkflowDemo /></section>
    <Projects />
    <section id="experience"><p className="kicker">EXPERIENCE</p><h2>工作经历</h2><div className="timeline">{experiences.map(item =>
      <article key={item.title}><time>{item.date}</time><div><h3>{item.title}</h3><p className="role">{item.role}</p><p>{item.description}</p></div></article>,
    )}</div></section>
    <section id="education"><p className="kicker">EDUCATION</p><h2>教育经历</h2><div className="timeline">{education.map(item =>
      <article key={item.title}><time>{item.date}</time><div><h3>{item.title}</h3><p className="role">{item.role}</p><p>{item.description}</p></div></article>,
    )}</div></section>
    <section id="skills"><p className="kicker">TOOLKIT</p><h2>核心技能</h2><div className="skill-grid">{skills.map(([title, detail]) => <details key={title}><summary>{title}</summary><p>{detail}</p></details>)}</div></section>
    <Contact />
  </>;
}
