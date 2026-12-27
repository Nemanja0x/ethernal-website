import Link from 'next/link';
import Image from 'next/image';
import ProjectLogo from './ProjectLogo';
import { featuredProjects } from './projects';
import ExpertiseItems from './Expertise';

export function Expertise() {
  return (
    <section className="content-section section-wrap" id="expertise">
      <p className="eyebrow">What we do</p>
      <div className="section-heading">
        <div><h2>Our <span>Expertise</span></h2></div>
        <p className="section-intro">The same engineers who build our ventures work alongside our partners.</p>
      </div>
      <div className="expertise-grid">
        <ExpertiseItems />
      </div>
      <Link prefetch={false} className="expertise-link" href="/engineering#services">
        Explore our expertise <span className="action-icon" aria-hidden="true"></span>
      </Link>
    </section>
  );
}

export function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="section-wrap">
        <p className="eyebrow">Selected projects</p>
        <div className="section-heading projects-heading">
          <div>
            <h2>Real systems. <span>Real impact.</span></h2>
          </div>
          <Link prefetch={false} className="button button-outline browse-projects" href="/projects">View all projects <span className="action-icon" aria-hidden="true"></span></Link>
        </div>
        <div className="project-grid">
          {featuredProjects.map(p => (
            <a key={p.name} className="project-card" href={p.url} target="_blank"
              rel="noopener noreferrer" aria-label={p.name + ' (opens in a new tab)'}>
              <div className="project-topline">
                <span>{p.studio}</span><span className="project-arrow action-icon" aria-hidden="true"></span>
              </div>
              <div className="featured-title"><div><h3>{p.name}</h3><span className="project-area">{p.area}</span></div><ProjectLogo file={p.logo}/></div>
              <p className="featured-summary">{p.summary}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Team(){return <section className="team-section section-wrap about-click" id="team"><div><p className="eyebrow">The people behind the work</p><h2>University professors,<br/><span>engineers and problem solvers.</span></h2><p className="section-intro">Our team brings together academic research and decades of experience engineering mission-critical systems.</p><Link prefetch={false} className="about-more" href="/about#people">Meet our people <span className="action-icon" aria-hidden="true"></span></Link></div><figure className="team-photo"><Image src="/images/team-event.webp" alt="Members of the Ethernal team at a demo day event" width={1536} height={2048} sizes="(max-width: 640px) 100vw, 45vw" /></figure></section>}
export function Contact(){return <section className="contact-section section-wrap" id="contact"><p className="eyebrow">Have a complex challenge?</p><div className="contact-row"><h2>Give us<br/><span>the hard part.</span></h2><a className="button button-primary" href="mailto:info@ethernal.tech">Start a conversation <span className="action-icon" aria-hidden="true"></span></a></div></section>}
