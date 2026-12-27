import { metadataFor } from '@/app/seo';
import publications from '@/data/publications.json';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Image from 'next/image';

export const metadata = metadataFor('/about');

const selectedPapers = publications
  .filter(paper => paper.selected)
  .sort((a,b) => a.selected! - b.selected!);
const publicationCount = publications.length >= 100
  ? Math.floor(publications.length / 100) * 100 + '+'
  : String(publications.length);

const founders = [
  { name: "Srđan Vukmirović", role: "CEO",
    bio: "Srđan’s technical expertise and leadership make him a cornerstone of Ethernal. He is a full professor and an expert in distributed systems, cloud computing and artificial intelligence.",
    linkedin: "https://www.linkedin.com/in/srdjan-vukmirovic-a8b2632a/", photo: "/images/founders/srdjan-vukmirovic.webp" },
  { name: "Darko Čapko", role: "COO",
    bio: "Darko brings analytical thinking and operational leadership to Ethernal. He is a full professor specializing in algorithms and artificial intelligence.",
    linkedin: "https://www.linkedin.com/in/darko-%C4%8Dapko-960a1587/", photo: "/images/founders/darko-capko.webp" },
  { name: "Nemanja Nedić", role: "CTO",
    bio: "Nemanja sets Ethernal’s technical direction. He is an assistant professor whose work focuses on distributed systems and blockchain technology.",
    linkedin: "https://www.linkedin.com/in/nemanja-nedic-181831144/", photo: "/images/founders/nemanja-nedic.webp" },
];

export default function AboutPage() {
  return <main className="detail about-page" data-studio="about">
    <Header active="/about"/>
    <section className="section-wrap about-hero"><p className="eyebrow">About Ethernal</p><h1>Built on Knowledge.<br/><span>Driven by Engineering.</span></h1><p className="hero-description">We bring academic research and real-world engineering together to build technology companies and solve complex technological challenges.</p></section>
<section className="section-wrap about-block about-media about-team" id="people"><p className="eyebrow">Who we are</p><div><h2>The Team</h2><p>Our team brings together university professors, researchers and highly skilled senior engineers with extensive experience in designing and building complex systems.</p><p>We combine academic knowledge, scientific research and practical engineering experience to solve complex technological challenges and develop innovative solutions.</p></div><Image alt="Ethernal team members at conferences, presentations and team events" src="/images/team-collage.webp" width={859} height={844} sizes="(max-width: 760px) 95vw, 60vw" /><section className="about-founders" id="founders" aria-labelledby="founders-heading"><h3 id="founders-heading" className="about-subheading">The Founders</h3><div className="founder-grid">{founders.map(founder=><article className="founder-card" key={founder.name}><div className={`founder-portrait${founder.photo ? " founder-portrait--photo" : ""}`}>{founder.photo ? <Image src={founder.photo} alt={founder.name} fill sizes="(max-width: 600px) 90vw, 33vw" unoptimized /> : <span>Portrait</span>}</div><div className="founder-copy"><h4>{founder.name}<span className="founder-degree">, PhD</span></h4><span className="founder-role">Co-Founder &amp; {founder.role}</span>{founder.bio && <p>{founder.bio}</p>}<a className="founder-link" href={founder.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn profile of ${founder.name} (opens in a new tab)`}>LinkedIn <span className="action-icon" aria-hidden="true"></span></a></div></article>)}</div></section></section>
<section className="section-wrap about-block about-media about-research" id="research"><div><p className="eyebrow">Academic work</p><h2>Research and Innovation</h2><p>Our research spans neural networks, smart grids, distributed systems, artificial intelligence, blockchain technologies and security.</p><p>Our team combines academic research with practical engineering, applying scientific knowledge to real-world technological challenges.</p></div><Image alt="First-page excerpts from the six selected publications listed below" src="/images/research-collage.webp" width={1520} height={1200} sizes="(max-width: 760px) 95vw, 60vw" />
      <section className="about-publications" id="publications" aria-labelledby="publications-heading">
        <h3 id="publications-heading" className="about-subheading">Selected Publications</h3>
        <ul className="publication-list">
          {selectedPapers.map(paper => (
            <li key={paper.id}>
              <a className="publication-link" href={paper.url} target="_blank" rel="noopener noreferrer">
                <span className="publication-year">{paper.year}</span>
                <span className="publication-title">{paper.title}<span className="publication-venue">{paper.venue}</span></span>
                <span className="action-icon" aria-hidden="true"></span>
              </a>
            </li>
          ))}
        </ul>
        <a className="publication-download" download="Ethernal-Publications.pdf" href="/Ethernal-Publications.pdf">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>
          </svg>
          Download Full Publication List (PDF)
        </a>
      </section>
    </section>
<section className="section-wrap about-block" id="roots"><p className="eyebrow">Our roots</p><div className="about-split"><div><h2>From critical infrastructure<br/>to emerging technologies.</h2></div><div><p>Ethernal has its roots in the smart grid industry. Many of our engineers gained extensive experience at <strong>Schneider Electric</strong>, developing mission-critical systems for electricity distribution.</p><p>Our engineers supported major utilities across North America, Europe and beyond, including PG&amp;E, Unareti, Xcel Energy, PECO and many others.</p><p>That experience shaped our expertise in distributed systems, real-time data processing, distributed transactions, reliability and high availability — capabilities we apply across industries today.</p></div></div></section>
<section id="experience" className="section-wrap about-block"><p className="eyebrow">Experience at scale</p><div className="about-stats"><div><strong>$5B</strong><p>Value of audited projects</p></div><div><strong>{publicationCount}</strong><p>Scientific publications</p></div><div><strong>75</strong><p>Power distribution utilities</p></div></div></section>
<section id="contact" className="section-wrap contact-section"><p className="eyebrow">Get in touch</p><div className="contact-row"><h2>Let’s solve something complex.</h2><a className="button button-primary" href="mailto:info@ethernal.tech">Start a conversation <span className="action-icon" aria-hidden="true"></span></a></div></section><Footer/>
  </main>;
}
