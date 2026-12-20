import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Bot, Boxes, Check, Globe2, PanelsTopLeft, Smartphone, Users, Workflow } from 'lucide-react';
import { CtaBanner } from '@/components/CtaBanner';
import { SERVICES_OVERVIEW_ORDER, findServiceBySlug } from '@/content/services';
import { servicesPage as copy } from '@/content/pages';
import '@/layouts/interior.css';
import { StudioDrawing } from '@/components/StudioDrawing';

export const metadata: Metadata = {
  title: 'Services — Ambriun',
  description:
    'Websites, custom web applications, mobile apps, ERP, HRM, AI agents and 24/7 Bangla & English AI chatbots tailored to your workflow.',
};

const icons = { erp: Boxes, web: Globe2, saas: PanelsTopLeft, mobile: Smartphone, hrm: Users, chatbot: Bot, agent: Workflow };

export default function ServicesPage() {
  const orderedServices = SERVICES_OVERVIEW_ORDER.map(slug => findServiceBySlug(slug)).filter(
    (s): s is NonNullable<typeof s> => Boolean(s),
  );

  return (
    <div className="interior">
      <section className="mast illustrated">
        <div className="wrap">
          <div className="study-pair">
            <div>
              <p className="eyebrow">{copy.eyebrow}</p>
              <h1>{copy.title}</h1>
              <p className="lead">{copy.intro}</p>
            </div>
            <StudioDrawing kind="services"/>
          </div>
        </div>
      </section>
      <div className="wrap pb-12">
        {orderedServices.map(service => {
          const Icon = icons[service.previewType];
          return (
            <Link key={service.slug} href={'/services/' + service.slug} className="catalog-item" data-cursor="View" data-reveal>
              <span><Icon size={26} strokeWidth={1.5} /></span>
              <div>
                <span className="font-mono text-xs uppercase tracking-widest accent">{service.index} · {service.badge}</span>
                <h2>{service.title}</h2>
              </div>
              <div>
                <p className="ink leading-relaxed">{service.bentoDescription}</p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                  {service.bentoTags.map(tag => (
                    <span key={tag} className="inline-flex items-center gap-1 text-xs muted"><Check size={14} className="accent"/>{tag}</span>
                  ))}
                </div>
              </div>
              <div className="text-right">
                <span className="font-mono text-sm">{copy.from} {service.startingPrice}</span>
                <p className="mt-3 flex items-center gap-2 text-sm accent">{copy.explore} · {service.timeline}<ArrowUpRight size={16} /></p>
              </div>
            </Link>
          );
        })}
      </div>
      <CtaBanner />
    </div>
  );
}
