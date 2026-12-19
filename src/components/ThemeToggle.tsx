'use client';

import { useSyncExternalStore } from 'react';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'motion/react';
import { MOTION_CONFIG as M, interfaceMotion as I } from '@/motion/config';
import { ui } from '@/content/interface';
import { useMotionPaused } from '@/motion/preferences';

const event = 'studio-theme-change';
const subscribe = (fn: () => void) => {
  window.addEventListener(event, fn);
  return () => window.removeEventListener(event, fn);
};
const isLight = () => document.documentElement.dataset.theme === 'light';

export function ThemeToggle() {
  const light = useSyncExternalStore(subscribe, isLight, () => false);
  const paused = useMotionPaused();
  return <motion.button type="button" className="theme-toggle" aria-label={ui.theme}
    aria-pressed={light} title={ui.theme}
    whileTap={paused ? undefined : { scale: I.pointer.tapScale }} transition={M.spring.snappy}
    onClick={() => {
      const theme = light ? 'dark' : 'light';
      document.documentElement.dataset.theme = theme;
      try { localStorage.setItem('studio-theme', theme); } catch {}
      window.dispatchEvent(new Event(event));
    }}>
    {light ? <Moon size={18} aria-hidden/> : <Sun size={18} aria-hidden/>}
  </motion.button>;
}
