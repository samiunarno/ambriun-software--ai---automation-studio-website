'use client';

import { useEffect, useRef } from 'react';
import { MOTION_CONFIG, prefersReducedMotion } from './config';
import { gsap, registerGsapPlugins } from './gsapSetup';

/**
 * Masked line / element reveal powered by GSAP + ScrollTrigger, respecting prefers-reduced-motion.
 */
export function useRevealGroup(triggerOnce = true) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (prefersReducedMotion()) return;

    registerGsapPlugins();
    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll('[data-reveal]');
      if (!targets.length) return;

      gsap.fromTo(
        targets,
        { y: MOTION_CONFIG.distance.revealY, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: MOTION_CONFIG.duration.reveal,
          stagger: MOTION_CONFIG.stagger.normal,
          ease: MOTION_CONFIG.ease.gsap,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: MOTION_CONFIG.scroll.start,
            once: triggerOnce,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [triggerOnce]);

  return containerRef;
}

/**
 * Magnetic hover pull for buttons & primary links on non-touch fine pointers.
 */
export function useMagnetic<T extends HTMLElement>(
  strength: number = MOTION_CONFIG.distance.magneticPx,
) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      xTo(relX * strength);
      yTo(relY * strength);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [strength]);

  return ref;
}

/**
 * Cursor-following glow coordinates & subtle 3D tilt for interactive surface cards.
 */
export function useCardTilt<T extends HTMLElement>(
  maxTiltDeg: number = MOTION_CONFIG.distance.tiltMaxDeg,
) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const canTilt =
      !prefersReducedMotion() && window.matchMedia('(pointer: fine)').matches;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty('--mouse-x', `${x}px`);
      el.style.setProperty('--mouse-y', `${y}px`);

      if (!canTilt) return;
      const rx = ((y - rect.height / 2) / (rect.height / 2)) * -maxTiltDeg;
      const ry = ((x - rect.width / 2) / (rect.width / 2)) * maxTiltDeg;
      el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    };

    const onLeave = () => {
      el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [maxTiltDeg]);

  return ref;
}

/**
 * DrawSVG-style path reveal using strokeDashoffset animated via GSAP ScrollTrigger.
 */
export function useSvgLineDraw() {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || prefersReducedMotion()) return;
    registerGsapPlugins();

    const ctx = gsap.context(() => {
      const paths = svg.querySelectorAll<SVGGeometryElement>('[data-draw-path]');
      paths.forEach((path) => {
        const len = path.getTotalLength();
        path.style.strokeDasharray = `${len}`;
        path.style.strokeDashoffset = `${len}`;
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.15,
          ease: MOTION_CONFIG.ease.gsap,
          scrollTrigger: {
            trigger: svg,
            start: 'top 85%',
            once: true,
          },
        });
      });
    }, svg);

    return () => ctx.revert();
  }, []);

  return svgRef;
}
