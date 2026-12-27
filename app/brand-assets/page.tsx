import Image from 'next/image';
import { metadataFor } from '@/app/seo';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import BrandColors from './BrandColors';
import './brand.css';

export const metadata = metadataFor('/brand-assets');

const groups = [
  { id: 'logo', title: 'Logo with wordmark', label: 'Horizontal format' },
  { id: 'symbol', title: 'Symbol only', label: 'Square format' }
];

const formats = [
  { name: 'Small PNG', size: '256 px', suffix: '-256.png' },
  { name: 'Large PNG', size: '2048 px', suffix: '-2048.png' },
  { name: 'SVG', size: 'Vector', suffix: '.svg' }
];

export default function BrandAssets() {
  return (
    <main className="brand-assets">
      <Header active="/brand-assets" />
      <div className="section-wrap">
        <div className="assets-intro">
          <p className="eyebrow">Brand resources</p>
          <h1>Brand Assets<span>.</span></h1>
          <p>Official Ethernal logos and visual identity resources.</p>
        </div>
        {groups.map(group => (
          <section key={group.id} className="assets-section">
            <p className="eyebrow">{group.label}</p>
            <h2>{group.title}</h2>
            <div className="assets-grid">
              {['White', 'Purple', 'Gradient'].map(variant => {
                const base = '/brand/assets/ethernal-' + group.id + '-' + variant.toLowerCase();
                return (
                  <article key={variant} className="asset-card">
                    <div className={'asset-sample asset-' + variant.toLowerCase()}>
                      <Image src={base + '.svg'} alt={variant + ' Ethernal ' + group.id}
                        width={group.id === 'symbol' ? 84 : 226} height={group.id === 'symbol' ? 84 : 55}
                        unoptimized />
                    </div>
                    <h3>{variant}</h3>
                    <div className="asset-formats">
                      {formats.map(format => (
                        <a key={format.name} href={base + format.suffix} download
                          aria-label={['Download', variant, group.title, format.name, format.size].join(' ')}>
                          <span>{format.name}</span>
                          <small>{format.size}</small>
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>
                          </svg>
                        </a>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
        <section className="assets-section">
          <p className="eyebrow">Click to copy HEX</p>
          <h2>Brand Colors</h2>
          <BrandColors />
        </section>
      </div>
      <Footer />
    </main>
  );
}
