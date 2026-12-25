import { ConnectLinks } from '@/components/SocialLinks';
import Header from '@/components/Header';
import { Contact } from '@/components/Sections';
import Portfolio from './Portfolio';

export const metadata = {
  title: 'Projects | Ethernal',
  description: 'Explore projects from Ethernal’s Venture Studio and Engineering Studio in interoperability, AI security, cross-border payments and blockchain infrastructure.'
};

export default function ProjectsPage() {
  return (
    <main className="portfolio">
      <Header active="/projects"/>
      <div className="section-wrap">
        <Portfolio/>
      </div>
      <Contact/>
      <footer className="section-wrap quiet-section"><a href="/">← Ethernal</a><a href="/about">About Us →</a><ConnectLinks/></footer>
    </main>
  );
}
