import { Link } from 'react-router-dom';

export default function NotFound() {
  return <section className="demo-page"><p className="kicker">404</p><h1>页面未找到</h1><p>这个页面不存在，请返回项目列表。</p><Link className="primary" to="/#projects">返回项目</Link></section>;
}
