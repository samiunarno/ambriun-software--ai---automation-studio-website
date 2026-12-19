'use client';

import { StudioImage } from '@/components/StudioImage';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { WORK_STATS } from '@/content/site';
import { CASE_STUDIES } from '@/content/work';
import { work } from '@/content/pages';
import { AnimatedCounter } from './AnimatedCounter';
import { CtaBanner } from './CtaBanner';
import { WorkGrid } from './WorkGrid';
import '@/layouts/interior.css';

export function WorkClient() {
  const featured = CASE_STUDIES.find(c => c.featured) ?? CASE_STUDIES[0];
  return (
    <div className="interior">
      <section className="mast">
        <div className="wrap">
          <p className="eyebrow">{work.eyebrow}</p>
          <h1>{work.title}</h1>
          <p className="lead">{work.intro}</p>
          <dl className="numbers mt-14">
            {WORK_STATS.map(stat => (
              <div key={stat.label}>
                <dt><AnimatedCounter value={stat.value} suffix={stat.suffix} /></dt>
                <dd>{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="band tint">
        <div className="wrap">
          <p className="eyebrow mb-8">{work.featured}</p>
          <Link href={'/work/' + featured.slug} className="feature" data-cursor="View">
            <div className="feature-frame" data-image-reveal>
              <StudioImage src={featured.image} alt={featured.imageAlt} />
            </div>
            <div>
              <div className="meta"><span>{featured.category}</span>·<span>{featured.timeline}</span>·<span>{featured.industry}</span></div>
              <h2>{featured.title}</h2>
              <p className="ink leading-relaxed">{featured.summaryParagraphs[0]}</p>
              <div className="my-6 pl-5 border-l border-blue-400">
                <p className="accent font-mono text-xs uppercase tracking-widest">{work.outcome}</p>
                <p className="mt-2 leading-relaxed">{featured.outcomeParagraphs[0]}</p>
              </div>
              <span className="inline-flex gap-2 items-center accent font-medium">{work.readFull}<ArrowUpRight size={17} /></span>
            </div>
          </Link>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2 className="title" data-reveal>{work.all}</h2>
          <p className="ink mt-3 mb-8">{work.filters}</p>
          <WorkGrid />
        </div>
      </section>
      <CtaBanner {...work.contact} />
    </div>
  );
}
