'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '@/motion/gsapSetup';
import { interfaceMotion as UI } from '@/motion/config';
import { useMotionPaused } from '@/motion/preferences';

type Entry = { id: string; label: string };

export function SectionRail({ entries, article = false, label }: { entries: readonly Entry[]; label?: string; article?: boolean }) {
  const paused = useMotionPaused();
  const rail = useRef<HTMLElement>(null);
  const [active, setActive] = useState(entries[0]?.id);
  const ids = entries.map(item => item.id).join(' ');
  useEffect(() => {
    const container = rail.current?.closest('.interior');
    if (!container) return;
    const sections = ids.split(' ').map(id => container.querySelector('#' + id));
    let observer: IntersectionObserver;
    const connect = () => {
      observer?.disconnect();
      const line = Math.round(Math.max(window.innerHeight * UI.sectionOffset, 158));
      const bottom = Math.max(0, window.innerHeight - line - 2);
      observer = new IntersectionObserver(changes => {
        for (const change of changes) {
          if (change.isIntersecting) setActive(change.target.id);
        }
      }, { rootMargin: '-' + line + 'px 0px -' + bottom + 'px' });
      sections.forEach(section => section && observer.observe(section));
    };
    connect();
    window.addEventListener('resize', connect);
    return () => { window.removeEventListener('resize', connect); observer.disconnect(); };
  }, [ids]);

  useEffect(() => {
    const current = rail.current?.querySelector<HTMLElement>('[aria-current]');
    const list = current?.parentElement;
    if (!list || !current) return;
    if (list.scrollWidth > list.clientWidth) {
      list.scrollLeft = current.offsetLeft - (list.clientWidth - current.offsetWidth) / 2;
    }
  }, [active]);

  useGSAP(() => {
    const story = rail.current?.closest('article');
    if (!story || paused) return;
    gsap.from('.reading-line', {
      scaleX: 0, ease: 'none',
      scrollTrigger: { trigger: story, scrub: true, start: 'top top', end: 'bottom bottom' },
    });
  }, { scope: rail, dependencies:[paused], revertOnUpdate:true });

  function jump(id: string) {
    const section = rail.current?.closest('.interior')?.querySelector<HTMLElement>('#' + id);
    if (!section) return;
    setActive(id);
    section.focus({ preventScroll:true });
    section.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  return (
    <nav ref={rail} className={article ? 'reading-rail' : 'service-rail'} aria-label={label ?? (article ? 'Table of contents' : 'Service sections')}>
      <div className={article ? 'reading-list' : 'service-list wrap'}>
        {entries.map(({ id, label }) => (
          <button key={id} type="button" onClick={() => jump(id)}
            aria-current={active === id ? 'location' : undefined} aria-controls={id}>{label}</button>
        ))}
      </div>
      {article && !paused && <div aria-hidden className="reading-line" />}
    </nav>
  );
}
