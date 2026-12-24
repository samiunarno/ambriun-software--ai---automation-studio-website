'use client';

import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(useGSAP, SplitText);

// Keep scroll and drag out of the critical path.
let scroll: ReturnType<typeof loadScroll> | undefined;
export function scrollPlugin() {
  return scroll ??= loadScroll();
}

async function loadScroll() {
  const { ScrollTrigger } = await import('gsap/ScrollTrigger');
  gsap.registerPlugin(ScrollTrigger);
  return ScrollTrigger;
}

let drag: ReturnType<typeof loadDrag> | undefined;
export function dragPlugin() {
  return drag ??= loadDrag();
}

async function loadDrag() {
  const { Draggable } = await import('gsap/Draggable');
  gsap.registerPlugin(Draggable);
  return Draggable;
}

export { gsap, SplitText, useGSAP };
