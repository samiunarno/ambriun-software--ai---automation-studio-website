'use client';

import { createContext, useContext, useEffect, useLayoutEffect, useState, useSyncExternalStore } from 'react';
import { media, MOTION_CONFIG } from './config';

const STORAGE_KEY = 'bbl-motion-paused';
const initial = { paused: false, reduced: false, toggle: () => {} };
export const MotionPreferences = createContext(initial);
const useClientLayout = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

function subscribe(change: () => void) {
  const query = window.matchMedia(media.reduced);
  query.addEventListener('change', change);
  return () => query.removeEventListener('change', change);
}
const systemReduced = () => window.matchMedia(media.reduced).matches;
const serverReduced = () => false;

export function useMotionSettings() {
  const reduced = useSyncExternalStore(subscribe, systemReduced, serverReduced);
  const [paused, setPaused] = useState(false);
  useClientLayout(() => {
    try {
      setPaused(window.localStorage.getItem(STORAGE_KEY) === 'true');
    } catch { /* Storage can be disabled by the visitor. */ }
  }, []);
  const toggle = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, String(!paused));
    } catch { /* The setting will apply for this tab only. */ }
    setPaused(!paused);
  };
  useClientLayout(() => {
    const root = document.documentElement;
    root.dataset.motion = reduced ? 'reduced' : paused ? 'paused' : 'active';
    return () => { delete root.dataset.motion; };
  }, [reduced, paused]);
  return { paused, reduced, toggle };
}

export function useMotionPaused() {
  const { paused, reduced } = useContext(MotionPreferences);
  return paused || reduced;
}

// Avoid constructing offscreen timelines during phone startup. Once a section
// is near, ScrollTrigger handles it in both directions until route cleanup.
export function useScrollDeferred(ref: React.RefObject<Element | null>, selector?: string) {
  const paused = useMotionPaused();
  const [ready, setReady] = useState(() =>
    typeof window !== 'undefined' && !matchMedia(media.mobile).matches && !matchMedia(media.reduced).matches
  );
  useEffect(() => {
    if (ready || paused) return;
    const element = selector ? ref.current?.querySelector(selector) : ref.current;
    if (!element || !('IntersectionObserver' in window)) {
      setReady(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && entry.boundingClientRect.bottom >= 0) return;
      observer.disconnect();
      setReady(true);
    // The client strip sits just below the hero on phones. Starting it early
    // would measure the entire page while the first screen is still painting.
    }, { rootMargin: selector ? '0px' : MOTION_CONFIG.scroll.prepare });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ready, paused, ref, selector]);
  return paused || !ready;
}
