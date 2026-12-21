'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { usePathname } from 'next/navigation';
import { ui } from '@/content/interface';
import { MOTION_CONFIG as M, interfaceMotion as I, media } from '@/motion/config';
import { useMotionPaused } from '@/motion/preferences';

function Cursor() {
  const x = useSpring(-100, M.spring.snappy);
  const y = useSpring(-100, M.spring.snappy);
  const [label, setLabel] = useState('');
  const [over, setOver] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia(media.fine);
    let last: Element | null = null;
    let visible = false;
    const hide = () => {
      last = null;
      visible = false;
      setShown(false);
    };
    const move = (e: PointerEvent) => {
      if (!fine.matches || e.pointerType === 'touch') return;
      if (!visible) {
        x.jump(e.clientX);
        y.jump(e.clientY);
        setShown(true);
        visible = true;
      }
      x.set(e.clientX);
      y.set(e.clientY);
      if (last === e.target) return;
      last = e.target as Element;
      setLabel(last.closest<HTMLElement>('[data-cursor]')?.dataset.cursor || '');
      setOver(Boolean(last.closest('a,button,input,textarea,select,summary,[role="button"]')));
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    document.addEventListener('scroll', hide, { passive: true });
    window.addEventListener('blur', hide);
    fine.addEventListener('change', hide);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', hide);
      document.removeEventListener('scroll', hide);
      window.removeEventListener('blur', hide);
      fine.removeEventListener('change', hide);
    };
  }, [x, y]);

  return (
    <motion.div aria-hidden className="pointer-events-none fixed top-0 left-0 z-[90] hidden [@media(hover:hover)_and_(pointer:fine)]:grid place-items-center"
      style={{ x, y }} initial={false} animate={{ opacity: shown ? 1 : 0 }} transition={{ duration: M.duration.micro }}>
      <motion.div
        className={`absolute rounded-full border border-[#c590ff9c] ${label ? 'bg-[#502dd2]' : ''}`}
        style={{ width: I.pointer.size, height: I.pointer.size }}
        animate={{ scale: label ? I.pointer.label : over ? I.pointer.expand : 1 }} transition={M.spring.snappy}
      />
      {label && <span className="absolute text-xs font-medium text-white">{label}</span>}
    </motion.div>
  );
}

export function RouteProgressAndCursor() {
  const pathname = usePathname();
  const paused = useMotionPaused();
  const progress = useMotionValue(0);
  const bar = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState('');
  useEffect(() => {
    const content = document.getElementById('main');
    if (!content || paused) return;
    let frame = 0;
    let max = 0;
    let markers: { start: number; title: string }[] = [];
    let active = '';
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const ratio = max <= 0 ? 0 : Math.min(1, Math.max(0, y / max));
      progress.set(ratio);
      bar.current?.setAttribute('aria-valuenow', String(Math.round(100 * ratio)));
      const section = markers.find(m => m.start <= y)?.title ?? '';
      const name = y > window.innerHeight && y < max - window.innerHeight * I.sectionOffset ? section : '';
      if (name !== active) {
        active = name;
        setCurrent(active);
      }
    };
    const scroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const measure = () => {
      max = document.documentElement.scrollHeight - window.innerHeight;
      markers = Array.from(content.querySelectorAll('section')).flatMap(section => {
        const label = section.querySelector('.eyebrow')?.textContent?.trim();
        return label && label.length < 36
          ? [{ title: label, start: section.getBoundingClientRect().top + scrollY - innerHeight * I.sectionOffset }]
          : [];
      }).reverse();
      scroll();
    };
    const resizer = new ResizeObserver(measure);
    resizer.observe(document.body);
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', measure);
    measure();
    return () => {
      resizer.disconnect();
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', measure);
      cancelAnimationFrame(frame);
      setCurrent('');
    };
  }, [progress, pathname, paused]);
  if (paused) return null;
  return <>
    <motion.div ref={bar} role="progressbar" aria-label={ui.progress} aria-valuemin={0} aria-valuemax={100}
      aria-valuetext={current || undefined}
      className="pointer-events-none fixed inset-x-0 top-0 z-[75] h-[2px] origin-left bg-linear-to-r from-violet-600 to-violet-300"
      style={{ scaleX: progress }} />
    {current && <span aria-hidden className="fixed pointer-events-none z-20 left-5 top-1/2 -translate-y-1/2 rotate-180 font-mono uppercase tracking-widest text-[10px] text-[#a3acbc] [writing-mode:vertical-rl] hidden xl:block">{current}</span>}
    <Cursor />
  </>;
}
