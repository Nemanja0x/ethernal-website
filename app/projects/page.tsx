import { metadataFor } from '@/app/seo';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Contact } from '@/components/Sections';
import Portfolio from './Portfolio';

export const metadata = metadataFor('/projects');

export default function ProjectsPage() {
  return (
    <main className="portfolio">
      <Header active="/projects"/>
      <div className="section-wrap">
        <Portfolio/>
      </div>
      <Contact/>
      <Footer/>
    </main>
  );
}
