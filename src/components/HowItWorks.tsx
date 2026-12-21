'use client';

import { useEffect, useRef } from 'react';
import { home } from '@/content/home';
import s from './HomeSteps.module.css';

export function HowItWorks() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const query = window.matchMedia('(min-width: 861px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)');
    let inView = false;
    const update = () => {
      const {top, height} = el.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (80 - top) / Math.max(1, height - innerHeight + 80)));
      el.style.setProperty('--progress', String(progress));
      el.querySelectorAll('li').forEach((li, i) => {
        li.toggleAttribute('data-done', progress >= i / (home.steps.length - 1));
      });
    };
    const sync = () => {
      const enabled = query.matches && document.documentElement.dataset.motion !== 'paused';
      el.toggleAttribute('data-pin', enabled);
      if (inView && enabled) {
        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
      } else {
        window.removeEventListener('scroll', update);
        window.removeEventListener('resize', update);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(el);
    const motion = new MutationObserver(sync);
    motion.observe(document.documentElement, { attributes: true, attributeFilter: ['data-motion'] });
    query.addEventListener('change', sync);
    sync();
    return () => {
      observer.disconnect();
      motion.disconnect();
      query.removeEventListener('change', sync);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <section id="how-it-works" className={s.steps} ref={section} aria-labelledby="process">
      <div className={`section ${s.pin}`}>
        <div className={`wrap ${s.content}`}>
          <h2 id="process">{home.how}</h2>
          <ol>
            {home.steps.map((step, i) => (
              <li key={step}>
                <span aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
