import Image from 'next/image';
import ProjectLogo from './ProjectLogo';
import { projects } from './projects';
import ExpertiseArt from './ExpertiseArt';

const expertise = [
 {n:'01',title:'Distributed Systems',desc:'Resilient architectures, distributed platforms and high-performance infrastructure.'},
 {n:'02',title:'Artificial Intelligence',desc:'AI security, model fine-tuning and intelligent agents.'},
 {n:'03',title:'Blockchain Engineering',desc:'Protocol engineering, interoperability, execution environments and smart contracts.'},
 {n:'04',title:'Security & Audits',desc:'Security assessments, protocol and smart contract audits.'},
];
export function Expertise(){return <section className="content-section section-wrap" id="expertise"><div className="section-heading"><div><p className="eyebrow">What we do</p><h2>Our <span>Expertise</span></h2></div><p className="section-intro">The same engineers who build our ventures work alongside our partners.</p></div><div className="expertise-grid">{expertise.map((x,i)=><article className="expertise-item" key={x.n}><ExpertiseArt index={i}/><h3>{x.title}</h3><p>{x.desc}</p></article>)}</div><a className="expertise-link" href="/engineering#services">Explore our expertise <span className="action-icon" aria-hidden="true"></span></a></section>}
const featuredSummaries: Record<string, string> = {
  "Skyline": "Connecting fragmented networks to enable seamless movement of digital assets.",
  "AI Defender": "Using artificial intelligence to detect threats and uncover coordinated attacks.",
  "Project Mandala": "Simplifying cross-border payments through automated compliance verification.",
};

export function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="section-wrap">
        <div className="section-heading projects-heading">
          <div>
            <p className="eyebrow">Selected projects</p>
            <h2>Real systems. <span>Real impact.</span></h2>
          </div>
          <a className="button button-outline browse-projects" href="/projects">View all projects <span className="action-icon" aria-hidden="true"></span></a>
        </div>
        <div className="project-grid">
          {projects.slice(0, 3).map(p => (
            <a key={p.name} className="project-card" href={p.url} target="_blank"
              rel="noopener noreferrer" aria-label={p.name + ' (opens in a new tab)'}>
              <div className="project-topline">
                <span>{p.studio}</span><span className="project-arrow action-icon" aria-hidden="true"></span>
              </div>
              <div className="featured-title"><div><h3>{p.name}</h3><span className="project-area">{p.area}</span></div><ProjectLogo file={p.logo}/></div>
              <p className="featured-summary">{featuredSummaries[p.name] ?? p.solution}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Team(){return <section className="team-section section-wrap about-click" id="team"><div><p className="eyebrow">The people behind the work</p><h2>University professors,<br/><span>engineers and problem solvers.</span></h2><p className="section-intro">Our team brings together academic research and decades of experience engineering mission-critical systems.</p><a className="about-more" href="/about#people">Meet our people <span className="action-icon" aria-hidden="true"></span></a></div><figure className="team-photo"><Image src="/images/team-event.webp" alt="Members of the Ethernal team at a demo day event" width={1536} height={2048} sizes="(max-width: 640px) 100vw, 45vw" unoptimized /></figure></section>}
export function Contact(){return <section className="contact-section section-wrap" id="contact"><p className="eyebrow">Have a complex challenge?</p><div className="contact-row"><h2>Give us<br/><span>the hard part.</span></h2><a className="button button-primary" href="mailto:info@ethernal.tech">Start a conversation <span className="action-icon" aria-hidden="true"></span></a></div></section>}
