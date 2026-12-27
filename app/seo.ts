import type { Metadata } from 'next';

export const origin = 'https://ethernal.tech';

const pages = {
  '/': {
    title: 'Ethernal — Complexity Is Our Comfort Zone',
    description: 'Ethernal builds technology companies and engineers complex systems for partners across distributed systems, AI, blockchain and security.'
  },
  '/venture': {
    title: 'Venture Studio | Ethernal',
    description: 'Ethernal starts technology companies and joins founders as a technical co-founder. Explore our ventures and how we build them.'
  },
  '/engineering': {
    title: 'Engineering Studio | Ethernal',
    description: 'Work with Ethernal engineers to design, build and secure distributed systems, AI applications and blockchain infrastructure.'
  },
  '/projects': {
    title: 'Projects | Ethernal',
    description: 'Explore projects from Ethernal’s Venture Studio and Engineering Studio in interoperability, AI security, cross-border payments and blockchain infrastructure.'
  },
  '/audits': {
    title: 'Security & Audits | Ethernal',
    description: 'Explore security reviews by Ethernal engineers, from consensus protocols and smart contracts to cross-chain bridges.'
  },
  '/brand-assets': {
    title: 'Brand Assets | Ethernal',
    description: 'Download Ethernal logos and symbols as transparent PNG or vector SVG files and copy the official brand colors.'
  },
  '/about': {
    title: 'About Us | Ethernal',
    description: 'Meet the Ethernal team, explore our scientific publications and discover how our roots in smart grid engineering shape our work today.'
  }
};

export const pageUrls = Object.keys(pages).map(path => new URL(path, origin).href);

export function metadataFor(path: keyof typeof pages): Metadata {
  const page = pages[path];
  const url = new URL(path, origin);
  const images = [{
    url: new URL('/brand/social.png', origin),
    width: 1200,
    height: 630,
    alt: 'Ethernal — Complexity Is Our Comfort Zone'
  }];
  return {
    ...page,
    alternates: { canonical: url },
    openGraph: { ...page, siteName: 'Ethernal', type: 'website', url, images },
    twitter: { ...page, card: 'summary_large_image', site: '@ethernal_tech', images }
  };
}
