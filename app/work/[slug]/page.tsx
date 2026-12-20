import { StudioImage } from '@/components/StudioImage';
import '@/layouts/interior.css';
import { ProjectImage } from '@/components/ProjectImage';
import { SectionRail } from '@/components/SectionRail';
import { projectUI as ui, work } from '@/content/pages';
import '@/layouts/portfolio.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight, Crosshair, Layers3, Users, BriefcaseBusiness } from 'lucide-react';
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
    return { title: 'Case Study Not Found — Ambriun' };
  }
  return {
    title: `${study.shortTitle} — Ambriun`,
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

  const index = CASE_STUDIES.indexOf(study);
  const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length];
  const prev = CASE_STUDIES[(index + CASE_STUDIES.length - 1) % CASE_STUDIES.length];
  const brief = [
    { value: study.goal, Icon: Crosshair },
    { value: study.scope, Icon: Layers3 },
    { value: study.users, Icon: Users },
    { value: study.team, Icon: BriefcaseBusiness },
  ];

  return (
    <div className="interior project-page">
      <header className="mast case-mast">
        <div className="wrap">
          <div className="case-navigation">
            <nav aria-label="Breadcrumb" className="case-trail font-mono muted">
              <Link href="/">Home</Link><ChevronRight size={14} aria-hidden/>
              <Link href="/work">Work</Link><ChevronRight size={14} aria-hidden/>
              <span className="page-ink">{study.client}</span>
            </nav>
            <nav className="case-pager" aria-label={ui.gallery}>
              <Link href={'/work/'+prev.slug} aria-label={work.previous+' · '+prev.client} title={prev.client}>
                <ArrowLeft size={18}/>
              </Link>
              <span className="font-mono">{index+1} / {CASE_STUDIES.length}</span>
              <Link href={'/work/'+next.slug} aria-label={work.next+' · '+next.client} title={next.client}>
                <ArrowRight size={18}/>
              </Link>
            </nav>
          </div>
          <div className="case-heading">
            <div className="meta"><span>{study.category}</span>·<span>{study.timeline}</span>·<span>{study.industry}</span></div>
            <h1>{study.title}</h1>
          </div>
          <ProjectImage study={{slug:study.slug, client:study.client, image:study.image, imageAlt:study.imageAlt}} />
          <dl className="brief">
            {brief.map(({value, Icon}, i) => (
              <div key={ui.details[i]} data-reveal>
                <dt><Icon size={18} aria-hidden/>{ui.details[i]}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <article className="band">
        <div className="wrap case-body">
          <SectionRail article label={ui.focus} entries={ui.chapters}/>
          <div className="body-copy">
            <section id="overview" tabIndex={-1} className="project-chapter">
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
            </section>

            <section id="challenge" tabIndex={-1} className="project-chapter">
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
            </section>

            <section id="solution" tabIndex={-1} className="project-chapter">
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

              <div className="case-features">
                {study.features.map((feat) => (
                  <div
                    key={feat.title} data-reveal className="panel"
                  >
                    <h3 className="font-display text-base font-semibold page-ink">{feat.title}</h3>
                    <p className="mt-1.5 text-base leading-relaxed ink">
                      {feat.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section id="delivery" tabIndex={-1} className="project-chapter">
              <p className="eyebrow">
                04 · Delivery &amp; Outcome
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold page-ink">
                {study.deliveryHeading}
              </h2>

              <div className="delivery-line">
                {study.deliveryPhases.map((phase) => (
                  <div
                    key={phase.title} data-reveal
                  >
                    <span className="font-mono text-xs font-semibold accent">{phase.duration}</span>
                    <h3 className="mt-1 font-display text-sm font-semibold page-ink">
                      {phase.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed ink">{phase.detail}</p>
                  </div>
                ))}
              </div>

              <div className="outcome panel" data-reveal>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest accent">
                  {ui.outcome}
                </p>
                <div className="mt-3 space-y-3 text-base leading-relaxed ink">
                  {study.outcomeParagraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      </article>

      <section className="band tint">
        <div className="wrap max-w-5xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold tracking-tight">{ui.related}</h2>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-semibold accent hover:underline"
            >
              {ui.all}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {otherStudies.map((item) => (
              <Link
                key={item.slug}
                href={`/work/${item.slug}`}
                className="group related-project panel"
              >
                <div className="aspect-[16/9] page-surface overflow-hidden" data-image-reveal>
                  <StudioImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover "
                  />
                </div>
                <div className="p-5 relative">
                  <ArrowUpRight className="absolute right-5 top-5 accent" size={20} aria-hidden/>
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
