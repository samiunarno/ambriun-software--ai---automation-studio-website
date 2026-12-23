import { WorkExamples } from '@/components/WorkExamples';
import { staticMeta } from '@/lib/meta';
import Image from 'next/image';
import { FileClock } from 'lucide-react';
import { InnerIntro, InnerLink } from '@/components/Inner';
import s from '@/components/Inner.module.css';
import { work } from '@/content/work';
import { publishedCases } from '@/content/proof';

export const metadata = staticMeta('/work');

export default function WorkPage() {
  return (
    <div className={`wrap section ${s.shortPage}`}>
      <InnerIntro eyebrow={work.eyebrow} title={work.title} intro={work.intro} />
      <WorkExamples />
      <h2 className="mb-8">{work.projects}</h2>
      {!publishedCases.length ? (
        // PLACEHOLDER: Replace only through the verified proof register.
        <div className={s.notice}>
          <FileClock size={36} strokeWidth={1.5} aria-hidden="true" />
          <div className={s.summary}>
            <h3>{work.empty}</h3>
            <p className="muted">{work.detail}</p>
            <InnerLink href="/product#demo">{work.demo}</InnerLink>
          </div>
        </div>
      ) : publishedCases.map(study => (
        <article key={study.id} className={s.split}>
          <div>
            <p className="eyebrow">{work.labels.client}</p>
            <h2>{study.client}</h2>
          </div>
          <div className={s.summary}>
            {(['problem', 'solution', 'timeline', 'tools', 'result'] as const).map(key => (
              <div key={key}>
                <h3>{work.labels[key]}</h3>
                <p>{key === 'tools' ? study.tools.join(', ') : study[key]}</p>
              </div>
            ))}
            {study.quote && (
              <div>
                <h3>{work.labels.quote}</h3>
                <blockquote>{study.quote}</blockquote>
              </div>
            )}
            {study.screenshots && study.screenshots.length > 0 && (
              <div className={s.summary}>
                <h3>{work.labels.screenshots}</h3>
                {study.screenshots.map(image => (
                  <Image key={image.src} src={image.src} alt={image.alt} width={1120} height={700} sizes="(max-width: 760px) 100vw, 560px" />
                ))}
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
