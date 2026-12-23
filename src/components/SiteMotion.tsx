'use client';

import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const Layer = dynamic(() => import('./MotionLayer'), {ssr: false});

export function SiteMotion() {
  const [active, setActive] = useState(false);
  const path = usePathname();
  useEffect(() => {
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
  return active ? <Layer key={path} /> : null;
}
