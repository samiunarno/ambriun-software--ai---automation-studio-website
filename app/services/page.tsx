import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CtaBanner } from '@/components/CtaBanner';
import { SERVICES_OVERVIEW_ORDER, findServiceBySlug } from '@/content/services';

export const metadata: Metadata = {
  title: 'Services — Backbenchers Lab',
  description:
    'Websites, custom web applications, mobile apps, ERP, HRM, AI agents and 24/7 Bangla & English AI chatbots tailored to your workflow.',
};

export default function ServicesPage() {
  const orderedServices = SERVICES_OVERVIEW_ORDER.map((slug) => findServiceBySlug(slug)).filter(
    (s): s is NonNullable<typeof s> => Boolean(s),
  );

  return (
    <div className="bg-white text-[#0F172A]">
      <section className="border-b border-black/5 bg-white grid-backdrop-light py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
              Our Services
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.08] text-[#0F172A]">
              Custom websites, apps, ERP, HRM &amp; AI built to last
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#475569]">
              Every solution is designed around your business workflow with transparent written
              quotes, weekly Friday demos and 100% source code ownership.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FFFDFB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {orderedServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className={`group flex flex-col justify-between rounded-2xl border p-7 transition-all hover:shadow-[0_14px_34px_rgba(15,23,42,0.07)] ${
                  service.bentoFeatured
                    ? 'border-[#FC5200]/35 bg-[#FFF8F3] hover:border-[#FC5200]'
                    : 'border-black/10 bg-white hover:border-[#FC5200]/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FC5200]">
                      {service.index} · {service.badge}
                    </span>
                    <span className="rounded-lg border border-black/10 bg-white px-2.5 py-1 font-mono text-xs font-bold text-[#0F172A]">
                      From {service.startingPrice}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-2xl font-bold tracking-[-0.025em] text-[#0F172A] group-hover:text-[#B53C00] transition-colors">
                    {service.title}
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {service.bentoDescription}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.bentoTags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-md border border-black/10 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-[#475569]"
                      >
                        <CheckCircle2 className="h-3 w-3 text-[#FC5200]" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 pt-4 border-t border-black/5 flex items-center justify-between text-sm font-semibold text-[#B53C00]">
                  <span>Explore details · {service.timeline}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
