'use client';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { SocialIcons } from './SocialLinks';
import BrandMark from './BrandMark';
const links = [['Venture Studio','/venture'],['Engineering Studio','/engineering'],['Projects','/projects'],['Audits','/audits'],['About Us','/about']];
const mobileLinks = [['Home', '/'], ...links];

export default function Header({active='/'}:{active?:string}) {
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    const update = () => header.current?.classList.toggle('is-scrolled', window.scrollY > 12);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <header ref={header} className="site-header"><div className="header-inner"><BrandMark /><nav aria-label="Main navigation" className="desktop-nav">{links.map(([label,href])=><Link prefetch={false} key={label} aria-current={active===href?'page':undefined} href={href}>{label}</Link>)}</nav><SocialIcons/><a className="button button-outline header-cta" href="mailto:info@ethernal.tech">Get in touch</a><details className="nav-fold">
      <summary aria-label="Menu">☰</summary>
      <nav aria-label="Mobile navigation">{mobileLinks.map(([label,href])=><Link prefetch={false} key={label} aria-current={active===href?'page':undefined} href={href} onClick={e=>e.currentTarget.closest('details')?.removeAttribute('open')}>{label}</Link>)}<SocialIcons/></nav>
    </details></div></header>; }
