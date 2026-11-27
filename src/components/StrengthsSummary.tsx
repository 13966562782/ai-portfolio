import { professionalStrengths } from '../data/profile';

export default function StrengthsSummary() {
  return <div className="strengths-summary" role="region" aria-labelledby="strengths-title">
    <h3 id="strengths-title">核心优势</h3>
    <ul>{professionalStrengths.map(item => <li key={item.title}>
      <div className="strength-summary-title"><strong>{item.title}</strong><span aria-hidden="true">·</span><b>{item.business}</b></div>
      <span>{item.description}</span>
    </li>)}</ul>
  </div>;
}
