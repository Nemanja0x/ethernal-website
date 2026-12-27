import { metadataFor } from '@/app/seo';
import Footer from '@/components/Footer';
import Studios from '@/components/Studios';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import { Contact, Expertise, Projects, Team } from '@/components/Sections';

export const metadata = metadataFor('/');

export default function Home(){return <main><Header/><Hero/><Studios/><Expertise/><Projects/><Team/><Contact/><Footer/></main>}
