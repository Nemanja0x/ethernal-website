'use client';
import BrandMark from './BrandMark';
const links = [['Venture Studio','/venture'],['Engineering Studio','/engineering'],['Expertise','/#expertise'],['Projects','/#projects'],['About Us','/about'],['Insights','/#insights']];
export default function Header({active=''}:{active?:string}) { return <header className="site-header"><div className="header-inner"><BrandMark /><nav aria-label="Main navigation" className="desktop-nav">{links.map(([label,href])=><a key={label} aria-current={active===href?'page':undefined} href={href}>{label}</a>)}</nav><a className="button button-outline header-cta" href={active==='/about'?'/#contact':'#contact'}>Get in touch</a><details className="nav-fold">
      <summary aria-label="Menu">☰</summary>
      <nav aria-label="Mobile navigation">{links.map(([label,href])=><a key={label} aria-current={active===href?'page':undefined} href={href} onClick={e=>e.currentTarget.closest('details')?.removeAttribute('open')}>{label}</a>)}</nav>
    </details></div></header>; }
