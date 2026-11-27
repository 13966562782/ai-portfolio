import { useEffect, lazy, Suspense } from 'react';
import { Link, useParams } from 'react-router-dom';
import projects from '../data/projects.json';
import { profile } from '../data/profile';
import NotFound from './NotFound';

const demos = {
  hospital: lazy(() => import('../demos/hospital')),
  herbs: lazy(() => import('../demos/herbs')),
  commerce: lazy(() => import('../demos/commerce')),
  enterprise: lazy(() => import('../demos/enterprise')),
  research: lazy(() => import('../demos/research')),
};

export default function DemoPage() {
  const { projectId } = useParams();
  const project = projects.find(item => item.flow === projectId);
  const Demo = projectId && Object.hasOwn(demos, projectId) ? demos[projectId as keyof typeof demos] : undefined;
  useEffect(() => { document.title = `${project?.title || '页面未找到'} · ${profile.name}`; }, [project]);
  if (!project || !Demo) return <NotFound />;
  return <section className="demo-page">
    <Link className="secondary" to="/#projects">← 返回项目作品</Link>
    <p className="kicker">{project.category} · PROJECT DEMO</p><h1>{project.title}</h1><p className="intro">{project.summary}</p>
    <Suspense fallback={<p role="status">正在加载…</p>}><Demo /></Suspense>
  </section>;
}
