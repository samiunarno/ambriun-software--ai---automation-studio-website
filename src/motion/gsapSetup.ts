'use client';

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { Flip } from 'gsap/Flip';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { Observer } from 'gsap/Observer';
import { CustomEase } from 'gsap/CustomEase';

let isRegistered = false;
export function registerGsapPlugins() {
  if (typeof window === 'undefined' || isRegistered) return;
  gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin, Flip, SplitText,
    DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin, ScrambleTextPlugin,
    InertiaPlugin, Draggable, Observer, CustomEase);
  ScrollTrigger.config({ ignoreMobileResize: true });
  isRegistered = true;
}

registerGsapPlugins();

export {
  gsap, useGSAP, ScrollTrigger, ScrollToPlugin, Flip, SplitText, DrawSVGPlugin, MorphSVGPlugin,
  MotionPathPlugin, ScrambleTextPlugin, InertiaPlugin, Draggable, Observer, CustomEase,
};
