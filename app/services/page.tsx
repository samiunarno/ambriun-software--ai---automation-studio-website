import { staticMeta } from '@/lib/meta';
import Link from 'next/link';
import { ArrowUpRight, Boxes, Globe2, PanelsTopLeft, Route, Smartphone, Users, Workflow, MessagesSquare } from 'lucide-react';
import { SERVICES as extra } from '@/content/services';
import { SERVICE_DROPDOWN_ORDER, findServiceBySlug, serviceUI as copy } from '@/content/studioServices';
import { BookLink } from '@/components/BookLink';
import s from '@/components/Service.module.css';

const icons = [Globe2, PanelsTopLeft, Smartphone, Boxes, Users, Workflow, MessagesSquare];
const automation = extra.find(service => service.slug === 'custom-automation');

export const metadata = staticMeta('/services');

export default function ServicesPage() {
  return (
    <div className="wrap section">
      <header className={s.indexHeader}>
        <div><p className="eyebrow">{copy.index}</p><h1>{copy.title}</h1></div>
        <div><p>{copy.description}</p><small>{copy.estimates}</small></div>
      </header>
      <ul>
        {SERVICE_DROPDOWN_ORDER.map((slug, index) => {
          const service = findServiceBySlug(slug);
          if (!service) return null;
          const Icon = icons[index];
          return (
            <li key={slug}>
              <Link className={s.service} href={'/services/' + slug}>
                <Icon size={28} strokeWidth={1.5} aria-hidden />
                <div><h2>{service.title}</h2><small>{service.bentoTags.join(' · ')}</small></div>
                <p>{service.bentoDescription}</p>
                <div><strong>{copy.from} {service.startingPrice}</strong><small>{service.timeline}</small></div>
                <ArrowUpRight aria-hidden />
              </Link>
            </li>
          );
        })}
      </ul>
      {automation && (
        <Link className={s.service} href={'/services/' + automation.slug}>
          <Route size={28} strokeWidth={1.5} aria-hidden />
          <h2>{automation.title}</h2>
          <p>{automation.description}</p>
          <strong>{copy.explore}</strong>
          <ArrowUpRight aria-hidden />
        </Link>
      )}
      <div className={s.end}>
        <h2>{copy.enquiry}</h2>
        <BookLink />
      </div>
    </div>
  );
}
