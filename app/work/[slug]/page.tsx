import { StudioImage } from '@/components/StudioImage';
import '@/layouts/interior.css';
import { ProjectCover } from '@/components/WorkGrid';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { CtaBanner } from '@/components/CtaBanner';
import { CASE_STUDIES, findCaseStudyBySlug } from '@/content/work';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CASE_STUDIES.flatMap((study) => [
    { slug: study.slug },
    ...study.aliasSlugs.map((alias) => ({ slug: alias })),
  ]);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = findCaseStudyBySlug(slug);
  if (!study) {
    return { title: 'Case Study Not Found — Backbenchers Lab' };
  }
  return {
    title: `${study.shortTitle} — Backbenchers Lab`,
    description: study.summaryParagraphs[0],
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = findCaseStudyBySlug(slug);
  if (!study) {
    notFound();
  }

  const otherStudies = CASE_STUDIES.filter((c) => c.slug !== study.slug);

  return (
    <div className="interior">
      <section className="mast">
        <div className="wrap max-w-5xl">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-mono muted mb-10"
          >
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/work" className="hover:underline">
              Work
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold page-ink">{study.client}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 font-mono text-xs muted">
            <span className="font-semibold accent">{study.category}</span>
            <span>·</span>
            <span>{study.timeline}</span>
            <span>·</span>
            <span>{study.industry}</span>
          </div>

          <h1 className="detail-title">
            {study.title}
          </h1>

          <ProjectCover study={{ slug: study.slug, image: study.image, imageAlt: study.imageAlt }} detail />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Goal', value: study.goal },
              { label: 'Scope', value: study.scope },
              { label: 'Users', value: study.users },
              { label: 'Team', value: study.team },
            ].map((meta) => (
              <div
                key={meta.label}
                className="rounded-xl border border-[var(--line)] page-surface p-4"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider accent">
                  {meta.label}
                </p>
                <p className="mt-1.5 text-xs sm:text-sm font-medium leading-snug page-ink">
                  {meta.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap max-w-[840px] body-copy space-y-16">
          <div>
            <p className="eyebrow">
              01 · Overview
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold page-ink">
              {study.summaryHeading}
            </h2>
            <div className="mt-4 space-y-4">
              {study.summaryParagraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <div className="panel p-6 sm:p-8">
            <p className="eyebrow">
              02 · The Challenge
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold page-ink">
              {study.challengeHeading}
            </h2>
            <div className="mt-4 space-y-3">
              {study.challengeParagraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {study.challengeBullets.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-medium page-ink">
                  <CheckCircle2 className="h-4 w-4 accent shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">
              03 · The Solution
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold page-ink">
              {study.solutionHeading}
            </h2>
            <div className="mt-4 space-y-4">
              {study.solutionParagraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {study.features.map((feat) => (
                <div
                  key={feat.title}
                  className="border-t border-[var(--line)] py-4"
                >
                  <h3 className="font-display text-base font-semibold page-ink">{feat.title}</h3>
                  <p className="mt-1.5 text-base leading-relaxed ink">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow">
              04 · Delivery &amp; Outcome
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold page-ink">
              {study.deliveryHeading}
            </h2>

            <div className="mt-10 timeline">
              {study.deliveryPhases.map((phase) => (
                <div
                  key={phase.title}
                >
                  <span className="font-mono text-xs font-semibold accent">{phase.duration}</span>
                  <h3 className="mt-1 font-display text-sm font-semibold page-ink">
                    {phase.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed ink">{phase.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-blue-400/25 page-surface p-6 sm:p-8 page-ink">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest accent">
                Final Outcome
              </p>
              <div className="mt-3 space-y-3 text-base leading-relaxed ink">
                {study.outcomeParagraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap max-w-5xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold tracking-tight">More case studies</h2>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-semibold accent hover:underline"
            >
              All projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {otherStudies.map((item) => (
              <Link
                key={item.slug}
                href={`/work/${item.slug}`}
                className="group flex flex-col overflow-hidden panel hover:border-blue-400/50"
              >
                <div className="aspect-[16/9] page-surface overflow-hidden" data-image-reveal>
                  <StudioImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover "
                  />
                </div>
                <div className="p-5">
                  <p className="font-mono text-xs muted">
                    <span className="font-semibold accent">{item.category}</span> ·{' '}
                    {item.timeline}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold page-ink ">
                    {item.shortTitle}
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
