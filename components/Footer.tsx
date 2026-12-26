import { ConnectLinks } from './SocialLinks';

export default function Footer() {
  return (
    <footer className="site-footer section-wrap">
      <a className="footer-brand" href="/" aria-label="Ethernal home">ethernal<span>®</span></a>
      <p>Engineering complex systems.</p>
      <a href="mailto:info@ethernal.tech">info@ethernal.tech <span className="action-icon" aria-hidden="true"></span></a>
      <small>© {new Date().getFullYear()} Ethernal. All rights reserved.</small>
      <ConnectLinks/>
    </footer>
  );
}
