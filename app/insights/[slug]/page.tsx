import { BrandMark } from '@/components/BrandMark';
import { StudioImage } from '@/components/StudioImage';
import '@/layouts/interior.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { CtaBanner } from '@/components/CtaBanner';
import { SectionRail } from '@/components/SectionRail';
import { InsightCopyButton } from '@/components/InsightCopyButton';
import { InsightCoverArt } from '@/components/TechLogoSvg';
import { INSIGHTS, findInsightBySlug } from '@/content/insights';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return INSIGHTS.flatMap((article) => [
    { slug: article.slug },
    ...article.aliasSlugs.map((alias) => ({ slug: alias })),
  ]);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = findInsightBySlug(slug);
  if (!article) {
    return { title: 'Article Not Found — Ambriun' };
  }
  return {
    title: `${article.title} — Ambriun`,
    description: article.excerpt,
  };
}

export default async function InsightArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = findInsightBySlug(slug);
  if (!article) {
    notFound();
  }

  const related = INSIGHTS.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <div className="interior">
      <article className="mast">
        <div className="wrap max-w-[792px]">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-mono muted mb-10"
          >
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/insights" className="hover:underline">
              Insights
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold accent">{article.category}</span>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs muted">
              <span className="font-semibold accent">{article.category}</span>
              <span>·</span>
              <span>{article.publishedAt}</span>
              <span>·</span>
              <span>{article.readTime}</span>
            </div>
            <InsightCopyButton />
          </div>

          <h1 className="detail-title">
            {article.title}
          </h1>

          <div className="mt-5 flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg page-surface font-display text-xs font-semibold page-ink">
              <BrandMark compact/>
            </span>
            <div>
              <p className="text-sm font-semibold page-ink">{article.author}</p>
              <p className="text-xs muted">{article.authorRole}</p>
            </div>
          </div>

          <div data-image-reveal className="mt-8 overflow-hidden rounded-2xl border border-[var(--line)] aspect-[16/9] page-surface">
            {article.image ? (
              <StudioImage
                src={article.image}
                alt={article.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <InsightCoverArt theme={article.coverTheme} />
            )}
          </div>

        </div>
        <div className="wrap reading-layout mt-12">
          <SectionRail article entries={article.sections.map((section, index) => ({
            id: 'chapter-' + index, label: section.heading,
          }))} />
          <div className="space-y-10 body-copy">
            <div className="space-y-4 page-ink">
              {article.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {article.sections.map((section, index) => (
              <section id={'chapter-' + index} tabIndex={-1} key={section.heading} className="pt-2">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] page-ink">
                  {section.heading}
                </h2>
                <p className="mt-4">{section.body}</p>
                {section.bullets && (
                  <ul className="mt-6 space-y-4 panel p-5 sm:p-6">
                    {section.bullets.map((b) => (
                      <li key={b.label} className="flex items-start gap-2.5 text-base leading-relaxed">
                        <CheckCircle2 className="h-4 w-4 accent shrink-0 mt-1" />
                        <span className="ink">
                          <strong className="font-semibold page-ink">{b.label}: </strong>
                          {b.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="rounded-2xl border border-violet-400/30 page-surface p-6 sm:p-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest accent">
                Key Takeaway
              </p>
              <p className="mt-2 font-display text-lg sm:text-xl font-semibold page-ink">
                {article.takeaway}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-4">
                <p className="text-sm font-medium ink">{article.ctaSubject}</p>
                <Link
                  href={article.ctaHref}
                  className="btn-primary"
                >
                  {article.ctaButtonLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="band tint">
        <div className="wrap">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold tracking-tight">Keep reading</h2>
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-sm font-semibold accent hover:underline"
            >
              All insights
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/insights/${item.slug}`}
                className="group flex flex-col overflow-hidden panel hover:border-violet-400/50"
              >
                <div data-image-reveal className="aspect-[16/10] page-surface overflow-hidden">
                  {item.image ? (
                    <StudioImage
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover "
                    />
                  ) : (
                    <InsightCoverArt theme={item.coverTheme} />
                  )}
                </div>
                <div className="p-5">
                  <p className="font-mono text-xs muted">
                    <span className="font-semibold accent">{item.category}</span> ·{' '}
                    {item.readTime}
                  </p>
                  <h3 className="mt-1.5 font-display text-base font-semibold page-ink ">
                    {item.title}
                  </h3>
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
