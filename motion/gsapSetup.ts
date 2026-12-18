'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { Flip } from 'gsap/Flip';

let isRegistered = false;

export function registerGsapPlugins() {
  if (typeof window === 'undefined' || isRegistered) return;
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, Flip);
  ScrollTrigger.config({
    ignoreMobileResize: true,
  });
  isRegistered = true;
}

export { gsap, ScrollTrigger, ScrollToPlugin, Flip };
