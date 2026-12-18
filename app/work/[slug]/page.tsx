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
    <div className="bg-white text-[#0F172A]">
      <section className="border-b border-black/5 bg-white grid-backdrop-light py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-[#64748B] mb-6"
          >
            <Link href="/" className="hover:text-[#0F172A]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/work" className="hover:text-[#0F172A]">
              Work
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[#0F172A]">{study.client}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#64748B]">
            <span className="font-semibold text-[#B53C00]">{study.category}</span>
            <span>·</span>
            <span>{study.timeline}</span>
            <span>·</span>
            <span>{study.industry}</span>
          </div>

          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.08] text-[#0F172A]">
            {study.title}
          </h1>

          <div className="mt-8 overflow-hidden rounded-2xl border border-black/10 bg-[#0F172A] aspect-[16/9] shadow-[0_16px_40px_rgba(15,23,42,0.08)]">
            <img
              src={study.image}
              alt={study.imageAlt}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Goal', value: study.goal },
              { label: 'Scope', value: study.scope },
              { label: 'Users', value: study.users },
              { label: 'Team', value: study.team },
            ].map((meta) => (
              <div
                key={meta.label}
                className="rounded-xl border border-black/10 bg-[#FFF8F3] p-4"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#B53C00]">
                  {meta.label}
                </p>
                <p className="mt-1.5 text-xs sm:text-sm font-medium leading-snug text-[#0F172A]">
                  {meta.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white border-b border-black/5">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
              01 · Overview
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
              {study.summaryHeading}
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-[#475569]">
              {study.summaryParagraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-black/10 bg-[#FFFDFB] p-6 sm:p-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
              02 · The Challenge
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
              {study.challengeHeading}
            </h2>
            <div className="mt-4 space-y-3 text-sm sm:text-base leading-relaxed text-[#475569]">
              {study.challengeParagraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {study.challengeBullets.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-[#0F172A]">
                  <CheckCircle2 className="h-4 w-4 text-[#FC5200] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
              03 · The Solution
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
              {study.solutionHeading}
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-[#475569]">
              {study.solutionParagraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {study.features.map((feat) => (
                <div
                  key={feat.title}
                  className="rounded-xl border border-black/10 bg-[#FFF8F3] p-5"
                >
                  <h3 className="font-display text-base font-bold text-[#0F172A]">{feat.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FC5200]">
              04 · Delivery &amp; Outcome
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
              {study.deliveryHeading}
            </h2>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {study.deliveryPhases.map((phase) => (
                <div
                  key={phase.title}
                  className="rounded-xl border border-black/10 bg-white p-4"
                >
                  <span className="font-mono text-xs font-bold text-[#FC5200]">{phase.duration}</span>
                  <h3 className="mt-1 font-display text-sm font-bold text-[#0F172A]">
                    {phase.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">{phase.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-[#FC5200]/25 bg-[#0A0A0A] p-6 sm:p-8 text-white">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FD7705]">
                Final Outcome
              </p>
              <div className="mt-3 space-y-3 text-sm sm:text-base leading-relaxed text-[#D4D4D8]">
                {study.outcomeParagraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-[#FFFDFB]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">More case studies</h2>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B53C00] hover:underline"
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
                className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white hover:border-[#FC5200]/50 transition-all"
              >
                <div className="aspect-[16/9] bg-[#0F172A] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5">
                  <p className="font-mono text-xs text-[#64748B]">
                    <span className="font-semibold text-[#B53C00]">{item.category}</span> ·{' '}
                    {item.timeline}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#0F172A] group-hover:text-[#B53C00]">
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
