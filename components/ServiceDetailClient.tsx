'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, CheckCircle2, ChevronRight } from 'lucide-react';
import {
  WEBSITE_BUILD_TRACKS,
  WEBSITE_COMPARISON_ROWS,
  type ServiceOffering,
} from '@/content/services';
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
  const [activeStackTabId, setActiveStackTabId] = useState<string>(
    service.stackTabs?.[0]?.id ?? '',
  );
  const [activeModuleId, setActiveModuleId] = useState<string>(service.modules?.[0]?.id ?? '');

  const activeStackTab =
    service.stackTabs?.find((t) => t.id === activeStackTabId) ?? service.stackTabs?.[0];
  const activeModule =
    service.modules?.find((m) => m.id === activeModuleId) ?? service.modules?.[0];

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
    <div className="bg-white text-[#0F172A]">
      <section className="border-b border-black/5 bg-white grid-backdrop-light py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-[#64748B] mb-6"
          >
            <Link href="/" className="hover:text-[#0F172A]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/services" className="hover:text-[#0F172A]">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[#0F172A]">{service.title}</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
                {service.badge} · {service.title}
              </p>

              <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.08] text-[#0F172A]">
                {service.heroHeadline}
              </h1>

              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#475569]">
                {service.heroSubheading}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href={`/contact?need=${encodeURIComponent(quoteNeedParam)}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FD7705] via-[#FC5200] to-[#E64601] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(252,82,0,0.3)] hover:brightness-105 whitespace-nowrap"
                >
                  {service.heroPrimaryCta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={service.heroSecondaryHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-black/15 bg-white px-5 py-3.5 text-sm font-semibold text-[#0F172A] hover:border-[#0F172A] whitespace-nowrap"
                >
                  {service.heroSecondaryCta}
                </a>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-black/10 bg-[#FFF8F3] p-4">
                  <p className="text-xs font-medium text-[#64748B]">
                    {service.secondaryPrice ? 'CMS website' : 'Starting from'}
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-[#0F172A] tabular-nums">
                    {service.startingPrice}
                  </p>
                  <p className="mt-0.5 text-xs text-[#475569]">
                    {service.secondaryPrice
                      ? 'Starting price · WordPress, Shopify, Webflow'
                      : service.priceNote}
                  </p>
                </div>

                {service.secondaryPrice && (
                  <div className="rounded-xl border border-black/10 bg-[#0F172A] p-4 text-white">
                    <p className="text-xs font-medium text-white/75">
                      {service.secondaryPrice.label}
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold text-[#FD7705] tabular-nums">
                      {service.secondaryPrice.price}
                    </p>
                    <p className="mt-0.5 text-xs text-white/70">{service.secondaryPrice.note}</p>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-[#475569]">
                {service.heroPills.map((pill) => (
                  <span key={pill} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#FC5200]" />
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">{renderServicePreview(service.previewType)}</div>
          </div>
        </div>
      </section>

      {service.slug === 'website-development' && (
        <section id="compare" className="py-16 sm:py-20 bg-[#FFFDFB] border-b border-black/5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
                Two ways to build
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
                CMS or custom code, pick what fits
              </h2>
              <p className="mt-2 text-base text-[#475569]">
                Not sure? Tell us your goals and we&apos;ll recommend the right one, honestly.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {WEBSITE_BUILD_TRACKS.map((track) => (
                <div
                  key={track.id}
                  className={`flex flex-col justify-between rounded-2xl border p-7 ${
                    track.id === 'custom'
                      ? 'border-[#FC5200]/35 bg-[#FFF8F3]'
                      : 'border-black/10 bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#64748B]">
                        {track.timeline}
                      </span>
                      <span className="font-mono text-sm font-bold text-[#B53C00]">
                        Starts from {track.startingPrice}
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-display text-2xl font-bold text-[#0F172A]">
                      {track.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {track.description}
                    </p>
                    <p className="mt-3 font-mono text-xs text-[#64748B]">
                      {track.platforms.join(' · ')}
                    </p>
                    <ul className="mt-5 space-y-2.5 text-sm text-[#0F172A]">
                      {track.bullets.map((b) => (
                        <li key={b} className="flex items-center gap-2.5">
                          <Check className="h-4 w-4 text-[#FC5200] shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 text-xs text-[#64748B]">
                      <strong className="text-[#0F172A]">Best for:</strong> {track.bestFor}
                    </p>
                  </div>

                  <Link
                    href="/contact?need=Website"
                    className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#FC5200] transition-colors"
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
        <section id="stack" className="py-16 sm:py-20 bg-white border-b border-black/5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
                Languages & technologies
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
                {service.stackSectionHeading}
              </h2>
              {service.stackSectionSubheading && (
                <p className="mt-2 text-base text-[#475569]">{service.stackSectionSubheading}</p>
              )}
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-12 items-start">
              <div className="lg:col-span-4 space-y-2.5">
                {service.stackTabs.map((tab) => {
                  const selected = tab.id === activeStackTab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveStackTabId(tab.id)}
                      className={`w-full flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                        selected
                          ? 'border-[#FC5200] bg-[#FFF8F3] shadow-xs'
                          : 'border-black/10 bg-white hover:border-black/25'
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                          selected
                            ? 'bg-[#FC5200] text-white'
                            : 'bg-[#F1F5F9] text-[#0F172A]'
                        }`}
                      >
                        {tab.badge}
                      </span>
                      <div>
                        <p className="font-display text-sm font-bold text-[#0F172A]">
                          {tab.label}
                        </p>
                        <p className="text-xs text-[#64748B]">{tab.sublabel}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-8 rounded-2xl border border-black/10 bg-[#FFFDFB] p-6 sm:p-8">
                <h3 className="font-display text-2xl font-bold text-[#0F172A]">
                  {activeStackTab.heading}
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#475569]">
                  {activeStackTab.description}
                </p>

                <ul className="mt-5 grid sm:grid-cols-3 gap-2.5 text-xs sm:text-sm font-medium text-[#0F172A]">
                  {activeStackTab.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2 rounded-lg border border-black/5 bg-white px-3 py-2"
                    >
                      <Check className="h-3.5 w-3.5 text-[#FC5200] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#64748B] mb-3">
                    Languages & technologies
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {activeStackTab.technologies.map((tech) => (
                      <div
                        key={tech.name}
                        className="flex items-center gap-3 rounded-xl border border-black/10 bg-white p-3.5"
                      >
                        <TechLogoBadge name={tech.name} size="sm" />
                        <div>
                          <p className="font-display text-sm font-bold text-[#0F172A]">
                            {tech.name}
                          </p>
                          <p className="text-xs text-[#64748B]">{tech.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/contact?need=${encodeURIComponent(quoteNeedParam)}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#B53C00] hover:underline"
                >
                  {activeStackTab.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {service.slug === 'website-development' && (
        <section className="py-16 sm:py-20 bg-[#FFF8F3] border-b border-black/5">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#0F172A] text-center">
              CMS vs Custom, side by side
            </h2>

            <div className="mt-8 overflow-x-auto rounded-2xl border border-black/10 bg-white shadow-xs">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-black/10 bg-[#FAFAFA]">
                  <tr>
                    <th className="px-5 py-4 font-display font-bold text-[#0F172A]">Criteria</th>
                    <th className="px-5 py-4 font-display font-bold text-[#0F172A]">CMS</th>
                    <th className="px-5 py-4 font-display font-bold text-[#B53C00]">
                      Custom Coded
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5">
                  {WEBSITE_COMPARISON_ROWS.map((row) => (
                    <tr key={row.label}>
                      <td className="px-5 py-3.5 font-medium text-[#475569]">{row.label}</td>
                      <td className="px-5 py-3.5 text-[#0F172A]">{row.cms}</td>
                      <td className="px-5 py-3.5 font-semibold text-[#0F172A]">{row.custom}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {service.modules && activeModule && (
        <section id="modules" className="py-16 sm:py-20 bg-white border-b border-black/5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
                Modules
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
                {service.modulesSectionHeading}
              </h2>
              <p className="mt-2 text-base text-[#475569]">{service.modulesSectionSubheading}</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {service.modules.map((mod) => {
                const selected = mod.id === activeModule.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setActiveModuleId(mod.id)}
                    className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#0F172A] text-white'
                        : 'border border-black/10 bg-[#FFFDFB] text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {mod.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl border border-black/10 bg-[#FFF8F3] p-6 sm:p-8 grid gap-6 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6">
                <h3 className="font-display text-2xl font-bold text-[#0F172A]">
                  {activeModule.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#475569]">
                  {activeModule.description}
                </p>
              </div>
              <div className="lg:col-span-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-3">
                  Key features
                </p>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {activeModule.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-2 rounded-xl border border-black/10 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0F172A]"
                    >
                      <Check className="h-4 w-4 text-[#FC5200] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {service.industryFits && (
        <section className="py-16 sm:py-20 bg-[#FFFDFB] border-b border-black/5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
              {service.industryFitHeading}
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {service.industryFits.map((fit) => (
                <div key={fit.title} className="rounded-2xl border border-black/10 bg-white p-6">
                  <h3 className="font-display text-xl font-bold text-[#0F172A]">{fit.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{fit.detail}</p>
                  <p className="mt-4 font-mono text-xs text-[#B53C00]">
                    {fit.tags.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.whatWeBuild && (
        <section className="py-16 sm:py-20 bg-[#FFFDFB] border-b border-black/5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
                What we build
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
                {service.whatWeBuildHeading}
              </h2>
              {service.whatWeBuildSubheading && (
                <p className="mt-2 text-base text-[#475569]">{service.whatWeBuildSubheading}</p>
              )}
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {service.whatWeBuild.map((item) => (
                <div key={item.title} className="rounded-2xl border border-black/10 bg-white p-6">
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{item.detail}</p>
                  <p className="mt-4 font-mono text-xs text-[#B53C00]">
                    {item.tags.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.techGrid && (
        <section className="py-16 sm:py-20 bg-white border-b border-black/5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
                Technology
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
                {service.techGridHeading}
              </h2>
              <p className="mt-2 text-base text-[#475569]">{service.techGridSubheading}</p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {service.techGrid.map((tech) => (
                <div
                  key={tech.name}
                  className="rounded-2xl border border-black/10 bg-[#FFFDFB] p-5 flex items-start gap-3"
                >
                  <TechLogoBadge name={tech.name} size="sm" />
                  <div>
                    <p className="font-mono text-[11px] text-[#64748B]">{tech.category}</p>
                    <p className="font-display text-sm font-bold text-[#0F172A] mt-0.5">
                      {tech.name}
                    </p>
                    <p className="text-xs text-[#475569] mt-1">{tech.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 sm:py-20 bg-[#0A0A0A] grid-backdrop-dark text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FD7705]">
                Pricing & Inclusions
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white">
                {service.pricingHeading}
              </h2>
              <p className="mt-2 text-base text-[#A3A3A3]">{service.pricingSubtitle}</p>
            </div>
            <Link
              href={`/contact?need=${encodeURIComponent(quoteNeedParam)}`}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FD7705] to-[#FC5200] px-6 py-3.5 text-sm font-semibold text-white shrink-0 hover:brightness-105"
            >
              Get an Exact Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.baseInclusions.map((inc) => (
              <div
                key={inc.title}
                className="rounded-2xl border border-white/10 bg-[#161616] p-5"
              >
                <CheckCircle2 className="h-4 w-4 text-[#FD7705]" />
                <h3 className="mt-2.5 font-display text-base font-bold text-white">{inc.title}</h3>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#A3A3A3]">
                  {inc.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white border-b border-black/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
              How we deliver
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
              {service.processHeading}
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {service.process.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-black/10 bg-[#FFFDFB] p-5"
              >
                <span className="font-mono text-xs font-bold text-[#FC5200]">{step.step}</span>
                <h3 className="mt-2 font-display text-base font-bold text-[#0F172A]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#475569]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FFF8F3]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-3xl font-bold tracking-[-0.03em] text-[#0F172A] mb-8">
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
