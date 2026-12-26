'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import organizations from './reviews.json';
import { setupDirectory } from './filters';

const periods = Array.from(new Set(organizations.flatMap(org =>
  org.reviews.flatMap(row => row.period.match(/20\d{2}/g) ?? [])))).sort().reverse();

export default function Directory() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => setupDirectory(root.current!), []);
  return <div className="audit-directory" ref={root}>
    <div className="audit-tools">
      <input type="search" placeholder="Search organizations or audit scopes" aria-label="Search organizations or audit scopes"/>
      <select aria-label="Review year">
        <option value="">All years</option>
        {periods.map(year=><option key={year}>{year}</option>)}
        <option value="undated">Undated</option>
      </select>
      <label><input type="checkbox"/> With report</label>
    </div>
    <div className="audit-count">
      <output aria-live="polite">{organizations.reduce((n,o)=>n+o.reviews.length,0)} reviews across {organizations.length} organizations</output>
      <button type="button" hidden>Clear filters</button>
    </div>
    {organizations.map(org=><details key={org.name} className="audit-org">
      <summary>
        <Image src={org.logo} alt="" width={39} height={39} unoptimized/>
        <strong>{org.name}</strong>
        <span>{org.reviews.length} {org.reviews.length===1?'review':'reviews'}</span>
      </summary>
      <div>
        <table aria-label={org.name+' security reviews'}>
          <thead><tr><th>Audit scope</th><th>Period</th><th>Report</th></tr></thead>
          <tbody>{org.reviews.map(review=><tr key={review.scope+review.period}>
            <td>{review.scope}</td>
            <td>{review.period || 'Undated'}</td>
            <td>{'report' in review && review.report ?
              <a href={review.report} target="_blank" rel="noopener noreferrer" aria-label={'View report for '+review.scope}>View report <span className="action-icon" aria-hidden="true"></span></a> :
              <span aria-label="No report linked">—</span>}</td>
          </tr>)}</tbody>
        </table>
        <a href={org.url} target="_blank" rel="noopener noreferrer">Visit {org.name} <span className="action-icon" aria-hidden="true"></span></a>
      </div>
    </details>)}
  </div>
}
