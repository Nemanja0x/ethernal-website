import Link from 'next/link';
import { ConnectLinks } from './SocialLinks';

export default function Footer() {
  return (
    <footer className="site-footer section-wrap">
      <div className="footer-identity">
        <Link prefetch={false} className="footer-brand" href="/" aria-label="Ethernal home">ethernal<span>®</span></Link>
        <Link prefetch={false} href="/brand-assets" className="footer-assets">
          Brand Assets <span className="action-icon" aria-hidden="true" />
        </Link>
      </div>
      <p>Engineering complex systems.</p>
      <a href="mailto:info@ethernal.tech">info@ethernal.tech <span className="action-icon" aria-hidden="true"></span></a>
      <small>© {new Date().getFullYear()} Ethernal. All rights reserved.</small>
      <ConnectLinks/>
    </footer>
  );
}
