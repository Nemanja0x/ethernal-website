import { ConnectLinks } from '@/components/SocialLinks';
import Header from '@/components/Header';
import Directory from './Directory';
import organizations from './reviews.json';

export const metadata = {
  title: 'Security & Audits | Ethernal',
  description: 'Explore security reviews by Ethernal engineers, from consensus protocols and smart contracts to cross-chain bridges.'
};

const expertise = ['Blockchain Protocols', 'Consensus Mechanisms', 'Smart Contracts', 'Cross-Chain Bridges',
  'DeFi Protocols', 'Zero-Knowledge Systems', 'Distributed Systems', 'Wallet Infrastructure'];

export default function Audits() {
  return <main className="audits">
    <Header active="/audits"/>
    <div className="section-wrap">
      <section className="audit-intro">
        <div>
          <p className="eyebrow">Security &amp; Audits</p>
          <h1>Securing<br/><span>Complex Systems.</span></h1>
          <p>We audit blockchain protocols, distributed systems and smart contracts. Our engineers identify vulnerabilities and work with your team to verify fixes.</p>
          <a className="button button-outline" href="#reviews">Explore audits ↓</a>
        </div>
        <div className="audit-art" aria-hidden="true"/>
      </section>
      <dl className="audit-stats">
        <div><dt>Security reviews</dt><dd>80+</dd></div>
        <div><dt>Organizations</dt><dd>{organizations.length}</dd></div>
        <div><dt>Audited project value</dt><dd>$5B</dd></div>
      </dl>
      <section className="audit-expertise">
        <h2>Our Security Expertise</h2>
        <ul>{expertise.map(area=><li key={area}>{area}</li>)}</ul>
      </section>
      <section id="reviews">
        <h2>Audit Portfolio</h2>
        <p className="audit-note">These audits were conducted by Ethernal engineers, some in collaboration with Informal Systems.</p>
        <Directory/>
      </section>
      <section id="contact" className="audit-contact">
        <h2>Let’s Secure Your System.</h2>
        <p>Share your project scope and release timeline with our engineers.</p>
        <a className="button button-primary" href="mailto:info@ethernal.tech?subject=Security%20Audit%20Request">Request a Security Audit ↗</a>
      </section>
      <footer className="quiet-section"><a href="/">← Ethernal</a><a href="/engineering">Engineering Studio →</a><ConnectLinks/></footer>
    </div>
  </main>
}
