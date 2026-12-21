import { staticMeta } from '@/lib/meta';
import Link from 'next/link';
import { ArrowUpRight, Boxes, Globe2, PanelsTopLeft, Route, Smartphone, Users, Workflow } from 'lucide-react';
import { InnerIntro } from '@/components/Inner';
import s from '@/components/Inner.module.css';
import { listedServices, serviceCopy } from '@/content/services';

const icons = [Globe2, PanelsTopLeft, Smartphone, Boxes, Users, Workflow, Route];

export const metadata = staticMeta('/services');

export default function ServicesPage() {
  return (
    <div className="wrap section">
      <InnerIntro eyebrow={serviceCopy.eyebrow} title={serviceCopy.title} intro={serviceCopy.intro} />
      <ul className={s.rows}>
        {listedServices.map((service, index) => {
          const Icon = icons[index];
          return (
            <li key={service.slug}>
              <Link href={'/services/' + service.slug} className={s.serviceRow}>
                <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                <ArrowUpRight size={21} aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
