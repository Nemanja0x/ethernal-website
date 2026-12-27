import Link from 'next/link';
import NetworkBackdrop from './NetworkBackdrop';
import Image from 'next/image';
export default function Hero() { return <section className="hero section-wrap" id="top"><NetworkBackdrop/><div className="hero-copy"><p className="eyebrow">Engineering-driven innovation</p><h1>Complexity Is Our <span>Comfort Zone.</span></h1><p className="hero-description">We build technology companies and engineer complex systems for our partners.</p>
      <p className="hero-description">Our expertise spans distributed systems, artificial intelligence, blockchain and security.</p>
      <div className="hero-actions">
        <Link prefetch={false} className="button button-primary" href="/venture">Venture Studio <span className="action-icon" aria-hidden="true"></span></Link>
        <Link prefetch={false} className="button button-primary" href="/engineering">Engineering Studio <span className="action-icon" aria-hidden="true"></span></Link>
      </div>
    </div><div className="hero-visual" aria-label="Engineering workspace and system architecture visuals"><div className="visual-card visual-code"><Image src="/images/code-workspace.jpg" alt="Close-up of a software development workspace" fill priority sizes="(max-width: 800px) 90vw, 43vw" /></div><div className="visual-card visual-architecture"><Image src="/images/system-architecture.jpg" alt="Technical system architecture diagram" fill sizes="(max-width: 800px) 90vw, 38vw" /></div><span className="visual-caption">Engineering complex systems <i>/</i> 01—02</span></div><div className="hero-glow" aria-hidden="true" /></section>; }
