import { useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { navigation, profile } from '../data/profile';

export default function Layout() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return <>
    <a className="skip" href="#main">跳到主要内容</a>
    <header><nav className="wrap" aria-label="主导航">
      <Link className="brand" to="/"><span> W </span> {profile.name}</Link>
      <div>{navigation.map(([id, label]) => <Link key={id} to={`/#${id}`}>{label}</Link>)}</div>
    </nav></header>
    <main id="main" className="wrap"><Outlet /></main>
    <footer className="wrap">{profile.name} · AI 开发作品集</footer>
  </>;
}
