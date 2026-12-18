'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { WORK_STATS } from '@/content/site';
import { CASE_STUDIES, type CaseStudyCategory } from '@/content/work';
import { filterCaseStudies } from '@/lib/validation';
import { AnimatedCounter } from './AnimatedCounter';
import { CtaBanner } from './CtaBanner';

const CATEGORIES: CaseStudyCategory[] = ['All', 'Web', 'ERP'];

export function WorkClient() {
  const [selectedCategory, setSelectedCategory] = useState<CaseStudyCategory>('All');
  const featured = CASE_STUDIES.find((c) => c.featured) ?? CASE_STUDIES[0];
  const filtered = filterCaseStudies(selectedCategory, CASE_STUDIES);

  return (
    <div className="bg-white text-[#0F172A]">
      <section className="border-b border-black/5 bg-white grid-backdrop-light py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
              Our Work
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.08] text-[#0F172A]">
              Software that runs real businesses
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#475569]">
              Every project is different. Custom online stores, company sites, and tailored ERP
              systems, built from real client needs and shipped on schedule.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {WORK_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-black/10 bg-[#FFF8F3] px-5 py-6"
              >
                <p className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A]">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-[#475569]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FFFDFB] border-b border-black/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
            Featured Case Study
          </p>

          <Link
            href={`/work/${featured.slug}`}
            className="mt-4 group grid overflow-hidden rounded-2xl border border-black/10 bg-white lg:grid-cols-12 shadow-[0_12px_32px_rgba(15,23,42,0.06)] hover:border-[#FC5200]/50 transition-all"
          >
            <div className="lg:col-span-7 relative aspect-[16/10] bg-[#0F172A] overflow-hidden">
              <img
                src={featured.image}
                alt={featured.imageAlt}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>

            <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#64748B]">
                  <span className="font-semibold text-[#B53C00]">{featured.category}</span>
                  <span>·</span>
                  <span>{featured.timeline}</span>
                  <span>·</span>
                  <span>{featured.industry}</span>
                </div>

                <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0F172A] group-hover:text-[#B53C00] transition-colors">
                  {featured.title}
                </h2>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#475569]">
                  {featured.summaryParagraphs[0]}
                </p>

                <div className="mt-5 rounded-xl border border-black/5 bg-[#FFF8F3] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                    Outcome
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#0F172A]">
                    {featured.outcomeParagraphs[0]}
                  </p>
                </div>
              </div>

              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#B53C00]">
                Read full story
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#0F172A]">
                All Case Studies
              </h2>
              <p className="mt-1 text-sm text-[#475569]">
                Filter by category to explore storefronts and operational ERP systems.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors min-h-[40px] cursor-pointer ${
                      active
                        ? 'bg-[#0F172A] text-white'
                        : 'border border-black/10 bg-[#FFFDFB] text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((study) => (
              <Link
                key={study.slug}
                href={`/work/${study.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white hover:border-[#FC5200]/50 hover:shadow-[0_12px_28px_rgba(15,23,42,0.06)] transition-all"
              >
                <div className="relative aspect-[16/10] bg-[#0F172A] overflow-hidden">
                  <img
                    src={study.image}
                    alt={study.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-xs text-[#64748B]">
                      <span className="font-semibold text-[#B53C00]">{study.category}</span>
                      <span>{study.timeline}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#0F172A] group-hover:text-[#B53C00] transition-colors">
                      {study.shortTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569] line-clamp-3">
                      {study.summaryParagraphs[0]}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B53C00]">
                    Read story
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        heading="Want to see how we can help your business?"
        subheading="Book a free 30-minute consultation and get a clear project roadmap within 48 hours."
        primaryLabel="Book a Free Call"
        primaryHref="/contact"
      />
    </div>
  );
}
