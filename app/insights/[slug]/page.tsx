import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { CtaBanner } from '@/components/CtaBanner';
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
    return { title: 'Article Not Found — Backbenchers Lab' };
  }
  return {
    title: `${article.title} — Backbenchers Lab`,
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
    <div className="bg-white text-[#0F172A]">
      <article className="border-b border-black/5 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-[#64748B] mb-6"
          >
            <Link href="/" className="hover:text-[#0F172A]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/insights" className="hover:text-[#0F172A]">
              Insights
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[#B53C00]">{article.category}</span>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#64748B]">
              <span className="font-semibold text-[#B53C00]">{article.category}</span>
              <span>·</span>
              <span>{article.publishedAt}</span>
              <span>·</span>
              <span>{article.readTime}</span>
            </div>
            <InsightCopyButton />
          </div>

          <h1 className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.1] text-[#0F172A]">
            {article.title}
          </h1>

          <div className="mt-5 flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F172A] font-display text-xs font-bold text-white">
              BL
            </span>
            <div>
              <p className="text-sm font-semibold text-[#0F172A]">{article.author}</p>
              <p className="text-xs text-[#64748B]">{article.authorRole}</p>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-black/10 aspect-[16/9] bg-[#0F172A]">
            {article.image ? (
              <img
                src={article.image}
                alt={article.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <InsightCoverArt theme={article.coverTheme} />
            )}
          </div>

          <div className="mt-10 space-y-8">
            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-[#0F172A]">
              {article.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-3 pt-2">
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0F172A]">
                  {section.heading}
                </h2>
                <p className="text-base leading-relaxed text-[#475569]">{section.body}</p>
                {section.bullets && (
                  <ul className="mt-4 space-y-3 rounded-2xl border border-black/10 bg-[#FFFDFB] p-5 sm:p-6">
                    {section.bullets.map((b) => (
                      <li key={b.label} className="flex items-start gap-2.5 text-sm leading-relaxed">
                        <CheckCircle2 className="h-4 w-4 text-[#FC5200] shrink-0 mt-1" />
                        <span className="text-[#475569]">
                          <strong className="font-semibold text-[#0F172A]">{b.label}: </strong>
                          {b.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="rounded-2xl border border-[#FC5200]/30 bg-[#FFF8F3] p-6 sm:p-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#B53C00]">
                Key Takeaway
              </p>
              <p className="mt-2 font-display text-lg sm:text-xl font-bold text-[#0F172A]">
                {article.takeaway}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-4">
                <p className="text-sm font-medium text-[#475569]">{article.ctaSubject}</p>
                <Link
                  href={article.ctaHref}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#FC5200] transition-colors"
                >
                  {article.ctaButtonLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="py-14 sm:py-16 bg-[#FFFDFB]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">Keep reading</h2>
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B53C00] hover:underline"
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
                className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white hover:border-[#FC5200]/50 transition-all"
              >
                <div className="aspect-[16/10] bg-[#0F172A] overflow-hidden">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <InsightCoverArt theme={item.coverTheme} />
                  )}
                </div>
                <div className="p-5">
                  <p className="font-mono text-xs text-[#64748B]">
                    <span className="font-semibold text-[#B53C00]">{item.category}</span> ·{' '}
                    {item.readTime}
                  </p>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#0F172A] group-hover:text-[#B53C00]">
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
