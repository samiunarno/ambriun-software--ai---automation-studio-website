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
  const split = SplitText.create(spans.length ? spans : heading, {type: 'lines', aria: spans.length ? 'none' : 'auto', tag: 'span'});
  return gsap.from(split.lines, {
    yPercent: 18, opacity: .78, duration: t.hero, ease: t.ease,
    stagger: t.stagger, clearProps: 'opacity,transform',
  });
}

// Preserve the exact currency, separators, precision and units from the content.
export function CountUp(el: HTMLElement) {
  const original = el.textContent ?? '';
  const match = original.match(/[\d,]+(?:\.\d+)?/);
  if (!match) return;
  const value = Number(match[0].replaceAll(',', ''));
  const digits = match[0].split('.')[1]?.length ?? 0;
  const format = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: digits, maximumFractionDigits: digits,
    useGrouping: match[0].includes(','),
  });
  const state = {value: 0};
  const restore = () => { el.textContent = original; };
  gsap.to(state, {
    value, ease: t.ease, duration: t.reveal,
    onUpdate: () => { el.textContent = original.replace(match[0], format.format(state.value)); },
    onComplete: restore, onInterrupt: restore,
  });
  return restore;
}

export function MagneticButton(button: HTMLElement, tilt = false) {
  const x = gsap.quickTo(button, tilt ? 'rotationY' : 'x', {duration: t.ui, ease: t.ease});
  const y = gsap.quickTo(button, tilt ? 'rotationX' : 'y', {duration: t.ui, ease: t.ease});
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const rect = button.getBoundingClientRect();
    const offset = (value: number) => gsap.utils.clamp(-1, 1, value * 2 - 1);
    x(offset((e.clientX - rect.left) / rect.width) * (tilt ? t.tilt : 7));
    y(offset((e.clientY - rect.top) / rect.height) * (tilt ? -t.tilt : 4));
  };
  const reset = () => { x(0); y(0); };
  button.addEventListener('pointermove', move);
  button.addEventListener('pointerleave', reset);
  return () => {
    button.removeEventListener('pointermove', move);
    button.removeEventListener('pointerleave', reset);
  };
}
