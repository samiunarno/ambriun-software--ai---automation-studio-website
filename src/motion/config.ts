export const motionTokens = {
  ease: [0.2, 0.8, 0.2, 1] as const,
  duration: { feedback: .18, reveal: .52, route: .32 },
  stagger: .06,
  lift: 16,
  spring: { stiffness: 320, damping: 32 },
};

export const timing = {
  ui: .25, reveal: .8, hero: 1, ease: 'power3.out', stagger: .08,
  desktop: '(min-width: 900px) and (min-height: 600px)',
  pointer: '(min-width: 900px) and (min-height: 600px) and (hover: hover) and (pointer: fine)',
  allowed: '(prefers-reduced-motion: no-preference)',
  lift: 16, tilt: 6, pinLength: 1.5, marqueeSpeed: 32,
} as const;
