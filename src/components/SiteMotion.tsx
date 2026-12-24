'use client';

import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const Home = dynamic(() => import('./HomeMotion'), {ssr: false});
const Layer = dynamic(() => import('./MotionLayer'), {ssr: false});

export function SiteMotion() {
  const [active, setActive] = useState(false);
  const scope = useRef<HTMLElement>(null);
  const path = usePathname();
  useEffect(() => {
    scope.current = document.querySelector('main');
    const root = document.documentElement;
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setActive(!query.matches && root.dataset.motion !== 'paused');
    const observer = new MutationObserver(update);
    observer.observe(root, {attributeFilter: ['data-motion']});
    query.addEventListener('change', update);
    update();
    return () => {
      observer.disconnect();
      query.removeEventListener('change', update);
    };
  }, []);
  if (path === '/') return active ? <Home scope={scope} /> : null;
  return active ? <Layer key={path} /> : null;
}
