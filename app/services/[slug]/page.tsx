import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';
import { BookLink } from '@/components/BookLink';
import { InnerLink } from '@/components/Inner';
import s from '@/components/Inner.module.css';
import { SERVICES, serviceCopy as copy } from '@/content/services';
import { pageMeta } from '@/lib/meta';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICES.map(({ slug }) => ({ slug }));
}

async function serviceFor({ params }: Props) {
  const { slug } = await params;
  return SERVICES.find(item => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const { slug, title, description } = await serviceFor(props);
  return pageMeta('/services/' + slug, title, description);
}

export default async function ServiceDetail(props: Props) {
  const service = await serviceFor(props);
  const related = SERVICES.find(item => item.slug === service.related);

  return (
    <article className="wrap section">
      <header className={s.detailHead}>
        <div className={s.summary}>
          <Link href="/services" className="text-link">
            <ArrowLeft size={18} aria-hidden="true" />{copy.back}
          </Link>
          <h1>{service.title}</h1>
          <p>{service.description}</p>
        </div>
        <div className={s.quote}>
          <p className="eyebrow">{copy.pricing}</p>
          <p>{service.price ?? copy.project}</p>
          {service.price && <small className="muted">{copy.placeholder}</small>}
          <BookLink href="/contact#book" />
        </div>
      </header>
      {[
        { title: copy.overview, rows: service.scope },
        { title: copy.process, rows: copy.steps },
      ].map(({ title, rows }) => (
        <section key={title} className={s.split}>
          <h2>{title}</h2>
          <ol className={s.steps}>
            {rows.map(([label, detail], index) => (
              <li key={label}>
                <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{label}</h3>
                  <p className="muted">{detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      ))}
      {related && (
        <aside className={s.related}>
          <p className="eyebrow">{copy.related}</p>
          <InnerLink href={'/services/' + related.slug}>{related.title}</InnerLink>
        </aside>
      )}
    </article>
  );
}
