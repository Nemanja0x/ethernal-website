import Link from 'next/link';
import { metadataFor } from '@/app/seo';
import StudioPage, { ProcessSteps } from '@/components/StudioPage';
import ExpertiseItems from '@/components/Expertise';

export const metadata = metadataFor('/engineering');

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
        <ExpertiseItems detailed />
      </div>
      <Link prefetch={false} className="button button-outline" href="/projects#engineering">Explore engineering projects <span className="action-icon" aria-hidden="true"></span></Link>
    </section>
    <section className="section-wrap chapter delivery-process" id="how-we-deliver" aria-labelledby="delivery-heading">
      <p className="eyebrow">Working Together</p>
      <h2 id="delivery-heading">How We Deliver</h2>
      <ProcessSteps stages={stages} />
    </section>
    <section className="section-wrap chapter engineering-audit" id="security" aria-labelledby="security-heading">
      <div>
        <p className="eyebrow">Independent Security Reviews</p>
        <h2 id="security-heading">Security &amp; Audits</h2>
        <p>We find security flaws in your architecture and code.</p>
        <div className="review-actions">
          <Link prefetch={false} className="button button-outline" href="/audits">Explore audits <span className="action-icon" aria-hidden="true"></span></Link>
        </div>
      </div>
      <div className="audit-art" aria-hidden="true"/>
    </section>
  </StudioPage>;
}
