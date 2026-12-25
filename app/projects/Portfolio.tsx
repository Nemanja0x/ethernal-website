'use client';

import { useEffect, useState } from 'react';
import { projects } from '@/components/projects';

const filters = ['All', 'Venture Studio', 'Engineering Studio'];

function Diagram({name}: {name:string}) {
  return <svg className="work-art" viewBox="0 0 200 132" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
    {Array.from({length:10},(_,i) => {
      const t = i * 3;
      if (name === 'Hamsa Unified Ledger') return <path key={i} transform={`translate(0 ${i*8})`} d="M12 27H56C83 27 89 9 116 9H188M12 33H56C83 33 89 51 116 51H188"/>;
      if (name === 'Polygon Open Money Stack') return <path key={i} transform={`translate(0 ${i*8})`} d="M20 32 95 7 180 32 105 57 20 32Z"/>;
      if (name === 'Polygon Agglayer') return <path key={i} d={`M12 ${12+i*12} C80 ${12+i*12} 60 66 100 66 S120 ${120-i*12} 188 ${120-i*12}`}/>;
      if (name === 'Modulo') return <rect key={i} x={18+i*8} y={17+i*2} width="88" height="78" rx="20" transform={`rotate(${i*5-22} 100 66)`}/>;
      if (name === 'Cubist') return <path key={i} transform={`translate(100 66) scale(${1-i*.085})`} d="M0 -60 54 -30V30L0 60 -54 30V-30Z M-54 -30 0 0 54 -30M0 0V60"/>;
      if (name === 'Flare FAssets') return <path key={i} transform={`translate(100 66) rotate(${i*36})`} d="M0 -12 Q-45 -56 0 -59 Q45 -56 0 -12Z"/>;
      if (name === 'Polygon Edge') return <path key={i} transform={`translate(100 66) rotate(${i*4}) scale(${1-i*.065})`} d="M-65 0 -32 -55 32 -55 65 0 32 55 -32 55Z"/>;
      if (name === 'Gravity Bridge') return <ellipse key={i} cx={60+i*9} cy="66" rx="41" ry="51" transform={`rotate(${i*6-27} ${60+i*9} 66)`}/>;
      if (name === 'Reactor Bridge') return <path key={i} d={`M10 ${94+t} Q100 ${-62+t*2} 190 ${94+t}`}/>;
      if (name === 'Cosmos Hub') return <g key={i} transform={`rotate(${i*36} 100 66)`}><path d="M100 50V13L131 23 100 50 69 23Z"/><circle cx="100" cy="13" r="4" fill="currentColor"/></g>;
      if (name === 'Hydro') return <path key={i} transform={`translate(0 ${i*7})`} d="M12 35 Q34 5 56 35 T100 35 T144 35 T188 35"/>;
      if (name === 'Avail') return <path key={i} transform={`translate(${24+i*16} ${46-Math.sin(i*.7)*18})`} d="M0 0h9v9H0ZM0 16h9v9H0ZM0 32h9v9H0ZM0 48h9v9H0Z"/>;
      if (name === 'Nexus') return <path key={i} transform={`rotate(${i*6} 100 66)`} d="M100 8 150 37 150 95 100 124 50 95 50 37Z"/>;
      if (name === 'Skyline') return <path key={i} d={`M5 ${92-t} C65 ${-40+t*2} 135 ${185-t*2} 195 ${40+t}`}/>;
      if (name === 'AI Defender') return <path key={i} transform={`translate(100 66) scale(${1-i*.068})`} d="M0 -56 Q23 -41 51 -38 Q53 30 0 56 Q-53 30 -51 -38 Q-23 -41 0 -56Z"/>;
      if (name === 'Project Mandala') return <ellipse key={i} cx="100" cy="66" rx="29" ry="60" transform={`rotate(${i*18} 100 66)`}/>;
      return <path key={i} transform={`translate(0 ${i*6})`} d="M100 7 165 37 100 67 35 37Z"/>;
    })}
  </svg>;
}

export default function Portfolio() {
  const [filter, setFilter] = useState('All');
  useEffect(() => {
    const update = () => setFilter(location.hash === '#venture' ? 'Venture Studio' : 'All');
    update();
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  return <>
    <div className="work-head">
      <div className="work-intro">
        <h1>Projects<span>.</span></h1>
        <p>A selection of major engineering projects and technology ventures built by our team.</p>
      </div>
      <div className="work-filters" role="group" aria-label="Filter projects by studio">
        {filters.map(label => <button key={label} aria-pressed={filter === label}
          onClick={() => {
            if (location.hash) history.replaceState(null, '', location.pathname + location.search);
            setFilter(label);
          }}>{label}</button>)}
      </div>
    </div>
    <div className="work-grid" aria-live="polite">
      {projects.map(p => (
        <article key={p.name} data-group={p.studio} hidden={filter !== 'All' && filter !== p.studio}>
          <div className="work-title">
            <div><p className="eyebrow">{p.studio}</p><h2>{p.name}</h2><span>{p.area}</span></div>
            <Diagram name={p.name}/>
          </div>
          <div className="work-problem"><h3>The Challenge</h3><p>{p.challenge}</p></div>
          <div><h3>{!p.contribution ? 'The Solution' : p.name === 'Project Mandala' ? 'The Approach' : 'Our Contribution'}</h3><p>{p.contribution ?? p.solution}</p></div>
          <ul aria-label="Technologies">{p.technologies.map(tag => <li key={tag}>{tag}</li>)}</ul>
          <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${p.linkLabel ?? 'Visit Project'}: ${p.name} (opens in a new tab)`}>{p.linkLabel ?? 'Visit Project'} <span aria-hidden="true">↗</span></a>
        </article>
      ))}
    </div>
  </>;
}
