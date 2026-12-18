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
    end: 'bottom 20%',
  },
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
