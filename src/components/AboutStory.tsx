'use client';

import { useRef, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { gsap, useGSAP } from '@/motion/gsapSetup';
import { MOTION_CONFIG as M, media } from '@/motion/config';
import { useMotionPaused } from '@/motion/preferences';

export function AboutStory({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const paused = useMotionPaused();
  useGSAP(() => {
    if (paused || !scope.current) return;
    const story = scope.current.querySelector<HTMLElement>('[data-about-story]');
    const journey = scope.current.querySelector<HTMLElement>('[data-journey]');
    const modes = gsap.matchMedia();
    modes.add(media, context => {
      if (!context.conditions?.motion) return;
      if (story && context.conditions.desktop && story.offsetHeight < window.innerHeight - 120) {
        const panels = story.querySelectorAll('[data-story-panel]');
        const sequence = gsap.timeline({ scrollTrigger: {
          trigger: story, pin: true, start: 'center center', end: '+=45%', scrub: true,
          invalidateOnRefresh: true,
        }});
        sequence.from(panels[1], { y:M.distance.parallaxFast, opacity:.72, ease:'none' })
          .to(panels[0], { y:-M.distance.parallaxSlow, ease:'none' }, 0)
          .from(story.querySelector('[data-story-progress]'), {scaleX:0, transformOrigin:'left', ease:'none'}, 0);
      }
      if (journey) {
        gsap.from(journey.querySelectorAll('[data-track]'), {
          drawSVG:'0%', duration:M.duration.reveal, stagger:M.stagger.relaxed,
          ease:M.ease.gsap, scrollTrigger:{trigger:journey, start:M.scroll.start, once:true},
        });
      }
    });
    return () => modes.revert();
  }, { scope, dependencies:[paused], revertOnUpdate:true });
  return <div ref={scope}>{children}</div>;
}

export function ValueCard({ value }: { value: { num:string; title:string; detail:string } }) {
  const paused = useMotionPaused();
  return (
    <motion.div className="panel p-6 relative overflow-hidden" initial="rest" whileHover={paused ? undefined : 'active'}>
      <motion.div aria-hidden className="absolute inset-0 bg-linear-to-tr from-transparent to-violet-500/20 pointer-events-none"
        variants={{rest:{opacity:0},active:{opacity:1}}} transition={{duration:M.duration.micro}} />
      <div className="relative">
        <span className="font-mono text-xs font-semibold accent">{value.num}</span>
        <h3 className="mt-2 font-display text-lg font-semibold">{value.title}</h3>
        <motion.p className="mt-2 text-base leading-relaxed ink"
          variants={{rest:{y:M.distance.magneticPx,opacity:.9},active:{y:0,opacity:1}}}
          transition={M.spring.gentle}>{value.detail}</motion.p>
      </div>
    </motion.div>
  );
}
