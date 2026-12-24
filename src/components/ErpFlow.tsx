import { Barcode, Boxes, BookOpenCheck, ChartNoAxesCombined } from 'lucide-react';
import { ERP_FLOW, demo } from '@/content/studioDemos';
import s from './ErpFlow.module.css';

const icons = [Barcode, Boxes, BookOpenCheck, ChartNoAxesCombined];

export function ErpFlow() {
  return (
    <div className={s.scene}>
      <small>{demo.sample}</small>
      <div className={s.track}>
        <svg aria-hidden viewBox="0 0 300 4" preserveAspectRatio="none">
          <path d="M0 2 H300" stroke="var(--line)" strokeWidth="2" />
          <path data-line d="M0 2 H300" stroke="var(--signal)" pathLength={1} strokeWidth="3" />
        </svg>
        <ol>
          {ERP_FLOW.map(({title, tag}, index) => {
            const Icon = icons[index];
            return <li key={tag}>
              <div className={s.station}>
                <i aria-hidden data-light />
                <Icon aria-hidden size={30} strokeWidth={1.6} />
              </div>
              <div><small>{tag}</small><strong>{title}</strong></div>
            </li>;
          })}
        </ol>
      </div>
    </div>
  );
}
