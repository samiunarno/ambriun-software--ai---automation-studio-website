import { SCENE_MOTION } from '@/motion/config';

export const motion = {
  ...SCENE_MOTION,
  poses: 4, hold: .11, phaseStep: .17,
  homeEnd: 'bottom 18%',
  ambientGain: .65,
  idlePointer: 3,
} as const;

export interface Driver {
  progress: number;
  x: number;
  y: number;
}

export function driver(): Driver {
  return {progress:0, x:motion.idlePointer, y:motion.idlePointer};
}

/** Short holds between the three morphs make the shapes legible on scroll. */
export function pose(progress: number) {
  const position = progress * (motion.poses - 1);
  const start = Math.floor(position);
  const t = (position - start - motion.hold) / (1 - 2*motion.hold);
  return start + Math.min(1,Math.max(0,t));
}
