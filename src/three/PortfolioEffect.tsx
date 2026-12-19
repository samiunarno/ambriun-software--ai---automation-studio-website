'use client';

import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { media, MOTION_CONFIG } from '@/motion/config';
import { Stage, useLevel, useOnscreen } from './Stage';

const Ripple = lazy(() => import('./Ripple'));

export function PortfolioEffect({src}: { src: string }) {
  const host = useRef<HTMLSpanElement>(null);
  const level = useLevel();
  const visible = useOnscreen(host);
  const [hover, setHover] = useState(false);
  const position = useRef({x:.5, y:.5});
  useEffect(() => {
    const frame = host.current?.parentElement;
    if (!visible || !frame || !level || level === 'low' || !matchMedia(media.desktop).matches || !matchMedia(media.fine).matches) return;
    const sample = (event: PointerEvent) => {
      const { left, top, width, height } = frame.getBoundingClientRect();
      position.current.x = (event.clientX - left) / width;
      position.current.y = 1 - (event.clientY - top) / height;
    };
    const enter = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      sample(event);
      setHover(true);
    };
    const leave = () => setHover(false);
    frame.addEventListener('pointerenter', enter);
    frame.addEventListener('pointermove', sample);
    frame.addEventListener('pointerleave', leave);
    return () => {
      frame.removeEventListener('pointerenter', enter);
      frame.removeEventListener('pointermove', sample);
      frame.removeEventListener('pointerleave', leave);
      leave();
    };
  }, [level,visible]);
  return (
    <span aria-hidden className="absolute inset-0 pointer-events-none" ref={host}>
      {visible && <Stage><AnimatePresence>
        {hover && <motion.span key={src} className="absolute inset-0"
          initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
          transition={{duration:MOTION_CONFIG.duration.micro}}>
          <Suspense fallback={null}><Ripple src={src} position={position.current} /></Suspense>
        </motion.span>}
      </AnimatePresence></Stage>}
    </span>
  );
}
