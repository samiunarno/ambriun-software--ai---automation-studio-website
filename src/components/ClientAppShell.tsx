'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import { ui } from '@/content/interface';
import { MotionPreferences, useMotionSettings } from '@/motion/preferences';
import { usePageMotion, useScrollClock } from '@/motion/scroll';
import { interfaceMotion as I, MOTION_CONFIG as M } from '@/motion/config';
import { gsap, useGSAP } from '@/motion/gsapSetup';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Preloader } from './Preloader';
import { RouteProgressAndCursor } from './RouteProgressAndCursor';

function Curtain({ fromNavigation }: { fromNavigation: boolean }) {
  const wipe = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const el = wipe.current;
    if (!el || !fromNavigation) return;
    gsap.timeline().fromTo(el, { scaleY: 1 }, { scaleY: 0, ease: M.ease.gsap, duration: M.duration.reveal });
  }, { scope: wipe });
  if (!fromNavigation) return null;
  return <motion.div aria-hidden className="fixed inset-0 z-[35] pointer-events-none"
    initial={false} exit={{ opacity: 0 }} transition={{ duration: M.duration.micro }}>
    <div ref={wipe} className="absolute inset-0 origin-top bg-linear-to-b from-[#080f26] via-[#101831] to-[#6536fc] opacity-80" />
  </motion.div>;
}

function Page({ children, path }: { children: React.ReactNode; path: string }) {
  const scope = useRef<HTMLDivElement>(null);
  usePageMotion(scope, path);
  return <div ref={scope} data-route={path}>{children}</div>;
}

function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname() ?? '/';
  const scope = useRef<HTMLDivElement>(null);
  useScrollClock(scope);
  return (
    <div ref={scope} className="min-h-screen flex flex-col">
      <a href="#main" className="fixed top-3 left-3 z-[100] bg-violet-800 text-white rounded-lg p-3 -translate-y-[200%] focus:translate-y-0">{ui.skip}</a>
      <Preloader />
      <Navbar />
      <LayoutGroup id="studio">
        <main id="main" tabIndex={-1} className="flex-1">
          <Page path={path}>{children}</Page>
        </main>
      </LayoutGroup>
      <Footer />
      <RouteProgressAndCursor />
    </div>
  );
}

export function ClientAppShell({ children }: { children: React.ReactNode }) {
  const preferences = useMotionSettings();
  const { paused, reduced, toggle } = preferences;
  const path = usePathname() ?? '/';
  const previous = useRef(path);
  const navigated = path !== previous.current;
  useEffect(() => {
    if (previous.current === path) return;
    previous.current = path;
    const main = document.getElementById('main');
    if (!main || location.hash) return;
    const observe = new MutationObserver(focus);
    function focus() {
      const current = Array.from(document.querySelectorAll<HTMLElement>('main [data-route]'))
        .find(node => node.dataset.route === path);
      const heading = current?.querySelector('h1');
      if (!heading) return;
      observe.disconnect();
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
    observe.observe(main, { subtree: true, childList: true });
    focus();
    return () => observe.disconnect();
  }, [path]);
  const label = paused ? ui.resume : ui.pause;
  return (
    <MotionPreferences.Provider value={preferences}>
      <MotionConfig reducedMotion={paused ? 'always' : 'user'}>
        <Shell>{children}</Shell>
        {!paused && !reduced && <AnimatePresence initial={false}>
          <Curtain key={path} fromNavigation={navigated}/>
        </AnimatePresence>}
        {!reduced && <motion.button type="button" className="motion-toggle"
          aria-label={label} onClick={toggle} whileTap={{ scale: I.pointer.tapScale }}
          initial="rest" animate="rest" whileHover="show" whileFocus="show"
          transition={M.spring.snappy}>
          {paused ? <Play size={15} aria-hidden /> : <Pause size={15} aria-hidden />}
          <motion.span className="motion-hint" aria-hidden
            variants={{ rest: { opacity: 0, x: M.distance.magneticPx }, show: { opacity: 1, x: 0 } }}
            transition={M.spring.snappy}>{label}</motion.span>
        </motion.button>}
      </MotionConfig>
    </MotionPreferences.Provider>
  );
}
