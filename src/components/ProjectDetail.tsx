import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '../types';

export function Tags({ tags }: { tags: string[] }) {
  return <div className="tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>;
}

export default function ProjectDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    const trigger = document.activeElement as HTMLElement | null;
    dialog.showModal();
    return () => { dialog.close(); trigger?.focus(); };
  }, []);

  return <dialog id="detail" ref={ref} aria-labelledby="detail-title" onCancel={event => { event.preventDefault(); onClose(); }} onClick={event => {
    if (event.target !== event.currentTarget) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
  }}>
    <div className="dialog-top"><p className="kicker">{project.category} · {project.date}</p><button className="secondary" aria-label="关闭项目详情" onClick={onClose}>关闭</button></div>
    <h2 id="detail-title">{project.title}</h2>
    <div id="detail-body">
      <p>{project.summary}</p><Tags tags={project.tags} />
      <h3>业务流程</h3><img className="project-flow" src={`/flows/${project.flow}.svg`} alt={`${project.title}业务流程图`} />
      <h3>项目职责</h3><ul>{project.work.map(item => <li key={item}>{item}</li>)}</ul>
      <h3>交付与评测</h3><ul>{project.results.map(item => <li key={item}>{item}</li>)}</ul>
      <Link className="primary" to={`/demos/${project.flow}`}>体验 Demo</Link>
    </div>
  </dialog>;
}
