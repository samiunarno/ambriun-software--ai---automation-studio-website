'use client';

import { useState } from 'react';
import { ArrowRight, Check, CheckCheck, ChevronRight, LayoutDashboard, MapPin, MessageSquareText, Monitor, Package, RotateCcw, Users, Workflow } from 'lucide-react';
import { previews, serviceUI, WEBSITE_BUILD_TRACKS, type ServiceOffering } from '@/content/studioServices';
import s from './ServicePreview.module.css';

type Preview = ServiceOffering['previewType'];
const icons = {erp: Package, hrm: Users, saas: LayoutDashboard, agent: Workflow, mobile: MapPin, chatbot: MessageSquareText, web: Monitor};

function Metrics({ data }: {data: ReadonlyArray<readonly [string, string]>}) {
  return <dl className={s.metrics}>
    {data.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
  </dl>;
}

function Options({ choices, index, select }: {choices: readonly string[]; index: number; select: (value: number) => void}) {
  return <div className={s.options}>
    {choices.map((name, i) => <button key={name} type="button" aria-pressed={index === i} onClick={() => select(i)}>{name}</button>)}
  </div>;
}

function Chart({ title, value, bars }: {title: string; value: string; bars: readonly number[]}) {
  return <div>
    <div className={s.row}><span>{title}</span><strong>{value}</strong></div>
    <div className={s.chart} aria-hidden>{bars.map((v, i) => <i key={i} style={{height: v + '%'}} />)}</div>
  </div>;
}

function PreviewBody({ kind }: {kind: Preview}) {
  const [index, select] = useState(kind === 'saas' ? 1 : kind === 'mobile' ? 2 : 0);
  const {erp, hrm, saas, web, chatbot, mobile, agent} = previews;

  switch (kind) {
    case 'erp':
      return <>
        <Metrics data={erp.facts} />
        <Options choices={erp.filters} index={index} select={select} />
        <table aria-live="polite">
          <thead><tr>{erp.columns.map(c => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>{erp.rows.filter(row => !index || row[1] === erp.filters[index]).map(row =>
            <tr key={row[1]}>{row.map(cell => <td key={cell}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </>;
    case 'hrm':
      return <>
        <Metrics data={hrm.facts}/>
        <Chart title={hrm.chart} value={hrm.figure} bars={hrm.bars}/>
        <div className={s.row}>
          <span aria-live="polite">{index ? hrm.done : hrm.leave}</span>
          <button type="button" onClick={() => select(1-index)}>{index ? hrm.reset : hrm.approve}</button>
        </div>
      </>;
    case 'saas':
      return <>
        <Metrics data={saas.facts}/>
        <Chart title={saas.titleChart} value={saas.change[index]} bars={saas.series.slice(index ? 0 : 4)} />
        <Options choices={saas.periods} index={index} select={select} />
      </>;
    case 'mobile':
    case 'agent': {
      const steps = kind === 'mobile' ? mobile.status : agent.steps;
      const {reset, next} = previews[kind];
      const done = index === steps.length - 1;
      const Icon = done ? RotateCcw : ArrowRight;
      return <>
        {kind === 'mobile' && <div className={s.row}><strong>{mobile.order}</strong><span>{mobile.destination}</span></div>}
        <ol aria-live="polite">
          {steps.map((step, i) => <li key={step} data-complete={i <= index} aria-current={i === index ? 'step' : undefined}>
            <span>{i <= index && <Check size={13} aria-hidden/>}</span>
            {step}
          </li>)}
        </ol>
        <div className={s.row}>
          {kind === 'mobile' && <strong>{index === 2 ? mobile.rider : mobile.total}</strong>}
          <button type="button" onClick={() => select(done ? 0 : index + 1)}>{done ? reset : next}<Icon size={16} aria-hidden /></button>
        </div>
      </>;
    }
    case 'web': {
      const track = WEBSITE_BUILD_TRACKS[index];
      return <>
        <Options choices={WEBSITE_BUILD_TRACKS.map(track => track.title)} index={index} select={select} />
        <div className={s.track} aria-live="polite">
          <div className={s.row}><strong>{track.timeline}</strong><span>{track.startingPrice}</span></div>
          <p>{track.description}</p>
          <small>{serviceUI.estimates}</small>
        </div>
        <div className={s.row}><span>{web.speed}</span><strong>{web.score}</strong></div>
      </>;
    }
    case 'chatbot':
      return <>
        <div className={s.thread} aria-live="polite">
          <p>{chatbot.messages[index][0]} <CheckCheck size={16} aria-hidden /></p>
          <p>{chatbot.messages[index][1]}</p>
        </div>
        <button type="button" onClick={() => select(1-index)}>
          {chatbot.messages[1-index][0]}<ChevronRight size={16} aria-hidden />
        </button>
      </>;
  }
}

export function ServicePreview({ kind }: {kind: Preview}) {
  const Icon = icons[kind];
  return <div className={s.surface}>
    <div className={s.window}>
      <div className={s.bar}>
        <Icon size={20} aria-hidden/><strong>{previews[kind].title}</strong>
        <span>{serviceUI.sample}</span>
      </div>
      <div className={s.body}><PreviewBody key={kind} kind={kind} /></div>
    </div>
  </div>;
}
