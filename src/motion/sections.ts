'use client';

import { buildRails } from './rails';
import { gsap } from './gsap';
import type { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CountUp, MagneticButton, Reveal, SplitHeading } from './effects';
import { timing as t } from './config';

export function pointerEffects(root: HTMLElement) {
  const cards = gsap.utils.toArray<HTMLElement>('[data-service]', root);
  gsap.set(cards, {transformPerspective: 900});
  const clean = cards.map(el => MagneticButton(el, true));
  clean.push(MagneticButton(root.querySelector('#book a.button')!));
  return () => clean.forEach(stop => stop());
}

export function animateSections(root: HTMLElement, plugin: typeof ScrollTrigger) {
  const clean: (() => void)[] = [];
  const context = gsap.context(() => {}, root);
  const many = (selector: string) => gsap.utils.toArray<HTMLElement>(selector, root);
  const once = (selector: string, play: (el: HTMLElement) => void) => {
    many(selector).forEach(el => {
      if (el.dataset.played) return;
      plugin.create({trigger: el, start: 'top 89%', once: true, onEnter: () => {
        el.dataset.played = 'true';
        context.add(() => { play(el); });
      }});
    });
  };

  for (const selector of ['[data-service]', '[data-enter]', '#insights a', '#hrm [data-request]', '#erp tbody tr']) {
    const group = many(selector).filter(el => !el.dataset.played);
    if (!group.length) continue;
    plugin.batch(group, {start: 'top 94%', once: true, interval: t.stagger, batchMax: 4,
      onEnter: batch => context.add(() => {
        batch.forEach(el => el.setAttribute('data-played', 'true'));
        Reveal(batch);
      }),
    });
  }

  once('#ai ul', el => { Reveal(el.children); });
  let chat: gsap.core.Timeline | undefined;
  once('[data-chat]', el => {
    const [question, answer] = el.querySelectorAll('p');
    const typing = el.querySelector('[data-typing]');
    chat = gsap.timeline({defaults: {duration: t.ui, ease: t.ease}})
      .from(question, {y: 8, opacity: 0}, t.ui)
      .to(typing, {opacity: 1})
      .fromTo(el.querySelectorAll('[data-typing] i'), {y: 0}, {y: -4, stagger: t.stagger, yoyo: true, repeat: 1})
      .to(typing, {opacity: 0})
      .from(answer, {y: 8, opacity: 0});
  });

  const switcher = new MutationObserver(records => {
    for (const record of records) {
      const panel = record.target as HTMLElement;
      if (panel.hasAttribute('data-chat')) chat?.progress(1);
      context.add(() => {
        gsap.fromTo(panel, {opacity: .65, y: 8},
          {opacity: 1, y: 0, ease: t.ease, duration: t.ui, overwrite: 'auto', clearProps: 'opacity,transform'});
        const bar = panel.querySelector('meter');
        if (bar) gsap.fromTo(bar, {scaleX: 0}, {scaleX: 1, ease: t.ease, duration: t.reveal});
      });
    }
  });
  switcher.observe(root, {subtree: true, attributeFilter: ['data-change']});
  clean.push(() => switcher.disconnect());
  once('[data-count]', el => {
    const restore = CountUp(el);
    if (restore) clean.push(restore);
  });
  once('[data-bars]', el => {
    gsap.from(el.children, {scaleY: 0, transformOrigin: 'bottom', duration: t.reveal, stagger: t.stagger / 2, ease: t.ease});
  });
  once('#preview meter', el => { gsap.from(el, {scaleX: 0, duration: t.reveal, ease: t.ease}); });
  once('[data-trace]', el => {
    gsap.fromTo(el, {attr: {'stroke-dasharray': '1 1', 'stroke-dashoffset': 1}},
      {attr: {'stroke-dashoffset': 0}, duration: t.hero, ease: t.ease});
  });
  once('#book h2', el => { SplitHeading(el); });
  once('[data-gallery]', el => { gsap.from(el, {clipPath: 'inset(0 100% 0 0)', duration: t.reveal, ease: t.ease}); });

  many('#process li').forEach(step => {
    const line = step.querySelector('i');
    if (line) gsap.from(line, {scaleY: 0, transformOrigin: 'top', ease: 'none',
      scrollTrigger: {trigger: step, scrub: true, start: 'top 55%', end: 'bottom 55%'}});
    plugin.create({trigger: step, start: 'top 55%', end: 'bottom 55%',
      toggleClass: {targets: step, className: 'current-step'}});
  });

  many('#faq details').forEach(el => {
    const details = el as HTMLDetailsElement;
    const summary = details.querySelector('summary')!;
    const answer = details.querySelector('p')!;
    let tween: gsap.core.Tween | undefined;
    let closing = false;
    const toggle = (event: Event) => {
      event.preventDefault();
      const opening = !details.open || closing;
      closing = !opening;
      tween?.kill();
      context.add(() => {
        if (!details.open) {
          details.open = true;
          gsap.set(answer, {height: 0, opacity: 0});
        }
        tween = gsap.to(answer, {
          height: opening ? 'auto' : 0, opacity: opening ? 1 : 0,
          duration: t.ui, ease: t.ease, onComplete: () => {
            details.open = opening;
            plugin.refresh();
            closing = false;
            gsap.set(answer, {clearProps: 'height,opacity'});
          },
        });
      });
    };
    summary.addEventListener('click', toggle);
    clean.push(() => {
      if (closing) details.open = false;
      summary.removeEventListener('click', toggle);
    });
  });

  clean.push(buildRails(root));
  many('[data-loop]').forEach(row => {
    const track = row.firstElementChild as HTMLElement;
    const reverse = row.dataset.loop === 'reverse';
    const loop = gsap.fromTo(track, {xPercent: reverse ? -50 : 0}, {
      xPercent: reverse ? 0 : -50, repeat: -1, paused: true,
      duration: track.scrollWidth / (2 * t.marqueeSpeed), ease: 'none',
    });
    const speed = gsap.quickTo(loop, 'timeScale', {duration: t.ui, ease: t.ease});
    const slow = () => speed(.18);
    const normal = () => speed(1);
    row.addEventListener('pointerenter', slow);
    row.addEventListener('pointerleave', normal);
    plugin.create({trigger: row, onToggle: self => { loop.paused(!self.isActive); }});
    clean.push(() => {
      row.removeEventListener('pointerenter', slow);
      row.removeEventListener('pointerleave', normal);
    });
  });
  return () => {
    context.revert();
    clean.forEach(stop => stop());
  };
}
