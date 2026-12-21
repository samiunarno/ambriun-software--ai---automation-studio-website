'use client';

import { StudioImage } from '@/components/StudioImage';
import '@/layouts/interior.css';
import { StudioDrawing } from '@/components/StudioDrawing';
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
    <div className="interior">
      <section className="mast illustrated">
        <div className="wrap">
          <div className="study-pair">
            <div className="max-w-4xl">
              <p className="eyebrow">
                Insights
              </p>
              <h1>
                Ideas, guides and lessons from building software
              </h1>
              <p className="lead">
                Practical writing on AI, ERP, SaaS architecture, and building software that actually
                works, from the Ambriun team.
              </p>

              <div className="mt-7 w-full max-w-md">
                <label htmlFor="insights-search" className="sr-only">
                  Search articles
                </label>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 muted" />
                  <input
                    id="insights-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search articles..."
                    className="field pl-12!"
                  />
                </div>
              </div>
            </div>
            <StudioDrawing kind="insights"/>
          </div>
        </div>
      </section>

      <section hidden={!!query.trim()} className="band tint border-b border-[var(--line)]">
        <div className="wrap">
          <p className="eyebrow">
            Featured
          </p>

          <Link
            href={`/insights/${featured.slug}`}
            className="mt-8 feature"
          >
            <div className="feature-frame" data-image-reveal>
              {featured.image ? (
                <StudioImage
                  src={featured.image}
                  alt={featured.title}
                  className="h-full w-full object-cover "
                />
              ) : (
                <InsightCoverArt theme={featured.coverTheme} />
              )}
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs muted">
                  <span className="font-semibold accent">{featured.category}</span>
                  <span>·</span>
                  <span>{featured.readTime}</span>
                  <span>·</span>
                  <span>{featured.publishedAt}</span>
                </div>
                <h2 className="mt-3 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] page-ink ">
                  {featured.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed ink">
                  {featured.excerpt}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold accent">
                Read article
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter insights">
              {INSIGHT_FILTER_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(cat)}
                    className="choice"
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <p aria-live="polite" className="font-mono text-xs muted">
              {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="mt-10 panel p-10 text-center">
              <p className="font-display text-lg font-semibold page-ink">
                No matching articles found
              </p>
              <p className="mt-1 text-sm ink">
                Try clearing your search filter or picking another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setQuery('');
                }}
                className="mt-4 btn-secondary"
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
                  className="group flex flex-col overflow-hidden panel hover:border-violet-400/50 press-card"
                >
                  <div className="relative aspect-[16/10] page-surface overflow-hidden">
                    {article.image ? (
                      <StudioImage
                        src={article.image}
                        alt={article.title}
                        className="h-full w-full object-cover "
                      />
                    ) : (
                      <InsightCoverArt theme={article.coverTheme} />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-xs muted">
                        <span className="font-semibold accent">{article.category}</span>
                        <span>
                          {article.publishedAt} · {article.readTime}
                        </span>
                      </div>
                      <h2 className="mt-2 font-display text-lg font-semibold leading-snug page-ink ">
                        {article.title}
                      </h2>
                      <p className="mt-2 text-base leading-relaxed ink line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold accent">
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

      <section className="band tint grid-backdrop-cream">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 data-reveal className="title">
            One practical note a month
          </h2>
          <p className="mt-2 text-sm sm:text-base ink">
            New case studies and technical lessons, straight to your inbox. No spam.
          </p>

          {newsletterSubmitted ? (
            <div role="status" className="mt-6 inline-flex items-center gap-2 rounded-xl border border-[#10B981]/30 page-surface px-5 py-3.5 text-sm font-semibold page-good">
              <CheckCircle2 className="h-4 w-4" />
              Subscribed ({newsletterEmail}). Thank you for reading with us.
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              className="mt-6 mx-auto flex max-w-md flex-col sm:flex-row gap-2.5"
              noValidate
            >
              <label htmlFor="insights-newsletter-email" className="sr-only">
                Work email address
              </label>
              <input
                id="insights-newsletter-email"
                type="email"
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  if (newsletterError) setNewsletterError(null);
                }}
                placeholder="you@company.com"
                className="field flex-1"
              />
              <button
                type="submit"
                className="btn-primary"
              >
                Subscribe
              </button>
            </form>
          )}
          {newsletterError && (
            <p role="alert" className="mt-2 text-sm font-medium page-error">{newsletterError}</p>
          )}
        </div>
      </section>
    </div>
  );
}
