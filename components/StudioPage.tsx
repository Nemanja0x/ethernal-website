import Footer from '@/components/Footer';
import Header from './Header';
import StudioReveal from './StudioReveal';
import Image from 'next/image';
import type { ReactNode } from 'react';

export function Email({label}:{label:string}) {
  return <a className="button button-outline" href={'mailto:info@ethernal.tech?subject='+encodeURIComponent(label)}>{label} <span className="action-icon" aria-hidden="true"></span></a>
}

export function Block({id,label,title,children}:{id?:string,label:string,title:string,children:ReactNode}) {
  return <section id={id} className="section-wrap chapter chapter-split">
    <p className="eyebrow">{label}</p>
    <h2>{title}</h2>
    <div>{children}</div>
  </section>
}

type Stage = {
  name: string;
  description: string;
  icon: ReactNode;
};

export function ProcessSteps({ stages }: { stages: readonly Stage[] }) {
  return (
    <ol role="list">
      {stages.map(({ name, description, icon }) => (
        <li key={name}>
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
            {icon}
          </svg>
          <div>
            <h3>{name}</h3>
            <p>{description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function StudioPage({venture=false,children}:{venture?:boolean,children:ReactNode}) {
  const studio=venture?'venture':'engineering';
  return <main className="detail" data-studio={studio}>
    <Header active={'/'+studio}/>
    <section className="hero section-wrap">
      <StudioReveal/>
      <div className="hero-copy">
        <p className="eyebrow">{venture?'Venture':'Engineering'} Studio</p>
        <h1>{venture?'We Build Companies.':'Give Us'}<br/><span>{venture?'Together.':'the Hard Part.'}</span></h1>
        <p className="hero-description">{venture?
          'We turn our own ideas into technology companies and join other founders as technical co-founders to build theirs.':
          'We design, build and audit distributed systems, AI applications and blockchain protocols. Bring us the part your team is still trying to solve.'}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#contact">{venture ? 'Partner with us' : 'Discuss a project'} <span className="action-icon" aria-hidden="true"></span></a>
        </div>
      </div>
      <div className="visual-card feature-photo">
        <Image src={'/images/'+studio+'.jpg'} alt={venture?'Product sketches on a glass wall during a workshop':'Fiber optic connections in a server rack'} fill priority sizes="(max-width: 640px) 95vw, 45vw"/>
      </div>
    </section>
    {children}
    <section id="contact" className="studios">
      {venture ? (
        <div className="section-wrap closing">
          <p className="eyebrow">Get in touch</p>
          <h2>Let’s build together.</h2>
          <div>{['Pitch your idea','Invest in our ventures','Become a partner'].map(label=><Email key={label} label={label}/>)}</div>
        </div>
      ) : (
        <div className="section-wrap closing contact-row">
          <hgroup>
            <p className="eyebrow">Get in touch</p>
            <h2>What’s the hard part?</h2>
          </hgroup>
          <Email label="Discuss a project"/>
        </div>
      )}
    </section>
    <Footer/>
  </main>
}
