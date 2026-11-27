import { useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { navigation, profile } from '../data/profile';
import ThemeToggle from './ThemeToggle';

export default function Layout() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return <>
    <a className="skip" href="#main">跳到主要内容</a>
    <header><nav className="wrap" aria-label="主导航">
      <Link className="brand" to="/">
        <svg className="brand-mark" viewBox="0 0 48 40" fill="none" aria-hidden="true">
          <path d="M11 2H37L46 11V29L37 38H11L2 29V11Z" fill="currentColor" fillOpacity=".07" stroke="currentColor" strokeWidth="1.5" />
          <g stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
            <path d="M8 14L11 26L14 19L17 26L20 14" />
            <path d="M23 14L27 20L31 14M27 20V26" />
            <path d="M41 14H36L34 16V24L36 26H41" />
          </g>
          <path d="M18 32H30" stroke="currentColor" strokeWidth="1.5" opacity=".45" />
        </svg>
        {profile.name}
      </Link>
      <div>{navigation.map(([id, label]) => <Link key={id} to={`/#${id}`}>{label}</Link>)}<ThemeToggle /></div>
    </nav></header>
    <main id="main" className="wrap"><Outlet /></main>
    <footer className="wrap">{profile.name} · AI 开发作品集</footer>
  </>;
}
