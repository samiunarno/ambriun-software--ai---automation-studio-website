'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { Bot, CodeXml, Layers3, ArrowDown, ArrowUpRight, CircleCheck, MessageSquareText, ShieldCheck } from 'lucide-react';
import { studioHero as copy } from '@/content/studioHero';
import { BookLink } from './BookLink';
import { MotionSwitch } from './Header';
import { timing } from '@/motion/config';
import styles from './StudioHero.module.css';

const icons = [CodeXml, Layers3, Bot];
const benefits = [CircleCheck, ShieldCheck, MessageSquareText];

export function StudioHero() {
  const stage = useRef<HTMLElement>(null);
  const art = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const host = stage.current;
    const artwork = art.current;
    const target = canvas.current;
    if (!host || !artwork || !target || !window.WebGL2RenderingContext) return;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let dispose: (() => void) | undefined;
    // On phones the illustration starts below the headline. Only prepare WebGL
    // once the artwork is in view, leaving initial rendering to the poster.
    let entered = false;
    let version = 0;
    const sync = () => {
      const active = ++version;
      dispose?.();
      dispose = undefined;
      if (!entered || media.matches || document.documentElement.dataset.motion === 'paused') return;
      import('@/three/particles').then(({mountField}) => {
        if (active === version) dispose = mountField(target, host);
      }).catch(() => { delete target.dataset.ready; });
    };
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {attributes: true, attributeFilter: ['data-motion']});
    media.addEventListener('change', sync);
    const threshold = matchMedia('(max-width: 860px)').matches ? .6 : .1;
    const view = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < threshold) return;
      entered = true;
      view.disconnect();
      sync();
    }, {threshold});
    view.observe(artwork);
    return () => {
      version++;
      view.disconnect();
      observer.disconnect();
      media.removeEventListener('change', sync);
      dispose?.();
    };
  }, []);
  function setPose(pose?: number) {
    if (stage.current) stage.current.dataset.pose = pose && matchMedia(timing.pointer).matches ? String(pose) : '';
  }

  return (
    <section className={styles.hero} id="studio" aria-labelledby="studio-title" ref={stage}>
      <div className={'wrap ' + styles.body}>
        <div className={styles.copy}>
          <p className={styles.category}><i aria-hidden />{copy.category}</p>
          <h1 id="studio-title" aria-label={copy.lines.join(' ')}>{copy.lines.map(line => <span key={line}>{line} </span>)}</h1>
          <p data-intro className={styles.intro}>{copy.intro}</p>
          <div data-actions className={styles.actions}>
            <BookLink />
            <Link prefetch={false} className="text-link" href="/work">{copy.secondary}<ArrowUpRight size={17} aria-hidden /></Link>
          </div>
          <ul className={styles.benefits}>
            {copy.highlights.map((label, i) => {
              const Icon = benefits[i];
              return <li key={label}><Icon size={16} aria-hidden />{label}</li>;
            })}
          </ul>
        </div>
        <div className={styles.art} ref={art}>
          <div aria-hidden className={styles.field}>
            <canvas ref={canvas} />
            <picture>
              <source media="(max-width: 520px)" srcSet="/studio/orb-mobile.webp" />
              <Image alt="" src="/studio/orb.webp" width={960} height={960} unoptimized
                fetchPriority="high" loading="eager" draggable={false} />
            </picture>
          </div>
          {copy.services.map(({name,slug,pose}, i) => {
            const Icon = icons[i];
            return <Link data-chip prefetch={false} key={slug} className={styles.satellite} href={'/services/' + slug}
              onPointerEnter={event => { if (event.pointerType === 'mouse') setPose(pose); }}
              onPointerLeave={() => setPose()} onFocus={() => setPose(pose)} onBlur={() => setPose()}>
              <Icon size={20} aria-hidden /><span>{name}</span>
            </Link>;
          })}
        </div>
        <div className={styles.bottom}>
          <a href="#services" className={styles.explore}><ArrowDown size={17} aria-hidden />{copy.explore}</a>
          <MotionSwitch />
        </div>
      </div>
    </section>
  );
}
