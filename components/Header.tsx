import BrandMark from './BrandMark';
const links = [['Expertise','#expertise'],['Projects','#projects'],['About','#about'],['Insights','#insights'],['Careers','#careers']];
export default function Header() { return <header className="site-header"><div className="header-inner"><BrandMark /><nav aria-label="Main navigation" className="desktop-nav">{links.map(([label,href])=><a key={label} href={href}>{label}</a>)}</nav><a className="button button-outline header-cta" href="#contact">Get in touch</a><a className="mobile-contact" href="#contact">Contact</a></div></header>; }
