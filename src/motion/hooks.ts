'use client';

import { useRef } from 'react';
import { useSpring } from 'motion/react';
import { media, MOTION_CONFIG as M } from './config';
import { gsap, useGSAP } from './gsapSetup';
import { useMotionPaused } from './preferences';

export function useRevealGroup(triggerOnce = true) {
  const scope = useRef<HTMLDivElement>(null);
  const paused = useMotionPaused();
  useGSAP(() => {
    const el = scope.current;
    if (!el || paused) return;
    const targets = el.querySelectorAll('[data-reveal]');
    if (!targets.length) return;
    gsap.from(targets, {
      y: M.distance.revealY, opacity: 0, ease: M.ease.gsap,
      duration: M.duration.reveal, stagger: M.stagger.normal,
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: el, start: M.scroll.start, once: triggerOnce },
    });
  }, { scope, dependencies: [triggerOnce, paused], revertOnUpdate: true });
  return scope;
}

// The spring owns feedback on the interactive item. Section reveals target its parent.
function usePointerFeedback<T extends HTMLElement>(kind: 'tilt' | 'pull', magnitude: number) {
  const scope = useRef<T>(null);
  const paused = useMotionPaused();
  const x = useSpring(0, M.spring.snappy);
  const y = useSpring(0, M.spring.snappy);
  useGSAP(() => {
    const el = scope.current;
    if (!el || paused) return;
    const modes = gsap.matchMedia();
    modes.add(media.fine, () => {
      const render = () => {
        el.style.transform = kind === 'pull'
          ? `translate3d(${x.get()}px,${y.get()}px,0)`
          : `perspective(960px) rotateX(${-y.get()}deg) rotateY(${x.get()}deg)`;
      };
      const unX = x.on('change', render);
      const unY = y.on('change', render);
      let box: DOMRect | null = null;
      const move = (event: PointerEvent) => {
        if (event.pointerType === 'touch') return;
        box ??= el.getBoundingClientRect();
        const relX = event.clientX - box.left;
        const relY = event.clientY - box.top;
        if (kind === 'tilt') {
          el.style.setProperty('--mouse-x', relX + 'px');
          el.style.setProperty('--mouse-y', relY + 'px');
        }
        x.set(magnitude * (2 * relX / box.width - 1));
        y.set(magnitude * (2 * relY / box.height - 1));
      };
      const reset = () => { x.set(0); y.set(0); box = null; };
      const invalidate = () => { box = null; };
      window.addEventListener('scroll', invalidate, { passive: true });
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', reset);
      el.addEventListener('pointercancel', reset);
      return () => {
        window.removeEventListener('scroll', invalidate);
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', reset);
        el.removeEventListener('pointercancel', reset);
        unX(); unY();
        x.jump(0); y.jump(0);
        el.style.removeProperty('transform');
      };
    });
    return () => modes.revert();
  }, { scope, dependencies: [paused, magnitude, kind], revertOnUpdate: true });
  return scope;
}

export function useMagnetic<T extends HTMLElement>(strength: number = M.distance.magneticPx) {
  return usePointerFeedback<T>('pull', strength);
}
export function useCardTilt<T extends HTMLElement>(maxTiltDeg: number = M.distance.tiltMaxDeg) {
  return usePointerFeedback<T>('tilt', maxTiltDeg);
}

export function useSvgLineDraw() {
  const scope = useRef<SVGSVGElement>(null);
  const paused = useMotionPaused();
  useGSAP(() => {
    if (!scope.current || paused) return;
    gsap.from('[data-draw-path]', {
      drawSVG: 0, duration: M.duration.section, ease: M.ease.gsap,
      scrollTrigger: { trigger: scope.current, start: M.scroll.start, once: true },
    });
  }, { scope, dependencies: [paused], revertOnUpdate: true });
  return scope;
}
