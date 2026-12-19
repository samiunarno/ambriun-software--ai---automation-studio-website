'use client';

import { lazy, Suspense, useRef } from 'react';
import { useGSAP, gsap, ScrollTrigger } from '@/motion/gsapSetup';
import { media } from '@/motion/config';
import { useOnscreen, useLevel, Stage } from './Stage';
import { driver } from './sceneStates';
import './stage.css';

const Scene = lazy(() => import('./Scene'));

export function ParticleAccent({process=false}:{process?:boolean}) {
  const host = useRef<HTMLDivElement>(null);
  const active = useOnscreen(host);
  const level = useLevel();
  const proxy = useRef(driver());
  useGSAP(() => {
    if (!active || !level || !process || !host.current) return;
    const trigger = host.current.closest('[data-showcase]') ?? host.current;
    const mm = gsap.matchMedia();
    mm.add(media.motion, () => {
      const state = proxy.current;
      const pin = ScrollTrigger.getById('stackStory');
      if (pin) {
        const tick = () => { state.progress = pin.progress; };
        gsap.ticker.add(tick);
        return () => gsap.ticker.remove(tick);
      }
      gsap.fromTo(state,{progress:0},{
        progress:1, ease:'none',
        scrollTrigger:{trigger,start:'top bottom',end:'bottom top',scrub:true},
      });
    });
    return () => mm.revert();
  }, {scope:host,dependencies:[active,level,process],revertOnUpdate:true});
  return (
    <div ref={host} className="particle-stage particle-accent" aria-hidden>
      <img src="/images/particles.webp" className="particle-poster" loading="lazy" width={960} height={960} alt="" />
      {level && active && <Stage><Suspense fallback={null}>
        <Scene level={level} proxy={proxy.current} active={active} compact/>
      </Suspense></Stage>}
    </div>
  );
}
