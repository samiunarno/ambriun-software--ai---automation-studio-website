'use client';

import type { RefObject } from 'react';
import { gsap, useGSAP, scrollPlugin } from '@/motion/gsap';
import { timing as t } from '@/motion/config';
import { SplitHeading } from '@/motion/effects';

export default function HomeMotion({scope}: {scope: RefObject<HTMLElement | null>}) {
  useGSAP(() => {
    const root = scope.current;
    const title = root?.querySelector<HTMLElement>('#studio-title');
    if (!root || !title) return;
    const mm = gsap.matchMedia();
    mm.add(t.allowed, () => {
      if (title.dataset.played || scrollY > 80) return;
      title.dataset.played = 'true';
      const select = gsap.utils.selector(root);
      gsap.timeline({defaults: {ease: t.ease, clearProps: 'opacity,transform'}})
        .add(SplitHeading(title))
        .from(select('[data-intro]'), {opacity: .8, y: 10, duration: t.reveal}, .15)
        .from(select('[data-actions] > a'), {opacity: .8, y: 12, stagger: t.stagger, duration: t.reveal}, .25)
        .from(select('[data-chip]'), {opacity: .65, y: 16, stagger: t.stagger, duration: t.reveal}, .45);
    });
    let disposed = false;
    let detach: (() => void) | undefined;
    const start = () => {
      window.removeEventListener('scroll', start);
      Promise.all([scrollPlugin(), import('@/motion/scroll')]).then(([plugin, {attachScroll}]) => {
        if (!disposed) detach = attachScroll(root, plugin);
      });
    };
    if (scrollY || innerHeight > title.closest('section')!.getBoundingClientRect().bottom) start();
    else window.addEventListener('scroll', start, {passive: true});
    return () => {
      disposed = true;
      window.removeEventListener('scroll', start);
      detach?.();
      mm.revert();
    };
  }, {scope});
  return <div data-progress aria-hidden className="reading-progress" style={{transform: 'scaleX(0)'}} />;
}
