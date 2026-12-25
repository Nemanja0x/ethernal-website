import { ConnectLinks } from '@/components/SocialLinks';
import Studios from '@/components/Studios';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import { Contact, Expertise, Projects, Team } from '@/components/Sections';
export default function Home(){return <main><Header/><Hero/><Studios/><Expertise/><Projects/><Team/><Contact/><footer className="site-footer section-wrap"><div className="footer-brand">ethernal<span>®</span></div><p>Engineering complex systems.</p><a href="mailto:info@ethernal.tech">info@ethernal.tech</a><small>© {new Date().getFullYear()} Ethernal. All rights reserved.</small><ConnectLinks/></footer></main>}
