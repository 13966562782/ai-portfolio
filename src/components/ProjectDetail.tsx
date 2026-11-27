import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '../types';
import ProjectFlow from './ProjectFlow';

export function Tags({ tags }: { tags: string[] }) {
  return <div className="tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>;
}

export default function ProjectDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [showFlow, setShowFlow] = useState(false);
  useEffect(() => {
    const dialog = ref.current!;
    const trigger = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    return () => { dialog.close(); document.body.style.overflow = previousOverflow; trigger?.focus(); };
  }, []);

  return <><dialog id="detail" ref={ref} aria-labelledby="detail-title" onCancel={event => { event.preventDefault(); onClose(); }} onClick={event => {
    if (event.target !== event.currentTarget) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
  }}>
    <div className="dialog-top"><p className="kicker">{project.category} · {project.date}</p><button className="secondary" aria-label="关闭项目详情" onClick={onClose}>关闭</button></div>
    <div id="detail-body">
      <h2 id="detail-title">{project.title}</h2>
      <p className="detail-affiliation">{project.organization} · {project.role}</p>
      <p className="detail-summary">{project.summary}</p><Tags tags={project.tags} />
      <div className="detail-columns">
        <div><h3>项目职责</h3><ul>{project.work.map(item => <li key={item}>{item}</li>)}</ul></div>
        <div><h3>交付与评测</h3><p className="detail-metric">{project.metric}</p><ul>{project.results.map(item => <li key={item}>{item}</li>)}</ul></div>
      </div>
    </div>
    <div className="detail-footer">
      <button className="secondary" type="button" aria-label={`查看流程图：${project.title}`} onClick={() => setShowFlow(true)}>查看流程图 <span aria-hidden="true">↗</span></button>
      <Link className="primary" to={`/demos/${project.flow}`}>体验 Demo</Link>
    </div>
  </dialog>{showFlow && <ProjectFlow project={project} onClose={() => setShowFlow(false)} />}</>;
}
