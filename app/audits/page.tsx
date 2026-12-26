import Footer from '@/components/Footer';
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
  const count = organizations.reduce((sum, org) => sum + org.reviews.length, 0);
  const reviewTotal = count > 10 && count % 10 ? Math.floor(count / 10) * 10 + '+' : count;
  return <main className="audits">
    <Header active="/audits"/>
    <div className="section-wrap">
      <section className="audit-intro">
        <div>
          <p className="eyebrow">Security &amp; Audits</p>
          <h1>Securing<br/><span>Complex Systems.</span></h1>
          <p>We audit blockchain protocols, distributed systems and smart contracts. Our engineers identify vulnerabilities and work with your team to verify fixes.</p>
          <div className="audit-actions"><a className="button button-primary" href="#contact">Request an audit <span className="action-icon" aria-hidden="true"></span></a><a className="button button-outline" href="#reviews">Explore audits <span className="action-icon" aria-hidden="true"></span></a></div>
        </div>
        <div className="audit-art" aria-hidden="true"/>
      </section>
      <dl className="audit-stats">
        <div><dt>Security reviews</dt><dd>{reviewTotal}</dd></div>
        <div><dt>Organizations</dt><dd>{organizations.length}</dd></div>
        <div><dt>Audited project value</dt><dd>$5B</dd></div>
      </dl>
      <section className="audit-expertise">
        <p className="eyebrow">What we audit</p>
        <h2>Our Security Expertise</h2>
        <ul>{expertise.map(area=><li key={area}>{area}</li>)}</ul>
      </section>
      <section id="reviews">
        <p className="eyebrow">Our track record</p>
        <h2>Audit Portfolio</h2>
        <p className="audit-note">These audits were conducted by Ethernal engineers, some in collaboration with Informal Systems.</p>
        <Directory/>
      </section>
    </div>
    <section id="contact" className="studios">
      <div className="section-wrap audit-contact">
        <p className="eyebrow">Get in touch</p>
        <h2>Let’s secure your system.</h2>
        <p>Share your project scope and release timeline with our engineers.</p>
        <a className="button button-primary" href="mailto:info@ethernal.tech?subject=Security%20Audit%20Request">Request an audit <span className="action-icon" aria-hidden="true"></span></a>
      </div>
    </section>
    <Footer/>
  </main>
}
