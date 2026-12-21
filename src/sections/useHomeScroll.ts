'use client';

import { useGSAP, gsap, ScrollTrigger, SplitText } from '@/motion/gsapSetup';
import { HOME_MOTION as H, MOTION_CONFIG as M, SCENE_MOTION as S, media } from '@/motion/config';
import { useScrollDeferred } from '@/motion/preferences';

function belt(record: HTMLElement, i: number) {
  const config = H.logoBelt;
  // Only the animated track needs loop copies. They contain no links or IDs.
  const copies = [0, 1].map(() => {
    const copy = record.firstElementChild!.cloneNode(true) as HTMLElement;
    copy.setAttribute('aria-hidden', 'true');
    record.appendChild(copy);
    return copy;
  });
  record.dataset.active = '';
  const reverse = i % 2 === 1;
  const length = 100 / record.childElementCount;
  const loop = gsap.fromTo(record,
    { xPercent: reverse ? -length : 0 },
    { xPercent: reverse ? 0 : -length, duration: config.duration, repeat: -1, ease: 'none', paused: true },
  );
  let visible = false;
  const channel = record.parentElement!;
  const sync = () => {
    loop.paused(!visible || document.hidden || channel.matches(':hover, :focus-within'));
  };
  // Observe actual visibility even when pin spacers change the page height.
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(channel);
  channel.addEventListener('pointerenter', sync);
  channel.addEventListener('pointerleave', sync);
  document.addEventListener('visibilitychange', sync);
  return () => {
    observer.disconnect();
    channel.removeEventListener('pointerenter', sync);
    channel.removeEventListener('pointerleave', sync);
    document.removeEventListener('visibilitychange', sync);
    copies.forEach(copy => copy.remove());
    delete record.dataset.active;
  };
}

function processStory(process: HTMLElement) {
  const track = process.querySelector<HTMLElement>('.process-track')!;
  const steps = [...track.querySelectorAll('li')];
  const curve = track.querySelector('path')!;
  track.dataset.horizontal = '';
  if (process.offsetHeight > innerHeight - H.header.collapseAt) {
    delete track.dataset.horizontal;
    return;
  }
  const dx = () => process.offsetWidth - track.offsetWidth;
  let current = -1;
  const channel = gsap.timeline({scrollTrigger: {
    id:'stackStory', trigger: process, pin: true, start: H.step.start, end: () => '+=' + Math.abs(dx()),
    scrub: H.channel.scrub, invalidateOnRefresh: true,
    onUpdate(self) {
      const next = Math.min(steps.length - 1, Math.floor(self.progress * steps.length));
      if (next === current) return;
      steps[current]?.classList.remove('is-current');
      current = next;
      steps[current].classList.add('is-current');
    },
  }});
  channel.to(track, { x: dx, ease: 'none' }, 0)
    .from(curve, { drawSVG: '0%', ease: 'none' }, 0)
    .to(track.querySelector('circle'), { motionPath: { path: curve }, ease: 'none' }, 0);
  return () => {
    delete track.dataset.horizontal;
    steps.forEach(step => step.classList.remove('is-current'));
  };
}

export function useHomeScroll(scope: React.RefObject<HTMLDivElement | null>) {
  const paused = useScrollDeferred(scope, '.client-belt');
  useGSAP(() => {
    const el = scope.current;
    if (!el || paused) return;
    const mm = gsap.matchMedia();
    mm.add({ motion: media.motion, desktop: media.desktop, mobile: media.mobile }, context => {
      if (!context.conditions?.motion) return;
      const desktop = context.conditions.desktop;
      const reveal = { duration: M.duration.reveal, ease: M.ease.gsap, clearProps: 'opacity,transform' };
      const cleanup = [...el.querySelectorAll<HTMLElement>('.trust-track, .tech-track')].map(belt);
      if (desktop) {
        const statement = SplitText.create('.service-intro h2', { type: 'words' });
        gsap.from(statement.words, { opacity: H.step.fade, stagger: M.stagger.relaxed, duration: M.duration.micro,
          scrollTrigger: { trigger: '.service-intro h2', start: 'top 85%', end: 'bottom 50%', scrub: H.channel.scrub },
        });
        const remove = processStory(el.querySelector<HTMLElement>('.process-frame')!);
        if (remove) cleanup.push(remove);
        gsap.to('.hero-orbit', {
          yPercent: S.orbitOffset, scale:S.orbitScale, ease:'none', scrollTrigger: {
            trigger: '.hero-preview', start:S.homeStart, end:S.homeEnd, scrub:true,
          },
        });
      }
      el.querySelectorAll<HTMLElement>('.ai-demo, .engagement-models .recommended').forEach(feature => {
        const glow = feature.querySelector('[data-glow]');
        if (glow) gsap.fromTo(glow, {opacity: H.step.fade}, {
          opacity:1, yoyo:true, repeat:-1, ease:'sine.inOut', duration:H.gallery.speed,
          scrollTrigger:{ trigger:feature, start:'top bottom', end:'bottom top', toggleActions:'play pause resume pause' },
        });
      });
      const groups = el.querySelectorAll('[data-batch], .home-heading:not(.service-intro .home-heading)');
      const nodes = [...groups].filter(node => node.getBoundingClientRect().top > innerHeight);
      const entries = new Map(nodes.map(node => [node,
        gsap.from(node, { ...reveal, paused: true, y: M.distance.revealY, opacity: 0 })
      ]));
      ScrollTrigger.batch(nodes, {
        start: 'top 96%', once: true, interval: M.stagger.tight, batchMax: desktop ? 3 : 1,
        onEnter: batch => batch.forEach((node,i) => entries.get(node)?.delay(i*M.stagger.normal).play()),
      });
      el.querySelectorAll('.product .home-checks, .ai-features').forEach(list => {
        gsap.from(list.children, { ...reveal, y:M.distance.parallaxSlow, opacity:0, stagger:M.stagger.normal,
          scrollTrigger:{ trigger:list, start:'top 94%', once:true },
        });
      });
      return () => cleanup.forEach(revert => revert());
    }, el);
    return () => mm.revert();
  }, { scope, dependencies: [paused], revertOnUpdate: true });
}
