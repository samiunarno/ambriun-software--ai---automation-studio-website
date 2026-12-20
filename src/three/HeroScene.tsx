'use client';

import { lazy, Suspense, useRef } from 'react';
import { useGSAP, gsap } from '@/motion/gsapSetup';
import { media } from '@/motion/config';
import { useOnscreen, useLevel, Stage } from './Stage';
import { driver, motion } from './sceneStates';
import './stage.css';

const Scene = lazy(() => import('./Scene'));

export function HeroScene() {
  const host = useRef<HTMLDivElement>(null);
  const active = useOnscreen(host);
  const level = useLevel();
  const proxy = useRef(driver());
  useGSAP(() => {
    const scope = host.current;
    const hero = scope?.closest<HTMLElement>('[data-hero]');
    if (!level || !scope || !hero) return;
    const state = proxy.current;
    const mm = gsap.matchMedia();
    mm.add({desktop:media.desktop, small:media.mobile, motion:media.motion}, context => {
      if (!context.conditions?.motion) return;
      // Measure the artwork itself so the final shape is visible before it exits.
      gsap.fromTo(state, {progress:0}, {
        progress:1, ease:'none', onUpdate: () => state.wake?.(),
        scrollTrigger:{trigger:scope.closest('.hero-preview'), start:motion.homeStart, end:motion.homeEnd, scrub:true,
          invalidateOnRefresh:true},
      });
      if (!context.conditions.desktop) return;
      const track = (e:PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        const bounds = scope.getBoundingClientRect();
        state.x = (e.clientX - bounds.left) / bounds.width * 2 - 1;
        state.y = 1 - (e.clientY - bounds.top) / bounds.height * 2;
        state.wake?.();
      };
      const reset = () => { state.x = state.y = motion.idlePointer; state.wake?.(); };
      hero.addEventListener('pointermove',track);
      hero.addEventListener('pointerleave',reset);
      return () => {
        reset();
        hero.removeEventListener('pointermove',track);
        hero.removeEventListener('pointerleave',reset);
      };
    });
    return () => mm.revert();
  }, { scope:host, dependencies:[level], revertOnUpdate:true });

  return (
    <div ref={host} className="particle-stage" aria-hidden="true">
      <picture>
        <source media="(max-width: 959px)" srcSet="/images/particles-phone.webp" width={480} height={480} />
        <img src="/images/particles.webp" fetchPriority="high" alt="" className="particle-poster" width={960} height={960} />
      </picture>
      {level && <Stage><Suspense fallback={null}>
        <Scene level={level} proxy={proxy.current} active={active}/>
      </Suspense></Stage>}
    </div>
  );
}
