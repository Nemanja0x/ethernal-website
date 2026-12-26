import StudioPage from '@/components/StudioPage';
import ExpertiseArt from '@/components/ExpertiseArt';

export const metadata = { title: 'Engineering Studio | Ethernal' };

const expertise = [
  {
    title: 'Distributed Systems',
    skills: ['High-performance computing', 'Real-time data processing',
      'Fault tolerance and high availability', 'Mission-critical infrastructure']
  },
  {
    title: 'Artificial Intelligence',
    skills: ['AI security', 'Model fine-tuning', 'AI agents and multi-agent systems',
      'Enterprise AI integration']
  },
  {
    title: 'Blockchain Engineering',
    skills: ['Layer 1 and Layer 2 infrastructure', 'Consensus and execution engines',
      'Cross-chain interoperability', 'Smart contracts and payments']
  },
  {
    title: 'Security & Audits',
    skills: ['Protocol and smart contract audits', 'AI security assessments',
      'Architecture reviews', 'Threat modeling']
  }
];

const stages = [
  {
    name: 'Understand',
    description: 'Define the problem, constraints and success criteria.',
    icon: <><path d="M5 3h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-6 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M7 8h10M7 12h6"/></>
  },
  {
    name: 'Design',
    description: 'Develop the architecture and validate critical technical decisions.',
    icon: <><rect x="8" y="2" width="8" height="6" rx="1"/><rect x="2" y="16" width="7" height="6" rx="1"/><rect x="15" y="16" width="7" height="6" rx="1"/><path d="M12 8v4M5.5 16v-4h13v4"/></>
  },
  {
    name: 'Build',
    description: 'Engineer and integrate the system with your existing infrastructure.',
    icon: <path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18"/>
  },
  {
    name: 'Verify',
    description: 'Test security, performance and resilience under real-world conditions.',
    icon: <path d="m12 2 8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5l8-3Zm-4 9.5 3 3 5-6"/>
  }
];

export default function Engineering() {
  return <StudioPage>
    <section id="services" className="section-wrap chapter engineering-expertise" aria-labelledby="engineering-heading">
      <p className="eyebrow">Our Expertise</p>
      <h2 id="engineering-heading">What We Engineer</h2>
      <div className="engineering-areas">
        {expertise.map(({title, skills}, index) => (
          <article key={title} className="expertise-item">
            <ExpertiseArt index={index}/>
            <h3>{title}</h3>
            <ul role="list">{skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
          </article>
        ))}
      </div>
      <a className="button button-outline" href="/projects#engineering">Explore engineering projects <span className="action-icon" aria-hidden="true"></span></a>
    </section>
    <section className="section-wrap chapter delivery-process" id="how-we-deliver" aria-labelledby="delivery-heading">
      <p className="eyebrow">Working Together</p>
      <h2 id="delivery-heading">How We Deliver</h2>
      <ol role="list">
        {stages.map(({name, description, icon}) => (
          <li key={name}>
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{icon}</svg>
            <div><h3>{name}</h3><p>{description}</p></div>
          </li>
        ))}
      </ol>
    </section>
    <section className="section-wrap chapter engineering-audit" id="security" aria-labelledby="security-heading">
      <div>
        <p className="eyebrow">Independent Security Reviews</p>
        <h2 id="security-heading">Security &amp; Audits</h2>
        <p>We find security flaws in your architecture and code.</p>
        <div className="review-actions">
          <a className="button button-outline" href="/audits">Explore audits <span className="action-icon" aria-hidden="true"></span></a>
        </div>
      </div>
      <div className="audit-art" aria-hidden="true"/>
    </section>
  </StudioPage>;
}
