'use client';
import { useEffect } from 'react';

export function revealSections() {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      entry.target.classList.add('studio-enter');
    }
  });
  document.querySelectorAll('.detail .chapter, .detail .closing').forEach(section => observer.observe(section));
  return () => observer.disconnect();
}

export default function StudioReveal() {
  useEffect(revealSections, []);
  return null;
}
