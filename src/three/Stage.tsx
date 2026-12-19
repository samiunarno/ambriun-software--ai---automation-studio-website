'use client';

import { Component, useEffect, useState, type ReactNode, type RefObject } from 'react';
import { useMotionPaused } from '@/motion/preferences';
import { media } from '@/motion/config';
import { detectQuality, type Level } from './quality';

export function useLevel() {
  const stopped = useMotionPaused();
  const [level, setLevel] = useState<Level>();
  useEffect(() => {
    if (stopped || matchMedia(media.reduced).matches) return;
    let retired = false;
    let idle: number | undefined;
    let job = 0;
    const begin = () => {
      if (job) return;
      job = requestAnimationFrame(() => {
        const start = () => detectQuality().then(result => {
          if (!retired && result !== 'none') setLevel(result);
        });
        if (typeof window.requestIdleCallback === 'function') idle = requestIdleCallback(start);
        else void start();
      });
    };
    // The poster is the initial pose. Do not create a GPU context until the
    // visitor can interact with the scene, especially during phone startup.
    const signals = ['pointermove','pointerdown','scroll','keydown'] as const;
    for (const event of signals) window.addEventListener(event, begin, {once:true,passive:true});
    return () => {
      for (const event of signals) window.removeEventListener(event, begin);
      cancelAnimationFrame(job);
      if (idle !== undefined) cancelIdleCallback(idle);
      retired = true;
    };
  }, [stopped]);
  return stopped ? undefined : level;
}

export function useOnscreen(ref: RefObject<HTMLElement | null>) {
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    let inside = false;
    function update() { setRunning(inside && !document.hidden); }
    const io = new IntersectionObserver(([entry]) => {
      inside = entry.isIntersecting;
      update();
    });
    io.observe(ref.current);
    document.addEventListener('visibilitychange',update);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange',update);
    };
  }, [ref]);
  return running;
}

// Context creation can still fail after detection (e.g. tab GPU quota).
export class Stage extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}
