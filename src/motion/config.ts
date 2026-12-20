export const MOTION_CONFIG = {
  // Signature easing curves
  ease: {
    gsap: 'expo.out',
    gsapInOut: 'power3.inOut',
    css: 'cubic-bezier(0.16, 1, 0.3, 1)',
    framer: [0.16, 1, 0.3, 1] as const,
  },
  // Framer Motion spring presets
  spring: {
    snappy: { type: 'spring' as const, stiffness: 380, damping: 32, mass: 0.9 },
    gentle: { type: 'spring' as const, stiffness: 220, damping: 28, mass: 1 },
  },
  // Durations in seconds
  duration: {
    micro: 0.18,
    reveal: 0.65,
    section: 0.95,
    preloaderMax: 0.72,
  },
  // Staggers in seconds
  stagger: {
    tight: 0.04,
    normal: 0.06,
    relaxed: 0.08,
  },
  // Distances & limits
  distance: {
    revealY: 26,
    tiltMaxDeg: 6,
    magneticPx: 8,
    parallaxFast: 42,
    parallaxSlow: 18,
  },
  // ScrollTrigger defaults
  scroll: {
    start: 'top 84%',
    prepare: '240px 0px',
    end: 'bottom 20%',
  },
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export const SCENE_MOTION = {
  homeStart:'clamp(center 55%)', homeEnd:'center 18%', travel:3.5,
  orbitOffset:15, orbitScale:.8,
  cameraDolly: 0.18, cameraOrbit: 0.35, parallax: 0.085, drift: 0.045,
  float: 0.055, phaseSpeed: 0.6, recoil: 0.15, spread: 0.38, repel: 0.13, rotation: 0.24,
} as const;

export const media = {
  mobile: '(max-width: 1023px)',
  desktop: '(min-width: 1024px)',
  fine: '(hover: hover) and (pointer: fine)',
  reduced: '(prefers-reduced-motion: reduce)',
  motion: '(prefers-reduced-motion: no-preference)',
} as const;

export { HOME_MOTION } from './home';

export const interfaceMotion = {
  ease: 'power2.out',
  pointer: { expand: 1.75, label: 3.6, tapScale: 0.92, size: 16 },
  distance: { scroll: 1, intro: 0.95, image: 1.2 },
  delay: { preloader: 140 },
  sectionOffset: 0.3,
  trigger: 'top 94%',
} as const;

export const projectMotion = {
  cardStep: 4.8,
  cardOffset: 6,
  cardScale: .045,
  swipe: 42,
  revealScale: .985,
} as const;
