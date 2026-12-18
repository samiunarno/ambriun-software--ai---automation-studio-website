'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  CheckCircle2,
  MessageSquare,
  Quote,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  CLIENT_LOGOS,
  ENGAGEMENT_MODELS,
  HOME_STATS,
  HOMEPAGE_FAQS,
  INDUSTRY_SOLUTIONS,
  PROCESS_STEPS,
  SITE_INFO,
  TECH_ROW_1,
  TECH_ROW_2,
  TESTIMONIALS,
  WHY_CARDS,
} from '@/content/site';
import { SERVICES } from '@/content/services';
import { CASE_STUDIES, type CaseStudyCategory } from '@/content/work';
import { INSIGHTS } from '@/content/insights';
import { filterCaseStudies } from '@/lib/validation';
import { AnimatedCounter } from './AnimatedCounter';
import { CtaBanner } from './CtaBanner';
import { FaqAccordion } from './FaqAccordion';
import {
  AiShopBotWidget,
  BentoChatbotPreview,
  BentoErpFlow,
  ErpInventoryMockup,
  HeroProductCollage,
  HrmPayrollMockup,
} from './InteractiveWidgets';
import { TechLogoBadge } from './TechLogoSvg';

export function HomeClient() {
  const [activeIndustryId, setActiveIndustryId] = useState<string>(INDUSTRY_SOLUTIONS[0].id);
  const [workFilter, setWorkFilter] = useState<CaseStudyCategory>('All');
  const [activeTestimonialId, setActiveTestimonialId] = useState<string>(TESTIMONIALS[0].id);

  const activeIndustry =
    INDUSTRY_SOLUTIONS.find((item) => item.id === activeIndustryId) ?? INDUSTRY_SOLUTIONS[0];
  const visibleCaseStudies = filterCaseStudies(workFilter, CASE_STUDIES);
  const activeTestimonial =
    TESTIMONIALS.find((t) => t.id === activeTestimonialId) ?? TESTIMONIALS[0];

  const featuredInsight = INSIGHTS.find((a) => a.featured) ?? INSIGHTS[0];
  const secondaryInsights = INSIGHTS.filter((a) => a.slug !== featuredInsight.slug).slice(0, 3);

  const erpService = SERVICES.find((s) => s.slug === 'erp-software')!;
  const chatbotService = SERVICES.find((s) => s.slug === 'ai-chatbots')!;
  const gridStandardServices = SERVICES.filter(
    (s) => s.slug !== 'erp-software' && s.slug !== 'ai-chatbots',
  );

  return (
    <div className="bg-white text-[#0F172A]">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-black/5 bg-white grid-backdrop-light">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-[440px] w-[520px] rounded-full bg-[#FC5200]/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#FC5200]/20 bg-[#FFF8F3] px-3 py-1.5 text-xs font-mono font-medium text-[#B53C00]">
                <Sparkles className="h-3.5 w-3.5 text-[#FC5200]" />
                <span>Software · AI · Automation</span>
              </div>

              <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.035em] leading-[1.06] text-[#0F172A]">
                {SITE_INFO.tagline}
              </h1>

              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#475569]">
                We build powerful ERP, HRM, POS, and Custom software solutions, along with modern
                websites and mobile applications that help businesses operate smarter and grow
                digitally.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FD7705] via-[#FC5200] to-[#E64601] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(252,82,0,0.3)] transition-all hover:brightness-105 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  Start Your Project
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 rounded-xl border border-black/15 bg-white px-6 py-3.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A] whitespace-nowrap"
                >
                  View Our Work
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-[#475569]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#FC5200]" />
                  Free consultation
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#FC5200]" />
                  100% code ownership
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MessageSquare className="h-4 w-4 text-[#FC5200]" />
                  Bangla + English
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0">
              <HeroProductCollage />
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUSTED CLIENT LOGO MARQUEE */}
      <section className="border-b border-black/5 bg-[#FFFDFB] py-8 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-5 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#64748B]">
            Trusted by 20+ businesses
          </p>
        </div>
        <div className="relative flex overflow-hidden">
          <div className="animate-marquee-left flex shrink-0 items-center gap-12 pr-12">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, idx) => (
              <span
                key={`${logo}-${idx}`}
                className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#0F172A]/45 hover:text-[#0F172A] transition-colors whitespace-nowrap"
              >
                {logo}
              </span>
            ))}
          </div>
          <div className="animate-marquee-left flex shrink-0 items-center gap-12 pr-12" aria-hidden="true">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, idx) => (
              <span
                key={`${logo}-dup-${idx}`}
                className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#0F172A]/45 whitespace-nowrap"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SEVEN SERVICES BENTO GRID */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
              What we build
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
              Everything Your Business Needs, Under One Roof
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#475569]">
              Seven services, one team. Start with a website, grow into apps, ERP and AI, without
              switching vendors.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <Link
              href={`/services/${erpService.slug}`}
              className="group lg:row-span-2 flex flex-col justify-between rounded-2xl border border-black/10 bg-[#FFF8F3] p-6 transition-all hover:border-[#FC5200]/45 hover:shadow-[0_14px_34px_rgba(252,82,0,0.08)] min-w-0"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#B53C00]">
                    ERP · Featured
                  </span>
                  <span className="font-mono text-xs text-[#64748B]">
                    from {erpService.startingPrice}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#0F172A] group-hover:text-[#FC5200] transition-colors">
                  {erpService.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {erpService.bentoDescription}
                </p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs font-mono text-[#64748B]">
                  {erpService.bentoTags.join(' · ')}
                </div>
                <BentoErpFlow />
              </div>

              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B53C00] group-hover:gap-2.5 transition-all">
                Learn more
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>

            {gridStandardServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-6 transition-all hover:border-[#FC5200]/45 hover:shadow-[0_12px_30px_rgba(15,23,42,0.06)] min-w-0"
              >
                <div className="min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-[#64748B]">
                      {service.index}
                    </span>
                    <span className="font-mono text-xs text-[#B53C00]">
                      from {service.startingPrice}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#0F172A] group-hover:text-[#FC5200] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {service.bentoDescription}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-black/5 flex items-center justify-between gap-2 min-w-0">
                  <span className="font-mono text-[11px] text-[#64748B] truncate min-w-0">
                    {service.bentoTags.join(' · ')}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F172A] group-hover:text-[#FC5200] shrink-0">
                    Learn more <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}

            <Link
              href={`/services/${chatbotService.slug}`}
              className="group md:col-span-2 lg:col-span-3 flex flex-col lg:grid gap-6 lg:grid-cols-12 lg:items-center rounded-2xl border border-black/10 bg-[#FFFDFB] p-6 transition-all hover:border-[#FC5200]/45 hover:shadow-[0_14px_34px_rgba(252,82,0,0.08)] min-w-0"
            >
              <div className="lg:col-span-7 min-w-0">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-[#B53C00]">
                    AI · Featured
                  </span>
                  <span className="font-mono text-xs text-[#64748B]">
                    from {chatbotService.startingPrice}
                  </span>
                </div>
                <h3 className="mt-2.5 font-display text-2xl font-bold text-[#0F172A] group-hover:text-[#FC5200] transition-colors">
                  {chatbotService.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#475569] max-w-2xl">
                  {chatbotService.bentoDescription}
                </p>
                <div className="mt-4 flex items-center gap-4 text-xs font-mono text-[#64748B]">
                  <span>{chatbotService.bentoTags.join(' · ')}</span>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B53C00]">
                  Learn more <ArrowRight className="h-4 w-4" />
                </span>
              </div>
              <div className="lg:col-span-5 min-w-0">
                <BentoChatbotPreview />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. OBSIDIAN AI 24/7 SHOWCASE */}
      <section className="relative overflow-hidden bg-[#0A0A0A] grid-backdrop-dark py-16 sm:py-24 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/4 h-72 w-72 rounded-full bg-[#FC5200]/15 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FD7705]">
                AI Solutions
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white">
                AI That Works For Your Business 24/7
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A3A3A3]">
                Chatbots talk to your customers. Agents do the work behind the scenes. Together they
                answer, sell and update your systems while your team focuses on what matters.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  { icon: Zap, title: 'Instant replies', detail: 'Answers in seconds, day or night.' },
                  { icon: CheckCircle2, title: 'Order taking', detail: 'Checks stock, confirms and logs orders.' },
                  { icon: Bot, title: 'Lead capture', detail: 'Qualifies buyers and sends them to your CRM.' },
                  { icon: MessageSquare, title: 'Bangla + English', detail: 'Understands Bangla, English and Banglish.' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-white/10 bg-[#161616] p-4"
                    >
                      <Icon className="h-4 w-4 text-[#FD7705]" />
                      <h3 className="mt-2 font-display text-sm font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#A3A3A3]">{item.detail}</p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  href="/services/ai-chatbots"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FD7705] to-[#FC5200] px-5 py-3 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(252,82,0,0.3)] hover:brightness-105"
                >
                  Build Your AI Assistant
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <div className="flex items-center gap-5 text-xs">
                  <div>
                    <p className="font-display text-lg font-bold text-white tabular-nums">80%</p>
                    <p className="text-[#A3A3A3]">faster response</p>
                  </div>
                  <div className="h-8 w-px bg-white/15" />
                  <div>
                    <p className="font-display text-lg font-bold text-white tabular-nums">24/7</p>
                    <p className="text-[#A3A3A3]">support</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0">
              <AiShopBotWidget />
            </div>
          </div>
        </div>
      </section>

      {/* 5. SOLUTIONS BY INDUSTRY */}
      <section className="py-16 sm:py-24 bg-[#FFF8F3] border-y border-black/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
              Solutions by industry
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
              The right stack for how your industry works
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Industry stack explorer"
            className="mt-8 flex flex-wrap justify-center gap-2"
          >
            {INDUSTRY_SOLUTIONS.map((ind) => {
              const selected = ind.id === activeIndustry.id;
              return (
                <button
                  key={ind.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveIndustryId(ind.id)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    selected
                      ? 'bg-[#0F172A] text-white shadow-sm'
                      : 'bg-white border border-black/10 text-[#475569] hover:text-[#0F172A] hover:border-black/25'
                  }`}
                >
                  {ind.name}
                </button>
              );
            })}
          </div>

          <motion.div
            key={activeIndustry.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="mt-8 grid gap-8 rounded-2xl border border-black/10 bg-white p-6 sm:p-10 shadow-sm lg:grid-cols-12 items-center"
          >
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold text-[#B53C00]">
                {activeIndustry.name}
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
                {activeIndustry.headline}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                {activeIndustry.description}
              </p>
              <ul className="mt-5 space-y-2.5">
                {activeIndustry.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2.5 text-sm text-[#0F172A]">
                    <Check className="h-4 w-4 shrink-0 text-[#FC5200]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/contact?need=${encodeURIComponent(activeIndustry.name)}`}
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FD7705] to-[#FC5200] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:brightness-105"
              >
                {activeIndustry.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-6 rounded-2xl border border-black/10 bg-[#FFF8F3] p-5 sm:p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-4">
                Recommended Backbenchers Lab stack
              </p>
              <div className="space-y-3">
                {activeIndustry.stackItems.map((item) => (
                  <Link
                    key={item.title}
                    href={`/services/${item.slug}`}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-black/10 bg-white p-4 transition-all hover:border-[#FC5200]"
                  >
                    <div>
                      <p className="font-display text-sm sm:text-base font-bold text-[#0F172A] group-hover:text-[#FC5200] transition-colors">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#64748B]">{item.subtitle}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#64748B] group-hover:text-[#FC5200] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. ERP & HRM PRODUCT DEEP-DIVES */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 order-2 lg:order-1 min-w-0">
              <ErpInventoryMockup />
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2 min-w-0">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
                Backbenchers Lab ERP
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
                Run every branch from one source of truth
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                Inventory, sales, purchase and accounting connected in real time, tailored to your
                workflow, not the other way round.
              </p>
              <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-sm text-[#0F172A]">
                {[
                  'Multi-branch inventory',
                  'Sales & POS',
                  'Purchase & suppliers',
                  'Accounting & VAT reports',
                  'Barcode & batch tracking',
                  'Role-based access',
                ].map((feat) => (
                  <li key={feat} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#FC5200] shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/contact?need=ERP"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#FC5200] transition-colors"
                >
                  Request a Demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services/erp-software"
                  className="inline-flex items-center gap-2 rounded-xl border border-black/15 px-5 py-3 text-sm font-semibold text-[#0F172A] hover:border-black"
                >
                  Explore ERP Software
                </Link>
              </div>
            </div>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 min-w-0">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
                Backbenchers Lab HRM
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
                Payroll in an afternoon, not a week
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                Attendance, leave, payroll and an employee self-service portal, for offices,
                factories and field teams alike.
              </p>
              <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-sm text-[#0F172A]">
                {[
                  'Biometric & GPS attendance',
                  'One-click payroll',
                  'Leave & approvals',
                  'Employee self-service app',
                  'Overtime & shift rules',
                  'Payslips & tax reports',
                ].map((feat) => (
                  <li key={feat} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#FC5200] shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/contact?need=HRM"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#FC5200] transition-colors"
                >
                  Request a Demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services/hrm-software"
                  className="inline-flex items-center gap-2 rounded-xl border border-black/15 px-5 py-3 text-sm font-semibold text-[#0F172A] hover:border-black"
                >
                  Explore HRM Software
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6 min-w-0">
              <HrmPayrollMockup />
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY BACKBENCHERS LAB 01-06 */}
      <section className="py-16 sm:py-24 bg-[#FFFDFB] border-t border-black/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
              Why Backbenchers Lab
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
              Backbenchers by name. Front-row by results.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CARDS.map((card) => (
              <div
                key={card.num}
                className="rounded-2xl border border-black/10 bg-white p-6 transition-all hover:border-[#FC5200]/35"
              >
                <span className="font-mono text-xs font-bold text-[#FC5200]">{card.num}</span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#0F172A]">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{card.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. OBSIDIAN STATS & 6-STEP PROCESS */}
      <section className="bg-[#0A0A0A] grid-backdrop-dark py-16 sm:py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 border-b border-white/10 pb-14 lg:grid-cols-4">
            {HOME_STATS.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-[#141414] p-6">
                <p className="font-display text-4xl sm:text-5xl font-bold text-white">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-sm text-[#A3A3A3]">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FD7705]">
                How we work
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white">
                From first call to live product in six clear steps
              </h2>
              <p className="mt-3 text-base text-[#A3A3A3]">
                You’ll always know where things stand: clear updates, a shared board, and one project
                manager who takes responsibility for your timeline.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.step}
                  className="rounded-2xl border border-white/10 bg-[#161616] p-6"
                >
                  <span className="font-mono text-xs font-bold text-[#FD7705]">{step.step}</span>
                  <h3 className="mt-2.5 font-display text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A3A3A3]">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. CASE STUDIES WITH CATEGORY FILTER */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
                Case studies
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
                Work that moved the numbers
              </h2>
            </div>

            <div className="flex items-center gap-2">
              {(['All', 'Web', 'ERP'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setWorkFilter(cat)}
                  className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    workFilter === cat
                      ? 'bg-[#0F172A] text-white'
                      : 'border border-black/10 bg-white text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {visibleCaseStudies.map((study) => (
              <Link
                key={study.slug}
                href={`/work/${study.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white transition-all hover:border-[#FC5200]/45 hover:shadow-[0_14px_34px_rgba(15,23,42,0.06)]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#F8FAFC]">
                  <img
                    src={study.image}
                    alt={study.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-[#64748B]">
                      <span className="font-semibold text-[#B53C00]">{study.category}</span>
                      <span>{study.timeline}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#0F172A] group-hover:text-[#FC5200] transition-colors">
                      {study.shortTitle}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#64748B]">{study.industry}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F172A] group-hover:text-[#FC5200]">
                    Read case study <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-xl border border-black/15 px-5 py-3 text-sm font-semibold text-[#0F172A] hover:border-[#0F172A]"
            >
              View All Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 10. DUAL-ROW TECH STACK MARQUEE */}
      <section className="border-y border-black/5 bg-[#FFF8F3] py-16 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center mb-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
            Tech stack
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
            Modern tools, chosen for the job, not the trend
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#475569]">
            Proven frameworks and cloud infrastructure, so your product is fast today and easy to
            hire for tomorrow.
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex overflow-hidden">
            <div className="animate-marquee-left flex shrink-0 gap-4 pr-4">
              {[...TECH_ROW_1, ...TECH_ROW_1].map((tech, idx) => (
                <div
                  key={`${tech}-${idx}`}
                  className="flex items-center gap-3 rounded-xl border border-black/10 bg-white px-4 py-2.5 shadow-2xs shrink-0"
                >
                  <TechLogoBadge name={tech} size="sm" />
                  <span className="font-display text-sm font-semibold text-[#0F172A] whitespace-nowrap">
                    {tech}
                  </span>
                </div>
              ))}
            </div>
            <div className="animate-marquee-left flex shrink-0 gap-4 pr-4" aria-hidden="true">
              {[...TECH_ROW_1, ...TECH_ROW_1].map((tech, idx) => (
                <div
                  key={`${tech}-dup-${idx}`}
                  className="flex items-center gap-3 rounded-xl border border-black/10 bg-white px-4 py-2.5 shadow-2xs shrink-0"
                >
                  <TechLogoBadge name={tech} size="sm" />
                  <span className="font-display text-sm font-semibold text-[#0F172A] whitespace-nowrap">
                    {tech}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex overflow-hidden">
            <div className="animate-marquee-right flex shrink-0 gap-4 pr-4">
              {[...TECH_ROW_2, ...TECH_ROW_2].map((tech, idx) => (
                <div
                  key={`${tech}-${idx}`}
                  className="flex items-center gap-3 rounded-xl border border-black/10 bg-white px-4 py-2.5 shadow-2xs shrink-0"
                >
                  <TechLogoBadge name={tech} size="sm" />
                  <span className="font-display text-sm font-semibold text-[#0F172A] whitespace-nowrap">
                    {tech}
                  </span>
                </div>
              ))}
            </div>
            <div className="animate-marquee-right flex shrink-0 gap-4 pr-4" aria-hidden="true">
              {[...TECH_ROW_2, ...TECH_ROW_2].map((tech, idx) => (
                <div
                  key={`${tech}-dup-${idx}`}
                  className="flex items-center gap-3 rounded-xl border border-black/10 bg-white px-4 py-2.5 shadow-2xs shrink-0"
                >
                  <TechLogoBadge name={tech} size="sm" />
                  <span className="font-display text-sm font-semibold text-[#0F172A] whitespace-nowrap">
                    {tech}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. CLIENT STORIES TESTIMONIALS */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
              Client stories
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
              What our clients say after launch
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-2xl border border-black/10 bg-[#0A0A0A] p-7 sm:p-9 text-white flex flex-col justify-between">
              <div>
                <Quote className="h-8 w-8 text-[#FD7705]" />
                <p className="mt-5 font-display text-xl sm:text-2xl font-medium leading-relaxed text-white">
                  “{activeTestimonial.quote}”
                </p>
              </div>
              <div className="mt-8 flex items-center gap-3.5 pt-6 border-t border-white/10">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FC5200] font-mono text-sm font-bold text-white">
                  {activeTestimonial.initials}
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-white">
                    {activeTestimonial.name}
                  </p>
                  <p className="text-xs text-[#A3A3A3]">{activeTestimonial.role}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              {TESTIMONIALS.map((item) => {
                const selected = item.id === activeTestimonial.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTestimonialId(item.id)}
                    className={`w-full text-left rounded-2xl border p-5 transition-all cursor-pointer ${
                      selected
                        ? 'border-[#FC5200] bg-[#FFF8F3] shadow-sm'
                        : 'border-black/10 bg-white hover:border-black/25'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                          selected
                            ? 'bg-[#FC5200] text-white'
                            : 'bg-[#F1F5F9] text-[#0F172A]'
                        }`}
                      >
                        {item.initials}
                      </span>
                      <div>
                        <p className="font-display text-sm font-bold text-[#0F172A]">{item.name}</p>
                        <p className="text-xs text-[#64748B]">{item.role}</p>
                      </div>
                    </div>
                    <p className="mt-3 line-clamp-3 text-xs sm:text-sm leading-relaxed text-[#475569]">
                      “{item.quote}”
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 12. ENGAGEMENT MODELS */}
      <section className="py-16 sm:py-24 bg-[#FFFDFB] border-y border-black/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
              Engagement models
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
              Work with us the way that fits
            </h2>
            <p className="mt-2 text-base text-[#475569]">
              Transparent, written quotes. No hidden charges, ever.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {ENGAGEMENT_MODELS.map((model) => (
              <div
                key={model.id}
                className={`relative flex flex-col justify-between rounded-2xl border p-7 ${
                  model.popular
                    ? 'border-[#FC5200] bg-white shadow-[0_20px_50px_rgba(252,82,0,0.1)]'
                    : 'border-black/10 bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-[#0F172A]">{model.name}</h3>
                    {model.popular && (
                      <span className="rounded-lg bg-[#FFF0E5] px-2.5 py-1 font-mono text-[11px] font-bold text-[#B53C00]">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-[#475569]">{model.subtitle}</p>

                  <div className="mt-5 border-y border-black/5 py-4">
                    <p className="font-display text-lg font-bold text-[#0F172A]">
                      {model.headlinePrice}
                    </p>
                    <p className="mt-0.5 text-xs text-[#64748B]">{model.subPrice}</p>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm text-[#0F172A]">
                    {model.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2.5">
                        <Check className="h-4 w-4 text-[#FC5200] shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className={`mt-7 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all ${
                    model.popular
                      ? 'bg-gradient-to-r from-[#FD7705] to-[#FC5200] text-white shadow-sm hover:brightness-105'
                      : 'bg-[#0F172A] text-white hover:bg-[#FC5200]'
                  }`}
                >
                  {model.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. INSIGHTS SECTION */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
                Insights
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
                Ideas for growing with software & AI
              </h2>
            </div>
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B53C00] hover:underline whitespace-nowrap"
            >
              Read the Blog
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <Link
              href={`/insights/${featuredInsight.slug}`}
              className="group lg:col-span-6 flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white transition-all hover:border-[#FC5200]/45 hover:shadow-md"
            >
              {featuredInsight.image && (
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#0F172A]">
                  <img
                    src={featuredInsight.image}
                    alt={featuredInsight.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#64748B]">
                    <span className="font-semibold text-[#B53C00]">
                      Featured · {featuredInsight.category}
                    </span>
                    <span>·</span>
                    <span>{featuredInsight.publishedAt}</span>
                    <span>·</span>
                    <span>{featuredInsight.readTime}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-[#0F172A] group-hover:text-[#FC5200] transition-colors">
                    {featuredInsight.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {featuredInsight.excerpt}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B53C00]">
                  Read article <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>

            <div className="lg:col-span-6 space-y-4">
              {secondaryInsights.map((article) => (
                <Link
                  key={article.slug}
                  href={`/insights/${article.slug}`}
                  className="group block rounded-2xl border border-black/10 bg-white p-5 transition-all hover:border-[#FC5200]/45 hover:shadow-sm"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#64748B]">
                    <span className="font-semibold text-[#B53C00]">{article.category}</span>
                    <span>·</span>
                    <span>{article.publishedAt}</span>
                    <span>·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#0F172A] group-hover:text-[#FC5200] transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-[#475569]">{article.excerpt}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0F172A] group-hover:text-[#FC5200]">
                    Read more <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 14. FAQ & FINAL CTA BANNER */}
      <section className="py-16 sm:py-24 bg-[#FFF8F3] border-t border-black/5">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
              FAQ
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
              Questions we hear every week
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#475569]">
              Still unsure?{' '}
              <Link href="/contact" className="font-semibold text-[#B53C00] hover:underline">
                Talk to a real person
              </Link>
              , we reply within one business hour.
            </p>
          </div>

          <FaqAccordion items={HOMEPAGE_FAQS} defaultOpenIndex={0} />
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
