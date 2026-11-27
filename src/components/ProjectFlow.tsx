import { useEffect, useRef } from 'react';
import type { Project } from '../types';

export default function ProjectFlow({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const frameCleanup = useRef<(() => void) | undefined>(undefined);
  useEffect(() => {
    const dialog = ref.current!;
    const trigger = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    return () => {
      frameCleanup.current?.();
      dialog.close();
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, []);

  return <dialog className="flow-dialog" ref={ref} aria-labelledby="flow-title"
    onCancel={event => { event.preventDefault(); onClose(); }}
    onClick={event => {
      if (event.target !== event.currentTarget) return;
      const bounds = event.currentTarget.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
    }}>
    <div className="flow-dialog-header">
      <div><p className="kicker">PROJECT WORKFLOW</p><h2 id="flow-title">{project.title}</h2></div>
      <button type="button" className="secondary" aria-label="关闭流程图" onClick={onClose}>关闭</button>
    </div>
    <iframe className="flow-frame" title={`${project.title}交互流程图`} src={`/flows/${project.flow}.html`} allowFullScreen
      onLoad={event => {
        frameCleanup.current?.();
        const frameWindow = event.currentTarget.contentWindow;
        const handleEscape = (event: KeyboardEvent) => {
          if (event.key === 'Escape' && !event.defaultPrevented) { event.preventDefault(); onClose(); }
        };
        frameWindow?.addEventListener('keydown', handleEscape);
        frameCleanup.current = () => frameWindow?.removeEventListener('keydown', handleEscape);
      }} />
  </dialog>;
}
