'use client';

import { useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { calculator as copy } from '@/content/pricing';
import { estimate } from '@/lib/calculator';
import { track } from '@/lib/events';
import s from './Calculator.module.css';

const defaults = Object.fromEntries(copy.fields.map(field => [field.key, String(field.value)]));
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 });

export function Calculator() {
  const [fields, setFields] = useState(defaults);
  const tracked = useRef(false);
  const { weekly, share, rate, deal } = fields;
  const result = estimate(Number(weekly), Number(share), Number(rate), Number(deal));

  function update(key: string, value: string) {
    if (!tracked.current) {
      track('calculator_use');
      tracked.current = true;
    }
    setFields(previous => ({ ...previous, [key]: value }));
  }

  return (
    <section className={`section ${s.calculator}`} id="calculator">
      <div className={`wrap ${s.columns}`}>
        <div>
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2>{copy.title}</h2>
          <div className={s.inputs}>
            {copy.fields.map(({ key, label, unit, max, step }) => {
              const inputId = 'amount-' + key;
              const value = fields[key];
              const limit = unit === '%' ? max : Math.max(max, Number(value));
              const unitLabel = unit ? ' (' + unit + ')' : '';
              return (
                <div className={s.field} key={key}>
                  <label htmlFor={inputId}>
                    {label}<span className="sr-only">{unitLabel}</span>
                  </label>
                  <div className={s.number}>
                    <input
                      type="number"
                      id={inputId}
                      min={0}
                      max={unit === '%' ? max : undefined}
                      step={key === 'weekly' ? 1 : 'any'}
                      value={value}
                      onChange={event => {
                        const raw = event.currentTarget.value;
                        const number = key === 'weekly' ? Math.round(Number(raw)) : Number(raw);
                        if (!raw) update(key, '');
                        else if (number < 0) update(key, '0');
                        else if (unit === '%' && number > max) update(key, String(max));
                        else update(key, key === 'weekly' ? String(number) : raw);
                      }}
                      onBlur={() => { if (!value) update(key, '0'); }}
                    />
                    {unit && <span aria-hidden="true">{unit}</span>}
                  </div>
                  <input
                    className={s.slider}
                    type="range"
                    aria-label={copy.range + ' ' + label + unitLabel}
                    aria-valuetext={value + ' ' + unit}
                    min={0}
                    max={limit}
                    step={Number(value) % step === 0 ? step : 'any'}
                    value={Number(value)}
                    onChange={event => update(key, event.currentTarget.value)}
                  />
                </div>
              );
            })}
          </div>
          <button type="button" className="text-link" onClick={() => setFields(defaults)}>
            <RotateCcw size={16} aria-hidden="true" />{copy.reset}
          </button>
        </div>
        <div className={s.result}>
          <p className="eyebrow">{fields === defaults ? copy.sample : copy.custom}</p>
          <p id="estimate-label">{copy.estimate}</p>
          <output className={result >= 100000 ? s.large : undefined} aria-labelledby="estimate-label" aria-live="polite">
            {usd.format(result)}
          </output>
          <p>{copy.disclaimer}</p>
          <p className={s.formula}>{copy.formula}</p>
        </div>
      </div>
    </section>
  );
}
