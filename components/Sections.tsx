import Image from 'next/image';
import ProjectLogo from './ProjectLogo';
import { projects } from './projects';
import ExpertiseArt from './ExpertiseArt';

const expertise = [
 {n:'01',title:'Distributed Systems',desc:'Designing resilient architectures, distributed platforms and high-performance infrastructure.'},
 {n:'02',title:'Artificial Intelligence',desc:'AI security, model fine-tuning and agents that work with your data and tools.'},
 {n:'03',title:'Blockchain Engineering',desc:'Protocol engineering, interoperability, execution environments and smart contracts.'},
 {n:'04',title:'Security & Audits',desc:'Independent security reviews, protocol and smart contract audits, and architecture assessments.'},
];
export function Expertise(){return <section className="content-section section-wrap" id="expertise"><div className="section-heading"><div><p className="eyebrow">Our expertise</p><h2>One team. <span>Two studios.</span></h2></div><p className="section-intro">The same engineers who build our ventures work alongside our partners. Both studios draw on four areas of expertise.</p></div><div className="expertise-grid">{expertise.map((x,i)=><article className="expertise-item" key={x.n}><ExpertiseArt index={i}/><h3>{x.title}</h3><p>{x.desc}</p></article>)}</div></section>}
export function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="section-wrap">
        <div className="section-heading projects-heading">
          <div>
            <p className="eyebrow">Selected projects</p>
            <h2>Real systems.<br/><span>Real impact.</span></h2>
          </div>
          <a className="button button-outline browse-projects" href="/projects">View All Projects →</a>
        </div>
        <div className="project-grid">
          {projects.slice(0, 3).map(p => (
            <a key={p.name} className="project-card" href={p.url} target="_blank"
              rel="noopener noreferrer" aria-label={p.name + ' (opens in a new tab)'}>
              <div className="project-topline">
                <span>{p.studio}</span><span className="project-arrow" aria-hidden="true">↗</span>
              </div>
              <div className="featured-title"><div><h3>{p.name}</h3><span className="project-area">{p.area}</span></div><ProjectLogo file={p.logo}/></div>
              <div className="challenge"><h4>The Challenge</h4><p>{p.challenge}</p></div>
              <div><h4>The Solution</h4><p>{p.solution}</p></div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Team(){return <section className="team-section section-wrap about-click" id="team"><div><p className="eyebrow">The people behind the work</p><h2>University professors,<br/><span>engineers and problem solvers.</span></h2><p className="section-intro">At Ethernal, we combine academic research with years of industry experience to solve complex technological challenges. Our expertise spans critical infrastructure, artificial intelligence, distributed systems, blockchain and security.</p><a className="about-more" href="/about#people">Meet our people ↗</a></div><figure className="team-photo"><Image src="/images/team-event.webp" alt="Members of the Ethernal team at a demo day event" width={1536} height={2048} sizes="(max-width: 640px) 100vw, 45vw" unoptimized /></figure></section>}
export function Contact(){return <section className="contact-section section-wrap" id="contact"><p className="eyebrow">Have a complex challenge?</p><div className="contact-row"><h2>Give us<br/><span>the hard part.</span></h2><a className="button button-primary" href="mailto:info@ethernal.tech">Start a conversation <span aria-hidden="true">↗</span></a></div></section>}
