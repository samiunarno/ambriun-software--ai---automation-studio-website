'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Bot, Check, Boxes, CircleCheck, UsersRound, ChartNoAxesCombined, ArrowUp, Clock, RotateCcw } from 'lucide-react';
import { INDUSTRY_SOLUTIONS, studio } from '@/content/studio';
import { preview as copy, SHOPBOT_PRESETS, BRANCH_STOCK_DATA, INVENTORY_ROWS, demo } from '@/content/studioDemos';
import s from './Studio.module.css';

const messages = Object.entries(SHOPBOT_PRESETS);

export function Assistant() {
  const [choice, select] = useState(0);
  const [question,answer] = messages[choice];
  return (
    <div className={s.device}>
      <div className={s.line}><h3><Bot aria-hidden />{copy.chatTitle}</h3><small>{copy.sample}</small></div>
      <div className={s.messages} data-chat data-change={choice} aria-live="polite">
        <p>{question}</p>
        <p>{answer}</p>
        <span data-typing aria-hidden>{demo.typing}<i /><i /><i /></span>
      </div>
      <p>{copy.ask}</p>
      <div className={s.switches}>
        {copy.presets.map((name,i) =>
          <button type="button" aria-pressed={i===choice} key={name} onClick={() => select(i)}>{name}</button>)}
      </div>
    </div>
  );
}

export function Industries() {
  const [index, select] = useState(0);
  const industry = INDUSTRY_SOLUTIONS[index];
  return (
    <>
      <div className={s.industries} role="group" aria-label={studio.industries.tabs}>
        {INDUSTRY_SOLUTIONS.map(({name,id},i) =>
          <button type="button" key={id} aria-pressed={i===index} onClick={() => select(i)}>{name}</button>)}
      </div>
      <div className={s.split} data-change={index} aria-live="polite">
        <div className={s.industry}>
          <h3>{industry.headline}</h3><p>{industry.description}</p>
          <ul className={s.checks}>{industry.bullets.map(text =>
            <li key={text}><Check size={17} aria-hidden />{text}</li>)}</ul>
          <Link className="text-link" href={'/contact?need=' + encodeURIComponent(industry.name) + '#book'}>
            {industry.ctaLabel}<ArrowRight size={18} aria-hidden />
          </Link>
        </div>
        <div className={s.stack}>
          <p className="eyebrow">{studio.industries.stack}</p>
          {industry.stackItems.map(({title,subtitle,slug}) =>
            <Link href={'/services/' + slug} key={title}>
              <span><strong>{title}</strong><small>{subtitle}</small></span>
              <ArrowUpRight size={19} aria-hidden />
            </Link>)}
        </div>
      </div>
    </>
  );
}

const branches = Object.keys(BRANCH_STOCK_DATA) as (keyof typeof BRANCH_STOCK_DATA)[];
type StatsProps = { items: readonly (readonly [string, string, string?])[] };

function Stats({ items }: StatsProps) {
  return <dl className={s.stats}>{items.map(([title,value,delta]) =>
    <div key={title}><dt>{title}</dt><dd data-count>{value}</dd>{delta && <dd>{delta}</dd>}</div>)}</dl>;
}

