'use client';

import type { RefObject } from 'react';
import Lenis from 'lenis';
import { media, MOTION_CONFIG as M, interfaceMotion as I } from './config';
import { gsap, ScrollTrigger, SplitText, useGSAP } from './gsapSetup';
import { useMotionPaused } from './preferences';

export function useScrollClock(scope: RefObject<HTMLElement | null>) {
  const paused = useMotionPaused();
  useGSAP(() => {
    if (paused) return;
    const modes = gsap.matchMedia();
    modes.add(media.motion, () => {
      const lenis = new Lenis({ lerp: 0.1 });
      lenis.on('scroll', ScrollTrigger.update);
      const advance = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(advance);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(advance);
        lenis.destroy();
      };
    });
    return () => modes.revert();
  }, { scope, dependencies: [paused], revertOnUpdate: true });
}

// Route components own their own contexts. Revert only that tree on navigation so a
// departing route cannot kill the new route's triggers or those on the persistent shell.
export function usePageMotion(scope: RefObject<HTMLElement | null>, pathname: string) {
  const paused = useMotionPaused();
  useGSAP(() => {
    const root = scope.current;
    if (!root || paused) return;
    const modes = gsap.matchMedia();
    modes.add(media, context => {
      if (context.conditions?.reduced || !context.conditions?.motion || pathname === '/') return;
      const title = root.querySelector('h1');
      if (title && !title.children.length) {
        SplitText.create(title, {
          type: 'lines', mask: 'lines', autoSplit: true, aria: 'auto',
          onSplit: split => gsap.from(split.lines, {
            yPercent: 100, stagger: M.stagger.normal,
            duration: M.duration.reveal, ease: M.ease.gsap,
          }),
        });
      }
      ScrollTrigger.batch(Array.from(root.querySelectorAll('[data-reveal]')), {
        start: I.trigger, once: true,
        onEnter: batch => {
          gsap.from(batch, {
            opacity: 0, y: M.distance.revealY, stagger: M.stagger.tight,
            duration: M.duration.reveal, ease: M.ease.gsap, clearProps: 'opacity,transform',
          });
        },
      });
      root.querySelectorAll('[data-image-reveal] img').forEach(image => {
        gsap.from(image, {
          scale: I.distance.image, duration: M.duration.section, ease: M.ease.gsap,
          scrollTrigger: { trigger: image, once: true, start: I.trigger },
        });
      });
    });
    let active = true;
    let frame = 0;
    const refresh = () => {
      if (!active) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    void document.fonts.ready.then(refresh);
    root.addEventListener('load', refresh, true);
    const resize = new ResizeObserver(refresh);
    resize.observe(root);
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      root.removeEventListener('load', refresh, true);
      resize.disconnect();
      modes.revert();
    };
  }, { scope, dependencies: [pathname, paused], revertOnUpdate: true });
}
