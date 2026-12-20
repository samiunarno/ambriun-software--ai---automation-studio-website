'use client';

import { useRef } from 'react';
import { MOTION_CONFIG as M } from '@/motion/config';
import { gsap, useGSAP } from '@/motion/gsapSetup';
import { useScrollDeferred } from '@/motion/preferences';

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  className?: string;
}

export function AnimatedCounter({ value, suffix = '', className = '' }: AnimatedCounterProps) {
  const scope = useRef<HTMLSpanElement>(null);
  const paused = useScrollDeferred(scope);
  useGSAP(() => {
    const el = scope.current?.querySelector('span');
    if (!el || paused) return;
    const count = { n: 0 };
    gsap.to(count, {
      n: value, duration: M.duration.section, ease: M.ease.gsap,
      snap: { n: 1 },
      onUpdate: () => { el.textContent = String(count.n); },
      scrollTrigger: { trigger: el, start: M.scroll.start, once: true },
    });
    return () => { el.textContent = String(value); };
  }, { scope, dependencies: [value, paused], revertOnUpdate: true });

  return (
    <span ref={scope} className={`tabular-nums ${className}`}>
      <span className="inline-block text-right" style={{ minWidth: `${String(value).length}ch` }} aria-hidden>{value}</span>
      <span className="sr-only">{value}</span>{suffix}
    </span>
  );
}
