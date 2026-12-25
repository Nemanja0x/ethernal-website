import Studios from '@/components/Studios';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import { Contact, Expertise, Projects, Team } from '@/components/Sections';
export default function Home(){return <main><Header/><Hero/><Studios/><Expertise/><Projects/><Team/><section className="quiet-section careers-section section-wrap" id="careers"><p className="eyebrow">Careers</p><p>Interested in solving hard problems with us? <a href="mailto:hello@ethernal.tech">Let’s talk.</a></p></section><Contact/><footer className="site-footer section-wrap"><div className="footer-brand">ethernal<span>®</span></div><p>Engineering complex systems.</p><a href="mailto:hello@ethernal.tech">hello@ethernal.tech</a><small>© {new Date().getFullYear()} Ethernal. All rights reserved.</small></footer></main>}
