'use client';

import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import Link from 'next/link';
import { ArrowRight, Rows3 } from 'lucide-react';
import { Mark } from '@/components/Brand';
import { useCases as copy } from '@/content/use-cases';
import s from './UseCases.module.css';

export function UseCases() {
  const [selected, setSelected] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const count = copy.examples.length;

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const keys: Record<string, number> = {
      ArrowRight: (index + 1) % count,
      ArrowLeft: (index + count - 1) % count,
      Home: 0,
      End: count - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = keys[event.key];
    setSelected(next);
    buttons.current[next]?.focus();
  }

  return (
    <>
      <div className={s.tabs} role="tablist" aria-label={copy.tabLabel}>
        {copy.examples.map(({ title }, index) => (
          <button
            type="button"
            role="tab"
            key={title}
            ref={node => { buttons.current[index] = node; }}
            id={'case-tab-' + index}
            aria-controls={'case-panel-' + index}
            aria-selected={selected === index}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={event => move(event, index)}
          >
            {title}
          </button>
        ))}
      </div>
      {copy.examples.map(({ title, pain, lines, record, preset }, index) => (
        <div
          key={title}
          role="tabpanel"
          tabIndex={0}
          id={'case-panel-' + index}
          aria-labelledby={'case-tab-' + index}
          hidden={selected !== index}
        >
          <div className={s.head}>
            <h2>{pain}</h2>
            <small>{copy.sample}</small>
          </div>
          <div className={s.layout}>
            <ol className={s.lines}>
              {lines.map((line, position) => (
                <li key={line}>
                  <span className="eyebrow">
                    {position % 2 === 1 && <Mark className={s.mark} />}
                    {position % 2 === 0 ? copy.buyer : copy.assistant}
                  </span>
                  <p>{line}</p>
                </li>
              ))}
            </ol>
            <aside className={s.record}>
              <h3><Rows3 size={22} aria-hidden="true" />{copy.sheet}</h3>
              <dl>
                {record.map(([field, value]) => (
                  <div key={field}>
                    <dt className="muted">{field}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <Link className="text-link" href={'/product?business=' + preset + '#demo'}>
                {copy.tryDemo}<ArrowRight size={16} aria-hidden />
              </Link>
            </aside>
          </div>
        </div>
      ))}
    </>
  );
}
