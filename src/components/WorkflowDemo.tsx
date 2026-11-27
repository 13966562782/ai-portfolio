import { useState } from 'react';
import demoCases from '../data/demoCases.json';

export default function WorkflowDemo() {
  const [caseId, setCaseId] = useState<keyof typeof demoCases>('knowledge');
  const [step, setStep] = useState(0);
  const { query, steps } = demoCases[caseId];
  const activeNode = ['query', 'router', caseId, caseId][step];

  function selectNode(node: string) {
    if (node === 'query') setStep(0);
    else if (node === 'router') setStep(1);
    else { setCaseId(node as keyof typeof demoCases); setStep(2); }
  }
  const node = (id: string, label: string) => <button type="button" data-node={id} aria-pressed={activeNode === id} onClick={() => selectNode(id)}>{label}</button>;

  return <div className="pipeline">
    <div className="pipeline-head"><span>工作流演示</span><span className="tiny">点击节点体验示例</span></div>
    <div className="route-art" role="group" aria-label="工作流节点">
      {node('query', 'Query')}{node('router', 'Router')}
      <div>{node('knowledge', '检索证据')}{node('order', '业务工具')}</div>
    </div>
    <p id="demo-query">示例提问 · {query}</p>
    <div aria-live="polite"><p id="step-title">{step + 1} / 4　{steps[step][0]}</p><p id="step-desc">{steps[step][1]}</p></div>
    <div id="steps" role="group" aria-label="演示步骤">{steps.map(([title], index) =>
      <button className="toggle" type="button" key={title} aria-pressed={step === index} onClick={() => setStep(index)}>{title}</button>,
    )}</div>
    <button id="demo-next" className="secondary" type="button" onClick={() => setStep((step + 1) % 4)}>{step === 3 ? '重新演示 ↺' : '下一步 →'}</button>
  </div>;
}
