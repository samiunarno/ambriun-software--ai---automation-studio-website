'use client';

import '@/layouts/interior.css';
import { AnimatePresence, motion } from 'motion/react';
import { useMotionPaused } from '@/motion/preferences';
import { MOTION_CONFIG } from '@/motion/config';
import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, CheckCircle2, ChevronRight } from 'lucide-react';
import {
  WEBSITE_BUILD_TRACKS,
  WEBSITE_COMPARISON_ROWS,
  type ServiceOffering,
} from '@/content/services';
import { SectionRail } from './SectionRail';
import { CtaBanner } from './CtaBanner';
import { FaqAccordion } from './FaqAccordion';
import {
  AiAgentMockup,
  AiShopBotWidget,
  ErpInventoryMockup,
  HrmPayrollMockup,
  MobileAppMockup,
  WebAppMockup,
  WebsiteShowcaseMockup,
} from './InteractiveWidgets';
import { TechLogoBadge } from './TechLogoSvg';

function renderServicePreview(previewType: ServiceOffering['previewType']) {
  switch (previewType) {
    case 'web':
      return <WebsiteShowcaseMockup />;
    case 'saas':
      return <WebAppMockup />;
    case 'mobile':
      return <MobileAppMockup />;
    case 'erp':
      return <ErpInventoryMockup />;
    case 'hrm':
      return <HrmPayrollMockup />;
    case 'agent':
      return <AiAgentMockup />;
    case 'chatbot':
      return <AiShopBotWidget storeName="Shop Assistant" />;
  }
}

