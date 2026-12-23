import { notFound } from 'next/navigation';
import { published } from '@/content/insights';
import { reading as copy } from '@/content/reading';
import { pageMeta } from '@/lib/meta';
import { CompanyReading } from '@/components/CompanyReading';
import s from '@/components/CompanyReading.module.css';

export const metadata = pageMeta('/insights', copy.label, copy.intro, published.length > 0);

export default function Insights() {
  if (!published.length) notFound();
  const articles = published.map(({ title, slug, category, publishedAt, readTime, excerpt }) =>
    ({ title, slug, category, publishedAt, readTime, excerpt })
  );

  return (
    <section className="wrap section">
      <header className={s.intro}>
        <div>
          <p className="eyebrow">{copy.label}</p>
          <h1>{copy.title}</h1>
        </div>
        <p className="muted">{copy.intro}</p>
      </header>
      <CompanyReading articles={articles} />
    </section>
  );
}
