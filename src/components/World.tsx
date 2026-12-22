import { preload } from 'react-dom';
import { Check, CheckCheck, Inbox, MessageCircleMore } from 'lucide-react';
import { home } from '@/content/home';
import { Mark } from './Brand';
import { MotionSwitch } from './Header';
import s from './World.module.css';

const routes = [
  { plate: [12, 62], pin: [235, 120], stem: 'M154 91 L190 91 L235 120', curve: 'M235 120 Q311 119 301 230' },
  { plate: [444, 75], pin: [480, 186], stem: 'M480 133 V186', curve: 'M480 186 Q400 88 301 230' },
  { plate: [6, 296], pin: [173, 273], stem: 'M148 324 L173 305 V273', curve: 'M173 273 Q225 193 301 230' },
  { plate: [446, 253], pin: [343, 220], stem: 'M446 281 H408 L343 220', curve: 'M343 220 Q328 205 301 230' },
];
const leadCurve = 'M301 230 Q263 321 379 361';
const clockHands = (time: string) => {
  const [h, m] = time.split(':').map(part => parseInt(part, 10));
  return [h * 30 + m / 2, m * 6];
};

const copy = home.diagram;

export function World() {
  preload('/globe.svg', { as: 'image', type: 'image/svg+xml', fetchPriority: 'high' });
  return (
    <figure className={s.world}>
      <svg viewBox="0 0 600 500" fill="none" aria-hidden="true">
        <image href="/globe.svg" width="600" height="500" />
        <g stroke="currentColor" opacity=".84">
          <path d={leadCurve} strokeDasharray="4 4" />
          {routes.map(({stem, curve}) => (
            <g key={stem}>
              <path d={stem} opacity=".7" />
              <path d={curve} strokeWidth="1.6" strokeDasharray="4 4" />
            </g>
          ))}
        </g>
        {routes.map(({plate: [x,y], pin: [px,py], curve}, i) => {
          const [city, time] = copy.cities[i];
          const [hour, minute] = clockHands(time);
          return (
            <g key={city}>
              <circle cx={px} cy={py} r="10" stroke="currentColor" strokeOpacity=".6" fill="var(--night)" />
              <circle cx={px} cy={py} r="5" fill="currentColor" />
              <g className={s[`city${i}`]} transform={`translate(${x} ${y})`}>
                <rect width="144" height="58" rx="12" fill="var(--night)" stroke="currentColor" strokeOpacity=".38" />
                <g transform="translate(27 29)" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                  <circle r="13" />
                  <path d="M0 0 V-6" transform={`rotate(${hour})`} />
                  <path d="M0 0 V-9" transform={`rotate(${minute})`} />
                </g>
                <text x="52" y="25" fontWeight="550" fontSize="15" fill="currentColor">{city}</text>
                <text x="52" y="44" fontSize="14" fill="currentColor" opacity=".8">{time}</text>
              </g>
              <g style={{offsetPath: `path("${curve}")`, animationDelay: `${i * 4}s`}} className={s.packet}>
                <circle r="17" fill="var(--ivory)" />
                <MessageCircleMore x={-10} y={-10} size={20} color="var(--night)" />
              </g>
              <g style={{offsetPath: `path("${curve}")`, animationDelay: `${i * 4 + 2}s`}} className={s.response}>
                <circle r="15" fill="var(--ivory)" />
                <CheckCheck x={-9} y={-9} size={18} color="var(--night)" />
              </g>
            </g>
          );
        })}
        <g transform="translate(301 230)">
          <circle r="46" stroke="currentColor" opacity=".4" />
          <circle r="40" stroke="currentColor" opacity=".5" />
          <circle r="34" fill="var(--ivory)" />
        </g>
        <g className={s.leadPosition} transform="translate(300 356)">
          <g className={s.lead}>
            <rect rx="12" width="232" height="102" fill="var(--ivory)" />
            <g color="var(--night)">
              <Inbox size={17} x={16} y={13} aria-hidden />
              <text x="41" y="27" fontSize="15" fontWeight="600" fill="currentColor">{copy.leads}</text>
              <text className={s.sample} x="216" textAnchor="end" y="27" fontSize="12" fill="currentColor" opacity=".78">{copy.sample}</text>
              <path d="M0 42 H232" stroke="currentColor" opacity=".13" />
              <text x="16" y="66" fontSize="15" fontWeight="600" fill="currentColor">{copy.name} · {copy.country}</text>
              <text x="16" y="86" fontSize="14" fill="currentColor" opacity=".85">{copy.product}</text>
              <circle cx="202" cy="72" r="13" fill="currentColor" />
              <Check size={16} x={194} y={64} color="var(--ivory)" />
            </g>
          </g>
        </g>
      </svg>
      <Mark className={s.mark} />
      <figcaption className="sr-only">{copy.title}</figcaption>
      <div className={s.controls}><MotionSwitch /></div>
    </figure>
  );
}
