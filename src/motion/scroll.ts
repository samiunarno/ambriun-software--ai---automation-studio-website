'use client';

import { timing as t } from './config';
import { animateSections, pointerEffects } from './sections';
import { gsap } from './gsap';
import type { ScrollTrigger } from 'gsap/ScrollTrigger';

export function attachScroll(root: HTMLElement, plugin: typeof ScrollTrigger) {
  const mm = gsap.matchMedia(root);
  const scene = root.querySelector<HTMLElement>('[data-erp]')!;
  mm.add(t.desktop, () => {
    const progress = gsap.timeline({
      scrollTrigger: {
        trigger: scene, start: 'center center', pin: true, scrub: true,
        end: () => '+=' + innerHeight * t.pinLength, invalidateOnRefresh: true,
      },
    });
    progress.fromTo(scene.querySelector('[data-line]'), {strokeDasharray: '1 1', strokeDashoffset: 1},
      {strokeDashoffset: 0, ease: 'none', duration: 3});
    scene.querySelectorAll('[data-light]').forEach((light, i) => {
      if (i) progress.from(light, {scale: .7, opacity: 0, duration: t.ui, ease: t.ease}, i - t.ui);
    });
  });
  mm.add(t.pointer, () => pointerEffects(root));
  mm.add(t.allowed, () => {
    gsap.to(document.querySelector('[data-progress]'), {scaleX: 1, ease: 'none',
      scrollTrigger: {start: 0, end: 'max', scrub: true}});
    return animateSections(root, plugin);
  });

  let disposed = false;
  let frame = 0;
  const refresh = () => {
    if (disposed) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => plugin.refresh());
  };
  document.fonts.ready.then(refresh);
  root.addEventListener('load', refresh, true);
  root.addEventListener('toggle', refresh, true);
  const changes = new ResizeObserver(refresh);
  root.querySelectorAll('#industries, #erp, #ai, #hrm').forEach(el => changes.observe(el));
  refresh();
  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    changes.disconnect();
    root.removeEventListener('load', refresh, true);
    root.removeEventListener('toggle', refresh, true);
    mm.revert();
  };
}
