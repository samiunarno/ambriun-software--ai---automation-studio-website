'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { MOTION_CONFIG as M, interfaceMotion as I } from '@/motion/config';
import { useMotionPaused } from '@/motion/preferences';
import { BrandMark } from './BrandMark';

// Only report real page-load work. No blocking overlay or minimum display time.
export function Preloader() {
  const paused = useMotionPaused();
  const [progress, setProgress] = useState<number | null>(null);
  useEffect(() => {
    if (paused) return;
    const jobs: Promise<unknown>[] = [];
    if (document.fonts.status === 'loading') jobs.push(document.fonts.ready);
    for (const img of document.querySelectorAll<HTMLImageElement>('[data-hero] img, img[fetchpriority="high"]')) {
      if (!img.complete) jobs.push(img.decode());
    }
    if (!jobs.length) return;
    let loaded = 0;
    let active = true;
    const show = () => setProgress(loaded / jobs.length);
    const delay = window.setTimeout(show, I.delay.preloader);
    const end = () => {
      if (!active) return;
      active = false;
      window.clearTimeout(delay);
      window.clearTimeout(limit);
      setProgress(null);
    };
    const limit = window.setTimeout(end, M.duration.preloaderMax * 1000);
    const complete = () => {
      if (!active) return;
      loaded += 1;
      if (loaded === jobs.length) end();
      else setProgress(previous => previous === null ? null : loaded / jobs.length);
    };
    jobs.forEach(job => job.then(complete, complete));
    return end;
  }, [paused]);
  if (progress === null) return null;
  return <div className="pointer-events-none fixed z-[80] bottom-6 left-6 inline-flex items-center gap-2 bg-[#080f26ef] p-2 rounded-lg" aria-hidden>
    <BrandMark compact />
    <div className="w-16 bg-violet-950">
      <motion.div initial={false} animate={{ scaleX: progress }} transition={{ duration: M.duration.micro }}
        className="h-0.5 origin-left bg-violet-400"/>
    </div>
  </div>;
}
