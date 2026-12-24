'use client';

import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(useGSAP, SplitText);

// Keep scroll and drag out of the critical path.
export async function scrollPlugin() {
  const { ScrollTrigger } = await import('gsap/ScrollTrigger');
  gsap.registerPlugin(ScrollTrigger);
  return ScrollTrigger;
}

export async function dragPlugin() {
  const { Draggable } = await import('gsap/Draggable');
  gsap.registerPlugin(Draggable);
  return Draggable;
}

export { gsap, SplitText, useGSAP };
