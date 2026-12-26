'use client';

import { useEffect, useState } from 'react';
import ProjectLogo from '@/components/ProjectLogo';
import { projects } from '@/components/projects';

const filters = ['All', 'Venture Studio', 'Engineering Studio'];

export default function Portfolio() {
  const [filter, setFilter] = useState('All');
  useEffect(() => {
    const update = () => {
      const studio = location.hash.slice(1);
      setFilter(studio === 'venture' ? 'Venture Studio' : studio === 'engineering' ? 'Engineering Studio' : 'All');
    };
    update();
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  return <>
    <div className="work-head">
      <div className="work-intro">
        <div className="eyebrow">Our work</div>
        <h1>Projects<span>.</span></h1>
        <p>A selection of major engineering projects and technology ventures built by our team.</p>
      </div>
      <div className="work-filters" role="group" aria-label="Filter projects by studio">
        {filters.map(label => <button key={label} aria-pressed={filter === label}
          onClick={() => {
            const hash = label === 'All' ? '' : label === 'Venture Studio' ? '#venture' : '#engineering';
            history.replaceState(history.state, '', location.pathname + location.search + hash);
            setFilter(label);
          }}>{label}</button>)}
      </div>
    </div>
    <div className="work-grid" aria-live="polite">
      {projects.map(p => (
        <article key={p.name} data-group={p.studio} hidden={filter !== 'All' && filter !== p.studio}>
          <div className="work-title">
            <div><p className="eyebrow">{p.studio}</p><h2>{p.name}</h2><span>{p.area}</span></div>
            <ProjectLogo file={p.logo}/>
          </div>
          <div className="work-problem"><h3>The Challenge</h3><p>{p.challenge}</p></div>
          <div><h3>{!p.contribution ? 'The Solution' : p.name === 'Project Mandala' ? 'The Approach' : 'Our Contribution'}</h3><p>{p.contribution ?? p.solution}</p></div>
          <ul aria-label="Technologies">{p.technologies.map(tag => <li key={tag}>{tag}</li>)}</ul>
          <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${p.linkLabel ?? 'Visit project'}: ${p.name} (opens in a new tab)`}>{p.linkLabel ?? 'Visit project'} <span className="action-icon" aria-hidden="true"></span></a>
        </article>
      ))}
    </div>
  </>;
}
