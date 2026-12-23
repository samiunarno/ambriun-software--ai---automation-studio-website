'use client';

import { useState } from 'react';
import { work } from '@/content/work';
import { Inventory, Payroll, Assistant } from './StudioDemos';
import { InnerLink } from './Inner';
import studio from './Studio.module.css';
import s from './UseCases.module.css';

const previews = [Inventory, Payroll, Assistant];

export function WorkExamples() {
  const [selected, select] = useState(0);
  const Preview = previews[selected];
  const example = work.examples[selected];
  return (
    <section className="mb-20 border-y border-[var(--line)] py-10">
      <div className={s.tabs} role="group" aria-label={work.group}>
        {work.examples.map(({name}, index) =>
          <button key={name} type="button" aria-pressed={index === selected} onClick={() => select(index)}>
            {name}
          </button>
        )}
      </div>
      <div data-change={selected} className="mt-10 grid items-center gap-8 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div className="space-y-5">
          <h2 aria-live="polite">{example.title}</h2>
          <p className="muted">{example.detail}</p>
          <InnerLink href={example.href}>{example.action}</InnerLink>
        </div>
        <div className={studio.body + " min-w-0"}><Preview /></div>
      </div>
    </section>
  );
}
