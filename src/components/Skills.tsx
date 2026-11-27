import skills from '../data/skills.json';

export default function Skills() {
  return <section id="skills" aria-labelledby="skills-title">
    <div className="skills-heading">
      <div><p className="kicker">CORE SKILLS</p><h2 id="skills-title">核心技能</h2></div>
      <div className="skills-caption">
        <p>基于 Python 开发 Agent、RAG 与知识图谱应用，服务医疗、电商及企业知识场景。</p>
        <p>具备从需求分析到部署交付的实践经验，通过效果评测与安全治理，持续提升回答质量和应用可靠性。</p>
      </div>
    </div>
    <div className="skill-grid">
      {skills.map(({ title, tags, detail }, index) => <details className="skill-card" key={title}>
        <summary className="skill-title"><span className="skill-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><span className="skill-preview">{tags.join(' / ')}</span><span className="skill-toggle" aria-hidden="true" /></summary>
        <div className="skill-content">
          <p className="skill-description">{detail}</p>
        </div>
      </details>)}
    </div>
  </section>;
}
