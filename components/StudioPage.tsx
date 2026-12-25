import { ConnectLinks } from '@/components/SocialLinks';
import Header from './Header';
import StudioReveal from './StudioReveal';
import Image from 'next/image';
import type { ReactNode } from 'react';

export function Email({label}:{label:string}) {
  return <a className="button button-outline" href={'mailto:info@ethernal.tech?subject='+encodeURIComponent(label)}>{label} ↗</a>
}

export function Block({id,label,title,children}:{id?:string,label:string,title:string,children:ReactNode}) {
  return <section id={id} className="section-wrap chapter">
    <div><p className="eyebrow">{label}</p><h2>{title}</h2></div>
    <div>{children}</div>
  </section>
}

export function List({rows}:{rows:string[][]}) {
  return <ol>{rows.map(([name,desc],i)=><li key={name}><small>0{i+1}</small><div><h3>{name}</h3><p>{desc}</p></div></li>)}</ol>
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
          'We start technology companies from our own ideas and join founders as technical co-founders. Together, we test the idea, build the product and grow the team.':
          'We design, build and audit distributed systems, AI applications and blockchain protocols. Bring us the part your team is still trying to solve.'}</p>
        <div className="hero-actions">
          <a className="button button-primary" href={venture?'#ventures':'#services'}>{venture?'Explore Our Ventures':'Explore Expertise'} ↓</a>
          <a className="button button-outline" href="#contact">{venture?'Partner With Us':'Discuss a Project'} ↗</a>
        </div>
      </div>
      <div className="visual-card feature-photo">
        <Image src={'/images/'+studio+'.jpg'} alt={venture?'Product sketches on a glass wall during a workshop':'Fiber optic connections in a server rack'} fill priority sizes="(max-width: 640px) 95vw, 45vw"/>
      </div>
    </section>
    {children}
    <section id="contact" className="studios"><div className="section-wrap closing">
      <p className="eyebrow">Get in touch</p>
      <h2>{venture?'Let’s Build Together.':'What’s the hard part?'}</h2>
      <div>{(venture?['Pitch Your Idea','Invest in Our Ventures','Become a Partner']:['Discuss a Project','Request an Audit']).map(label=><Email key={label} label={label}/>)}</div>
    </div></section>
    <footer className="section-wrap quiet-section"><a href="/">← Ethernal</a><a href={venture?'/engineering':'/venture'}>{venture?'Engineering':'Venture'} Studio →</a><ConnectLinks/></footer>
  </main>
}