export function ServiceDetailClient({ service }: { service: ServiceOffering }) {
  const paused = useMotionPaused();
  const entrance = {
    initial: paused ? false as const : { y: MOTION_CONFIG.distance.parallaxSlow, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: MOTION_CONFIG.spring.gentle,
  };
  const [activeStackTabId, setActiveStackTabId] = useState<string>(
    service.stackTabs?.[0]?.id ?? '',
  );
  const [activeModuleId, setActiveModuleId] = useState<string>(service.modules?.[0]?.id ?? '');

  const activeStackTab =
    service.stackTabs?.find((t) => t.id === activeStackTabId) ?? service.stackTabs?.[0];
  const activeModule =
    service.modules?.find((m) => m.id === activeModuleId) ?? service.modules?.[0];

  const menu = [
    { id:'compare', label: service.slug === 'website-development' && 'Two ways to build' },
    { id:'stack', label: service.stackTabs && 'Languages & technologies' },
    { id:'comparison', label: service.slug === 'website-development' && 'CMS vs Custom, side by side' },
    { id:'modules', label: service.modules && 'Modules' },
    { id:'industries', label: service.industryFitHeading },
    { id:'build', label: service.whatWeBuild && 'What we build' },
    { id:'technology', label: service.techGrid && 'Technology' },
    { id:'pricing', label: 'Pricing & Inclusions' },
    { id:'process', label: 'How we deliver' },
    { id:'questions', label: service.faqHeading },
  ].filter((entry): entry is {id:string;label:string} => Boolean(entry.label));

  const quoteNeedParam =
    service.slug === 'website-development'
      ? 'Website'
      : service.slug === 'custom-web-applications'
        ? 'Web App'
        : service.slug === 'mobile-app-development'
          ? 'Mobile App'
          : service.slug === 'erp-software'
            ? 'ERP'
            : service.slug === 'hrm-software'
              ? 'HRM'
              : service.slug === 'ai-agents'
                ? 'AI Agent'
                : 'AI Chatbot';

  return (
    <div className="interior service-page">
      <section className="mast">
        <div className="wrap">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-mono muted mb-10"
          >
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/services" className="hover:underline">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold page-ink">{service.title}</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <p className="eyebrow">
                {service.badge} · {service.title}
              </p>

              <h1 className="detail-title">
                {service.heroHeadline}
              </h1>

              <p className="lead">
                {service.heroSubheading}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href={`/contact?need=${encodeURIComponent(quoteNeedParam)}`}
                  className="btn-primary"
                >
                  {service.heroPrimaryCta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={service.heroSecondaryHref}
                  className="btn-secondary"
                >
                  {service.heroSecondaryCta}
                </a>
              </div>

              <div className={service.secondaryPrice ? "mt-8 grid gap-6 sm:grid-cols-2" : "mt-8"}>
                <div className="border-t border-[var(--line)] pt-4">
                  <p className="text-xs font-medium muted">
                    {service.secondaryPrice ? 'CMS website' : 'Starting from'}
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold tracking-tight tabular-nums">
                    {service.startingPrice}
                  </p>
                  <p className="mt-0.5 text-sm ink">
                    {service.secondaryPrice
                      ? 'Starting price · WordPress, Shopify, Webflow'
                      : service.priceNote}
                  </p>
                </div>

                {service.secondaryPrice && (
                  <div className="border-t border-[var(--line)] pt-4">
                    <p className="text-xs font-medium muted">
                      {service.secondaryPrice.label}
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold accent tabular-nums">
                      {service.secondaryPrice.price}
                    </p>
                    <p className="mt-0.5 text-xs muted">{service.secondaryPrice.note}</p>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium ink">
                {service.heroPills.map((pill) => (
                  <span key={pill} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 accent" />
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            <div data-reveal className="min-w-0 lg:col-span-6 lg:px-6">{renderServicePreview(service.previewType)}</div>
          </div>
        </div>
      </section>

      <SectionRail entries={menu} />

      {service.slug === 'website-development' && (
        <section tabIndex={-1} id="compare" className="band tint">
          <div className="wrap">
            <div className="max-w-3xl">
              <p className="eyebrow">
                Two ways to build
              </p>
              <h2 data-reveal className="mt-4 title">
                CMS or custom code, pick what fits
              </h2>
              <p className="mt-2 text-base ink">
                Not sure? Tell us your goals and we&apos;ll recommend the right one, honestly.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {WEBSITE_BUILD_TRACKS.map((track) => (
                <div
                  key={track.id} data-reveal
                  className={`flex flex-col justify-between rounded-2xl border p-7 ${
                    track.id === 'custom'
                      ? 'border-violet-400/35 page-surface'
                      : 'border-[var(--line)] page-surface'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold muted">
                        {track.timeline}
                      </span>
                      <span className="font-mono text-sm font-semibold accent">
                        Starts from {track.startingPrice}
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-tight">
                      {track.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed ink">
                      {track.description}
                    </p>
                    <p className="mt-3 font-mono text-xs muted">
                      {track.platforms.join(' · ')}
                    </p>
                    <ul className="mt-5 space-y-2.5 text-sm page-ink">
                      {track.bullets.map((b) => (
                        <li key={b} className="flex items-center gap-2.5">
                          <Check className="h-4 w-4 accent shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 text-xs muted">
                      <strong className="page-ink">Best for:</strong> {track.bestFor}
                    </p>
                  </div>

                  <Link
                    href="/contact?need=Website"
                    className="mt-7 btn-primary"
                  >
                    {track.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.stackTabs && activeStackTab && (
        <section tabIndex={-1} id="stack" className="band">
          <div className="wrap">
            <div className="max-w-3xl">
              <p className="eyebrow">
                Languages & technologies
              </p>
              <h2 data-reveal className="mt-4 title">
                {service.stackSectionHeading}
              </h2>
              {service.stackSectionSubheading && (
                <p className="mt-2 text-base ink">{service.stackSectionSubheading}</p>
              )}
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-12 items-start">
              <div className="lg:col-span-4 grid sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {service.stackTabs.map((tab) => {
                  const selected = tab.id === activeStackTab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActiveStackTabId(tab.id)}
                      className={`w-full flex items-center gap-3 rounded-xl border p-3.5 text-left  cursor-pointer ${
                        selected
                          ? 'border-violet-400 page-surface shadow-xs'
                          : 'border-[var(--line)] page-surface hover:border-white/25'
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-semibold ${
                          selected
                            ? 'bg-[#5520cc] text-white'
                            : 'page-surface page-ink'
                        }`}
                      >
                        {tab.badge}
                      </span>
                      <div>
                        <p className="font-display text-sm font-semibold page-ink">
                          {tab.label}
                        </p>
                        <p className="text-xs muted">{tab.sublabel}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence initial={false}>
                <motion.div key={activeStackTab.id} {...entrance} className="lg:col-span-8 panel p-6 sm:p-8">
                  <h3 className="font-display text-2xl font-semibold tracking-tight">
                    {activeStackTab.heading}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed ink">
                    {activeStackTab.description}
                  </p>

                  <ul className="mt-5 grid sm:grid-cols-3 gap-2.5 text-xs sm:text-sm font-medium page-ink">
                    {activeStackTab.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 rounded-lg border border-[var(--line)] page-surface px-3 py-2"
                      >
                        <Check className="h-3.5 w-3.5 accent shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <p className="font-mono text-xs uppercase tracking-wider muted mb-3">
                      Languages & technologies
                    </p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {activeStackTab.technologies.map((tech) => (
                        <div
                          key={tech.name} data-reveal
                          className="flex items-center gap-3 rounded-xl border border-[var(--line)] page-surface p-3.5"
                        >
                          <TechLogoBadge name={tech.name} size="sm" />
                          <div>
                            <p className="font-display text-sm font-semibold page-ink">
                              {tech.name}
                            </p>
                            <p className="text-xs muted">{tech.role}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={`/contact?need=${encodeURIComponent(quoteNeedParam)}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold accent hover:underline"
                  >
                    {activeStackTab.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>
      )}

      {service.slug === 'website-development' && (
        <section tabIndex={-1} id="comparison" className="band tint">
          <div className="wrap max-w-5xl">
            <h2 data-reveal className="title text-center">
              CMS vs Custom, side by side
            </h2>

            <div tabIndex={0} role="region" aria-label="CMS vs Custom" className="mt-8 overflow-x-auto panel shadow-xs">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[var(--line)] page-surface">
                  <tr>
                    <th className="px-5 py-4 font-display font-semibold page-ink">Criteria</th>
                    <th className="px-5 py-4 font-display font-semibold page-ink">CMS</th>
                    <th className="px-5 py-4 font-display font-semibold accent">
                      Custom Coded
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line)]">
                  {WEBSITE_COMPARISON_ROWS.map((row) => (
                    <tr key={row.label}>
                      <td className="px-5 py-3.5 font-medium ink">{row.label}</td>
                      <td className="px-5 py-3.5 page-ink">{row.cms}</td>
                      <td className="px-5 py-3.5 font-semibold page-ink">{row.custom}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {service.modules && activeModule && (
        <section tabIndex={-1} id="modules" className="band">
          <div className="wrap">
            <div className="max-w-3xl">
              <p className="eyebrow">
                Modules
              </p>
              <h2 data-reveal className="mt-4 title">
                {service.modulesSectionHeading}
              </h2>
              <p className="mt-2 text-base ink">{service.modulesSectionSubheading}</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {service.modules.map((mod) => {
                const selected = mod.id === activeModule.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveModuleId(mod.id)}
                    className="choice"
                  >
                    {mod.label}
                  </button>
                );
              })}
            </div>

            <AnimatePresence initial={false}>
              <motion.div key={activeModule.id} {...entrance} className="mt-6 panel p-6 sm:p-8 grid gap-6 lg:grid-cols-12 items-center">
                <div className="min-w-0 lg:col-span-6">
                  <h3 className="font-display text-2xl font-semibold tracking-tight">
                    {activeModule.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed ink">
                    {activeModule.description}
                  </p>
                </div>
                <div className="min-w-0 lg:col-span-6">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider muted mb-3">
                    Key features
                  </p>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {activeModule.features.map((feat) => (
                      <div
                        key={feat}
                        className="flex items-center gap-2 rounded-xl border border-[var(--line)] page-surface px-3.5 py-2.5 text-sm font-medium page-ink"
                      >
                        <Check className="h-4 w-4 accent shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      )}

      {service.industryFits && (
        <section tabIndex={-1} id="industries" className="band tint">
          <div className="wrap">
            <h2 data-reveal className="title">
              {service.industryFitHeading}
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {service.industryFits.map((fit) => (
                <div key={fit.title} data-reveal className="border-t border-white/20 py-6 md:pr-8">
                  <h3 className="font-display text-xl font-semibold page-ink">{fit.title}</h3>
                  <p className="mt-2 text-base leading-relaxed ink">{fit.detail}</p>
                  <p className="mt-4 font-mono text-xs accent">
                    {fit.tags.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.whatWeBuild && (
        <section tabIndex={-1} id="build" className="band tint">
          <div className="wrap">
            <div className="max-w-3xl">
              <p className="eyebrow">
                What we build
              </p>
              <h2 data-reveal className="mt-4 title">
                {service.whatWeBuildHeading}
              </h2>
              {service.whatWeBuildSubheading && (
                <p className="mt-2 text-base ink">{service.whatWeBuildSubheading}</p>
              )}
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {service.whatWeBuild.map((item) => (
                <div key={item.title} data-reveal className="border-t border-white/20 py-6 md:pr-8">
                  <h3 className="font-display text-lg font-semibold page-ink">{item.title}</h3>
                  <p className="mt-2 text-base leading-relaxed ink">{item.detail}</p>
                  <p className="mt-4 font-mono text-xs accent">
                    {item.tags.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.techGrid && (
        <section tabIndex={-1} id="technology" className="band">
          <div className="wrap">
            <div className="max-w-3xl">
              <p className="eyebrow">
                Technology
              </p>
              <h2 data-reveal className="mt-4 title">
                {service.techGridHeading}
              </h2>
              <p className="mt-2 text-base ink">{service.techGridSubheading}</p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {service.techGrid.map((tech) => (
                <div
                  key={tech.name} data-reveal
                  className="panel p-5 flex items-start gap-3"
                >
                  <TechLogoBadge name={tech.name} size="sm" />
                  <div>
                    <p className="font-mono text-[11px] muted">{tech.category}</p>
                    <p className="font-display text-sm font-semibold page-ink mt-0.5">
                      {tech.name}
                    </p>
                    <p className="text-sm ink mt-1">{tech.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section tabIndex={-1} id="pricing" className="band tint">
        <div className="wrap">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[var(--line)]">
            <div className="max-w-3xl">
              <p className="eyebrow">
                Pricing & Inclusions
              </p>
              <h2 data-reveal className="mt-4 title">
                {service.pricingHeading}
              </h2>
              <p className="mt-2 text-base ink">{service.pricingSubtitle}</p>
            </div>
            <Link
              href={`/contact?need=${encodeURIComponent(quoteNeedParam)}`}
              className="btn-primary shrink-0"
            >
              Get an Exact Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.baseInclusions.map((inc) => (
              <div
                key={inc.title} data-reveal
                className="border-t border-violet-400/50 py-5"
              >
                <CheckCircle2 className="h-4 w-4 accent" />
                <h3 className="mt-2.5 font-display text-base font-semibold page-ink">{inc.title}</h3>
                <p className="mt-1 text-xs sm:text-base leading-relaxed ink">
                  {inc.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section tabIndex={-1} id="process" className="band">
        <div className="wrap">
          <div className="max-w-3xl">
            <p className="eyebrow">
              How we deliver
            </p>
            <h2 data-reveal className="mt-4 title">
              {service.processHeading}
            </h2>
          </div>

          <div className="timeline mt-10">
            {service.process.map((step) => (
              <div
                key={step.step} data-reveal
              >
                <span className="font-mono text-xs font-semibold accent">{step.step}</span>
                <h3 className="mt-2 font-display text-base font-semibold page-ink">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-base leading-relaxed ink">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section tabIndex={-1} id="questions" className="band tint">
        <div className="wrap max-w-[792px]">
          <h2 data-reveal className="text-center title mb-8">
            {service.faqHeading}
          </h2>
          <FaqAccordion items={service.faqs} defaultOpenIndex={0} />
        </div>
      </section>

      <CtaBanner
        heading={service.finalCtaHeading}
        subheading={service.finalCtaSubheading}
        primaryLabel={service.finalCtaButton}
        primaryHref={`/contact?need=${encodeURIComponent(quoteNeedParam)}`}
      />
    </div>
  );
}
