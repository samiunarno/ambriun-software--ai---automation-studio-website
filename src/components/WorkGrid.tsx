'use client';

import { StudioImage, modernCover } from '@/components/StudioImage';
import React, { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useGSAP } from '@gsap/react';
import { CASE_STUDIES, type CaseStudy, type CaseStudyCategory } from '@/content/work';
import { work } from '@/content/pages';
import { filterCaseStudies } from '@/lib/validation';
import { gsap, ScrollTrigger, Draggable, InertiaPlugin, Flip } from '@/motion/gsapSetup';
import { MOTION_CONFIG as M, interfaceMotion as I, media as mq } from '@/motion/config';
import { useMotionPaused, useScrollDeferred } from '@/motion/preferences';
import { PortfolioEffect } from '@/three/PortfolioEffect';
import styles from '@/layouts/work.module.css';

type Cover = Pick<CaseStudy, 'slug' | 'image' | 'imageAlt'>;

export function ProjectCover({ study, detail = false }: { study: Cover; detail?: boolean }) {
  const paused = useMotionPaused();
  const cover = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const frame = cover.current;
    if (!frame || !detail || paused) return;
    const modes = gsap.matchMedia();
    modes.add(mq.desktop + ' and ' + mq.motion, () => {
      gsap.fromTo(frame.querySelector('img'), {y:-M.distance.parallaxSlow}, {
        y:M.distance.parallaxSlow, ease:'none',
        scrollTrigger:{trigger:frame, start:'top bottom', end:'bottom top', scrub:true},
      });
    });
    return () => modes.revert();
  }, {scope:cover, dependencies:[paused,detail], revertOnUpdate:true});
  return (
    <motion.div
      ref={cover}
      layoutId={paused ? undefined : 'cover-' + study.slug}
      transition={M.spring.gentle}
      className={styles.cover}
      data-detail={detail}
    >
      <StudioImage loading={detail ? 'eager' : 'lazy'} src={study.image} alt={study.imageAlt} draggable={false} />
      {!detail && !paused && <PortfolioEffect src={modernCover(study.image)} />}
    </motion.div>
  );
}

export function WorkGrid({ home = false }: { home?: boolean }) {
  const [category, setCategory] = useState<CaseStudyCategory>('All');
  const [slide, setSlide] = useState(0);
  const cases = filterCaseStudies(category, CASE_STUDIES);
  const scope = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const waiting = useScrollDeferred(scope);
  const navigate = useRef<(position: number) => void>(() => {});
  const paused = useMotionPaused();

  const { contextSafe } = useGSAP({ scope });
  const select = contextSafe((next: CaseStudyCategory) => {
    if (next === category || !track.current) return;
    const grid = track.current;
    const cards = Array.from(grid.children);
    const enabled = !paused && window.matchMedia('(min-width: 768px)').matches;
    const before = enabled && Flip.getState(cards);
    flushSync(() => {
      setCategory(next);
      setSlide(0);
    });
    if (before) {
      Flip.from(before, {
        targets: Array.from(grid.children),
        scale: true,
        duration: M.duration.reveal,
        ease: M.ease.gsap,
        onEnter: targets => gsap.fromTo(targets, { opacity: 0, y: M.distance.revealY }, {
          y: 0, opacity: 1, duration: M.duration.reveal, ease: M.ease.gsap,
        }),
      });
    }
    ScrollTrigger.refresh();
  });

  useGSAP(() => {
    const grid = track.current;
    if (!grid || waiting || cases.length < 2) return;
    const media = gsap.matchMedia();
    media.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', context => {
      let active = 0;
      const indexOf = (x: number) => gsap.utils.clamp(0, cases.length - 1, Math.round(-x / grid.clientWidth));
      const xOf = (index: number) => -index * grid.clientWidth;
      const [drag] = Draggable.create(grid, {
        type: 'x',
        bounds: { minX: xOf(cases.length - 1), maxX: 0 },
        inertia: true,
        allowNativeTouchScrolling: true,
        dragClickables: true,
        maxDuration: M.duration.reveal,
        snap: (x: number) => xOf(indexOf(x)),
        onRelease() { InertiaPlugin.getByTarget(grid)?.kill(); },
        onDragEnd() {
          active = indexOf(this.endX);
          setSlide(active);
        },
      });
      // Draggable restarts velocity tracking on press. Avoid retaining idle routes.
      InertiaPlugin.getByTarget(grid)?.kill();
      const adjust = () => {
        drag.applyBounds({ minX: xOf(cases.length - 1), maxX: 0 });
        gsap.set(grid, { x: xOf(active) });
        drag.update();
      };
      const go = (pos: number) => {
        active = gsap.utils.clamp(0, cases.length - 1, pos);
        setSlide(active);
        gsap.to(grid, { x: xOf(active), duration: M.duration.reveal, ease: M.ease.gsap, overwrite: true, onComplete() { drag.update(); } });
      };
      const seek = context.add('seek', go);
      navigate.current = index => seek(index);
      const reflow = context.add('reflow', adjust);
      const size = new ResizeObserver(() => reflow());
      size.observe(grid);
      return () => {
        navigate.current = () => {};
        drag.kill();
        InertiaPlugin.getByTarget(grid)?.kill();
        size.disconnect();
        setSlide(0);
      };
    });
    return () => media.revert();
  }, { scope, dependencies: [waiting, cases.length], revertOnUpdate: true });

  return (
    <div ref={scope} className={styles.projects} data-paused={paused}
      onKeyDown={event => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
        const target = event.target as HTMLElement;
        if (paused || cases.length < 2 || target.closest('[role="group"]') ||
            !window.matchMedia('(max-width: 767px)').matches) return;
        event.preventDefault();
        const next = slide + (event.key === 'ArrowRight' ? 1 : -1);
        if (next < 0 || next >= cases.length) return;
        if (track.current?.contains(target)) {
          // The focused link's onFocus moves the track. Enter must open that same case.
          track.current.children[next]?.querySelector('a')?.focus({ preventScroll: true });
        } else navigate.current(next);
      }}>
      <div className={styles.bar}>
        <div className={styles.filters} role="group" aria-label={work.filter}>
          {work.categories.map(item => (
            <motion.button key={item} type="button" aria-pressed={category === item} onClick={() => select(item)}
              whileTap={paused ? undefined : { scale: I.distance.intro }} transition={M.spring.snappy}>
              {item}
            </motion.button>
          ))}
        </div>
        {cases.length > 1 && !paused && (
          <div className={styles.controls}>
            <button type="button" aria-label={work.previous} onClick={() => navigate.current(slide - 1)} disabled={!slide}><ArrowLeft size={17} /></button>
            <span aria-live="polite">{slide + 1} / {cases.length}</span>
            <button type="button" aria-label={work.next} onClick={() => navigate.current(slide + 1)} disabled={slide === cases.length - 1}><ArrowRight size={17} /></button>
          </div>
        )}
      </div>
      <div className={styles.viewport}>
        <div className={styles.grid} ref={track}>
          {cases.map((study, i) => (
            <div key={study.slug} data-flip-id={study.slug} className={styles.cell}>
              <Link href={'/work/' + study.slug} className={styles.item} data-cursor="View"
                onFocus={e => {
                  if (e.target.matches(':focus-visible')) navigate.current(i);
                }}>
                <ProjectCover study={study} />
                <div className={styles.label}><span>{study.category}</span>{study.timeline}</div>
                <h3>{study.shortTitle}</h3>
                <p>{home ? study.industry : study.summaryParagraphs[0]}</p>
                <span className={styles.read}>{home ? work.readCase : work.read}<ArrowUpRight size={17} /></span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
