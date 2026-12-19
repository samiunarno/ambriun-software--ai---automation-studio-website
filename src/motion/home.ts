/** Home section choreography. Durations are in seconds, distances in CSS pixels. */
export const HOME_MOTION = {
  header: { collapseAt: 72, directionThreshold: 16, compactPercent: 12, slide: .24 },
  hero: { enter: 106, scale: .95, introDelay: .26, buttonsDelay: .33, badgesDelay: .43 },
  logoBelt: { duration: 50 },
  channel: { scrub: .38 },
  step: { start: 'center center', fade: .65 },
  story: { dragResistance: .88, inertiaMax: .42 },
  hover: { tapScale: .975, magnetRadius: 5, tilt: 2.3, lift: 4 },
  gallery: { speed: 3.2 },
} as const;
