'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export default function SignalVisibility({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const signals = ref.current;
    if (!signals || !('IntersectionObserver' in window)) return;

    let visible = true;
    const update = () => signals.toggleAttribute('data-offscreen', !visible || document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(signals);
    document.addEventListener('visibilitychange', update);
    update();
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  return <div ref={ref} className="signals">{children}</div>;
}
