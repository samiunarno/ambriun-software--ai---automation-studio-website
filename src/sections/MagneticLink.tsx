'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { useMagnetic } from '@/motion/hooks';
import { useMotionPaused } from '@/motion/preferences';
import { HOME_MOTION as H, MOTION_CONFIG as M } from '@/motion/config';

export function MagneticLink({ href, children, secondary }: {
  href: string; children: React.ReactNode; secondary?: boolean;
}) {
  const el = useMagnetic<HTMLAnchorElement>(H.hover.magnetRadius);
  const paused = useMotionPaused();
  return (
    <Link ref={el} href={href} prefetch={false} className="inline-flex rounded-full">
      <motion.span whileTap={paused ? {} : { scale: H.hover.tapScale }}
        transition={M.spring.snappy} className={secondary ? 'btn-secondary' : 'btn-primary'}>
        {children}
      </motion.span>
    </Link>
  );
}
