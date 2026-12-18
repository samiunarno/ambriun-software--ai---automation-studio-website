'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Search } from 'lucide-react';
import { INSIGHT_FILTER_CATEGORIES, INSIGHTS, type InsightCategory } from '@/content/insights';
import { filterInsights, validateNewsletterEmail } from '@/lib/validation';
import { InsightCoverArt } from './TechLogoSvg';

export function InsightsClient() {
  const [category, setCategory] = useState<InsightCategory>('All');
  const [query, setQuery] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const featured = INSIGHTS.find((a) => a.featured) ?? INSIGHTS[0];
  const filtered = filterInsights(category, query, INSIGHTS);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateNewsletterEmail(newsletterEmail);
    if (!res.valid) {
      setNewsletterError(res.error ?? 'Enter a valid email address.');
      return;
    }
    setNewsletterError(null);
    setNewsletterSubmitted(true);
  };

  return (
    <div className="bg-white text-[#0F172A]">
      <section className="border-b border-black/5 bg-white grid-backdrop-light py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
                Insights
              </p>
              <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.08] text-[#0F172A]">
                Ideas, guides and lessons from building software
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#475569]">
                Practical writing on AI, ERP, SaaS architecture, and building software that actually
                works, from the Backbenchers Lab team.
              </p>
            </div>

            <div className="w-full lg:w-80">
              <label htmlFor="insights-search" className="sr-only">
                Search articles
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                <input
                  id="insights-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search articles..."
                  className="w-full rounded-xl border border-black/15 bg-white py-3 pl-10 pr-4 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#FC5200] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-[#FFFDFB] border-b border-black/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
            Featured
          </p>

          <Link
            href={`/insights/${featured.slug}`}
            className="mt-4 group grid overflow-hidden rounded-2xl border border-black/10 bg-white lg:grid-cols-12 shadow-[0_12px_32px_rgba(15,23,42,0.05)] hover:border-[#FC5200]/50 transition-all"
          >
            <div className="lg:col-span-6 relative aspect-[16/10] bg-[#0F172A] overflow-hidden">
              {featured.image ? (
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <InsightCoverArt theme={featured.coverTheme} />
              )}
            </div>

            <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#64748B]">
                  <span className="font-semibold text-[#B53C00]">{featured.category}</span>
                  <span>·</span>
                  <span>{featured.readTime}</span>
                  <span>·</span>
                  <span>{featured.publishedAt}</span>
                </div>
                <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0F172A] group-hover:text-[#B53C00] transition-colors">
                  {featured.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#475569]">
                  {featured.excerpt}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#B53C00]">
                Read article
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white border-b border-black/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter insights">
              {INSIGHT_FILTER_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors min-h-[40px] cursor-pointer ${
                      active
                        ? 'bg-[#0F172A] text-white'
                        : 'border border-black/10 bg-[#FFFDFB] text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <p className="font-mono text-xs text-[#64748B]">
              {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-black/10 bg-[#FFFDFB] p-10 text-center">
              <p className="font-display text-lg font-bold text-[#0F172A]">
                No matching articles found
              </p>
              <p className="mt-1 text-sm text-[#475569]">
                Try clearing your search filter or picking another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setQuery('');
                }}
                className="mt-4 rounded-xl bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#FC5200] transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((article) => (
                <Link
                  key={article.slug}
                  href={`/insights/${article.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white hover:border-[#FC5200]/50 hover:shadow-[0_12px_28px_rgba(15,23,42,0.06)] transition-all"
                >
                  <div className="relative aspect-[16/10] bg-[#0F172A] overflow-hidden">
                    {article.image ? (
                      <img
                        src={article.image}
                        alt={article.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <InsightCoverArt theme={article.coverTheme} />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-xs text-[#64748B]">
                        <span className="font-semibold text-[#B53C00]">{article.category}</span>
                        <span>
                          {article.publishedAt} · {article.readTime}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#0F172A] group-hover:text-[#B53C00] transition-colors">
                        {article.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569] line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B53C00]">
                      Read article
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FFF8F3] grid-backdrop-cream">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#0F172A]">
            One practical note a month
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#475569]">
            New case studies and technical lessons, straight to your inbox. No spam.
          </p>

          {newsletterSubmitted ? (
            <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-[#10B981]/30 bg-white px-5 py-3.5 text-sm font-semibold text-[#047857]">
              <CheckCircle2 className="h-4 w-4" />
              Subscribed ({newsletterEmail}). Thank you for reading with us.
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              className="mt-6 mx-auto flex max-w-md flex-col sm:flex-row gap-2.5"
              noValidate
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Work email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  if (newsletterError) setNewsletterError(null);
                }}
                placeholder="you@company.com"
                className="flex-1 rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#FC5200] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-xl bg-[#0F172A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#FC5200] transition-colors cursor-pointer shrink-0"
              >
                Subscribe
              </button>
            </form>
          )}
          {newsletterError && (
            <p className="mt-2 text-xs font-medium text-[#DC2626]">{newsletterError}</p>
          )}
        </div>
      </section>
    </div>
  );
}
