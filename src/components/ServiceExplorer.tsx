'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { serviceUI as copy, type ModuleDetailItem, type StackTabItem } from '@/content/studioServices';
import s from './Service.module.css';

export function ServiceNavigation({ anchors }: { anchors: [string, string][] }) {
  const [current, setCurrent] = useState('');
  const rail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sections = anchors.map(([id]) => document.getElementById(id));
    const update = () => {
      const previous = sections.filter(el => el && el.getBoundingClientRect().top <= 185);
      const active = previous[previous.length - 1];
      setCurrent(active?.id ?? '');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [anchors]);
  useEffect(() => {
    const row = rail.current;
    if (!row) return;
    const active = row.querySelector<HTMLElement>('[aria-current]');
    if (active) row.scrollLeft = active.offsetLeft - (row.clientWidth - active.offsetWidth) / 2;
    else row.scrollLeft = 0;
  }, [current]);

  return (
    <nav className={s.nav} aria-label={copy.nav}>
      <div className="wrap" ref={rail}>
        {anchors.map(([id, label]) =>
          <a key={id} href={'#' + id} aria-current={current === id ? 'location' : undefined}>{label}</a>
        )}
      </div>
    </nav>
  );
}

export function ServiceExplorer({items}: {items: (StackTabItem | ModuleDetailItem)[]}) {
  const [index, select] = useState(0);
  const item = items[index];
  return (
    <div className={s.explorer}>
      <div className={s.options} role="group" aria-label={'features' in item ? copy.select : copy.stack}>
        {items.map((option, i) =>
          <button key={option.id} type="button" aria-pressed={i === index} onClick={() => select(i)}>
            <span>{option.label}{'sublabel' in option && <small>{option.sublabel}</small>}</span>
            <ArrowRight size={18} aria-hidden />
          </button>
        )}
      </div>
      <div className={s.panel} data-change={index} aria-live="polite">
        <h3>{'features' in item ? item.title : item.heading}</h3>
        <p>{item.description}</p>
        <ul className={s.checks}>
          {('features' in item ? item.features : item.highlights).map(point =>
            <li key={point}><Check size={17} aria-hidden />{point}</li>)}
        </ul>
        {'technologies' in item && <dl className={s.tech}>
          {item.technologies.map(tech => <div key={tech.name}><dt>{tech.name}</dt><dd>{tech.role}</dd></div>)}
        </dl>}
      </div>
    </div>
  );
}
