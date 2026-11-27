import { useState } from 'react';
import { Link } from 'react-router-dom';
import projects from '../data/projects.json';
import type { Project } from '../types';
import ProjectDetail from './ProjectDetail';
import ProjectFlow from './ProjectFlow';

const categories = ['全部', ...new Set(projects.map(project => project.category))];

export default function Projects() {
  const [category, setCategory] = useState('全部');
  const [selected, setSelected] = useState<Project | null>(null);
  const [flowProject, setFlowProject] = useState<Project | null>(null);
  const visible = category === '全部' ? projects : projects.filter(project => project.category === category);
  return <section id="projects">
    <div className="section-head"><div><p className="kicker">SELECTED WORK</p><h2>项目作品</h2></div>
      <div id="filters" role="group" aria-label="项目分类">{categories.map(label =>
        <button key={label} type="button" className="toggle" aria-pressed={category === label} onClick={() => setCategory(label)}>{label}</button>,
      )}</div>
    </div>
    <div id="projects-grid" className="project-list">{visible.map(project => <article className="card" key={project.flow}>
      <div className="project-meta"><p className="kicker">{project.category}</p><span>{project.date}</span></div>
      <h3>{project.title}</h3><p className="project-affiliation">{project.organization} · {project.role}</p>
      <p>{project.overview}</p><p className="metric">{project.metric}</p>
      <div className="project-actions"><button className="secondary" type="button" aria-label={`查看项目详情：${project.title}`} onClick={() => setSelected(project)}>查看项目详情</button>
        <button className="secondary" type="button" aria-label={`查看流程图：${project.title}`} onClick={() => setFlowProject(project)}>查看流程图</button>
        <Link className="secondary" to={`/demos/${project.flow}`} aria-label={`体验 Demo：${project.title}`}>体验 Demo</Link></div>
    </article>)}</div>
    {selected && <ProjectDetail project={selected} onClose={() => setSelected(null)} />}
    {flowProject && <ProjectFlow project={flowProject} onClose={() => setFlowProject(null)} />}
  </section>;
}