export function Overview() {
  const [branch, setBranch] = useState(branches[0]);
  const [leave, setLeave] = useState(false);
  const stock = BRANCH_STOCK_DATA[branch];
  return (
    <div className={s.overview}>
      <div className={s.overviewMain}>
        <div className={s.line}><h3><ChartNoAxesCombined aria-hidden />{copy.sales}</h3><small>{copy.period} · {copy.sample}</small></div>
        <Stats items={copy.metrics} />
        <svg aria-hidden viewBox="0 0 500 85" preserveAspectRatio="none" className={s.curve}>
          <path d="M0 10H500 M0 30H500 M0 50H500 M0 70H500" stroke="currentColor" opacity=".13" />
          <path d={demo.salesCurve + ' V85 H0 Z'} fill="currentColor" opacity=".10" />
          <path data-trace pathLength={1} d={demo.salesCurve} stroke="currentColor" fill="none" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      </div>
      <div className={s.stock}>
        <h3><Boxes aria-hidden />{copy.stock}</h3>
        <div role="group" aria-label={copy.branch} className={s.switches}>
          {branches.map(name => <button type="button" key={name} aria-pressed={branch===name} onClick={() => setBranch(name)}>{name}</button>)}
        </div>
        <div data-change={branch} aria-live="polite">
          <strong>{stock.value}</strong>
          <meter aria-label={copy.stock} min={0} max={parseFloat(BRANCH_STOCK_DATA.Dhaka.value.slice(1))}
            value={parseFloat(stock.value.slice(1))} />
          <p>{stock.skus} · {stock.status}</p>
        </div>
      </div>
      <div className={s.attendance}>
        <div><h3><Clock size={18} aria-hidden />{copy.attendance}</h3><p>{copy.time}</p></div>
        <button type="button" onClick={() => setLeave(!leave)}>
          {leave ? <><Check size={16} aria-hidden />{copy.applied}</> : copy.leave}
        </button>
      </div>
      <div className={s.lead}>
        <div><h3><Bot size={20} aria-hidden />{copy.chatTitle}</h3><p>{copy.lead}</p></div>
        <small><CircleCheck size={16} aria-hidden />{copy.captured}</small>
      </div>
    </div>
  );
}

export function Inventory() {
  const [filter, setFilter] = useState('');
  const [draft, toggleDraft] = useState(false);
  const rows = INVENTORY_ROWS.filter(({branch}) => !filter || branch === filter);
  return (
    <div className={s.device}>
      <div className={s.line}><h3><Boxes aria-hidden />{copy.inventory}</h3><small>{copy.sample}</small></div>
      <Stats items={copy.stats} />
      <div className={s.switches} role="group" aria-label={copy.branch}>
        {['', ...INVENTORY_ROWS.map(row => row.branch)].map(branch =>
          <button type="button" key={branch} aria-pressed={filter===branch}
            onClick={() => setFilter(branch)}>{branch || copy.all}</button>)}
      </div>
      <table data-change={filter} aria-live="polite">
        <thead><tr>{copy.columns.map(text => <th key={text} scope="col">{text}</th>)}</tr></thead>
        <tbody>
          {rows.map(row =>
            <tr key={row.branch}><td>{row.product}</td><td>{row.branch}</td><td>{row.qty}</td><td>{row.status}</td></tr>)}
        </tbody>
      </table>
      <div className={s.bottom}>
        <button type="button" aria-expanded={draft} onClick={() => toggleDraft(!draft)}>
          {draft ? copy.close : copy.request}<ArrowUp size={15} aria-hidden />
        </button>
        {draft && <p>{copy.requested} · {(rows.find(row => row.status === 'Low') ?? rows[0]).product}</p>}
      </div>
    </div>
  );
}

export function Payroll() {
  const [ready, setReady] = useState(false);
  const [approved, setApproved] = useState<number[]>([]);
  return (
    <div className={s.device}>
      <div className={s.line}><h3><UsersRound aria-hidden />{copy.month}</h3><small>{copy.sample}</small></div>
      <Stats items={copy.today} />
      <div className={s.line}><p>{copy.days}</p><strong data-count>{copy.rate}</strong></div>
      <div className={s.bars} data-bars aria-hidden>
        {copy.attendanceBars.map((value,i) => <i key={i} style={{height: value + '%'}} />)}
      </div>
      {copy.requests.map((request,i) => (
        <div data-request key={request} className={s.row}>
          <p>{request}</p>
          <button type="button" disabled={approved.includes(i)||ready} onClick={() => setApproved([...approved,i])}>
            {approved.includes(i) ? copy.approved : copy.approve}
          </button>
        </div>
      ))}
      <div className={s.bottom}>
        <button type="button" onClick={() => { if (ready) setApproved([]); setReady(!ready); }}>
          {ready ? <><RotateCcw size={16} aria-hidden />{copy.reset}</> : copy.run}
        </button>
        <span role="status">{ready && copy.finished}</span>
      </div>
    </div>
  );
}
