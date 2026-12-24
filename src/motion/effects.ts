'use client';

import { gsap, SplitText } from './gsap';
import { timing as t } from './config';

export function Reveal(targets: gsap.TweenTarget, duration: number = t.reveal) {
  return gsap.from(targets, {
    y: t.lift, opacity: .72, duration, ease: t.ease, stagger: t.stagger,
    clearProps: 'opacity,transform',
  });
}

export function SplitHeading(heading: HTMLElement) {
  // Preserve the author’s explicit breaks. Each line retains its accessible text.
  const spans = heading.querySelectorAll<HTMLElement>(':scope > span');
  const split = SplitText.create(spans.length ? spans : heading, {type: 'lines', aria: 'auto', tag: 'span'});
  return gsap.from(split.lines, {
    yPercent: 18, opacity: .78, duration: t.hero, ease: t.ease,
    stagger: t.stagger, clearProps: 'opacity,transform',
  });
}
