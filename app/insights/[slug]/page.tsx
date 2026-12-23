import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react';
import { notFound, permanentRedirect } from 'next/navigation';
import { published } from '@/content/insights';
import { reading as copy } from '@/content/reading';
import { pageMeta } from '@/lib/meta';
import { BookLink } from '@/components/BookLink';
import { CompanyCover } from '@/components/CompanyCover';
import { CopyArticleLink } from '@/components/CompanyReading';
import s from '@/components/CompanyReading.module.css';

type Props = {params: Promise<{slug: string}>};

export function generateStaticParams() {
  return published.map(({ slug }) => ({ slug }));
}

async function getArticle({params}: Props) {
  const {slug} = await params;
  const post = published.find(item => item.slug === slug || item.aliasSlugs.includes(slug));
  if (!post) notFound();
  if (post.slug !== slug) permanentRedirect('/insights/' + post.slug);
  return post;
}

export async function generateMetadata(props: Props) {
  const post = await getArticle(props);
  const meta = pageMeta('/insights/' + post.slug, post.title, post.excerpt);
  return { ...meta, openGraph: { ...meta.openGraph, type: 'article', authors: [post.author] } };
}

export default async function Article(props: Props) {
  const post = await getArticle(props);
  const related = published.filter(item => item.slug !== post.slug).slice(0, 3);

  return (
    <>
      <article className={`wrap ${s.article}`} id="top">
        <header>
          <div className={s.line}>
            <Link className="text-link" href="/insights"><ArrowLeft size={17} aria-hidden />{copy.label}</Link>
            <CopyArticleLink />
          </div>
          <div className={s.heading}>
            <div>
              <p className={s.meta}>
                <span>{post.category}</span><span>{post.readTime}</span><span>{post.publishedAt}</span>
              </p>
              <h1>{post.title}</h1>
              <p className={s.byline}>{post.author} · {copy.authorRole}</p>
            </div>
            <CompanyCover category={post.category} />
          </div>
        </header>
        <div className={s.body}>
          <nav aria-label={copy.contents} className={s.toc}>
            <p className="eyebrow">{copy.contents}</p>
            {post.sections.map((section, index) => (
              <a key={section.heading} href={'#part-' + index}>{section.heading}</a>
            ))}
            <a href="#takeaway">{copy.takeaway}</a>
          </nav>
          <div className={s.prose}>
            {post.intro.map(line => <p key={line}>{line}</p>)}
            {post.sections.map((section, index) => (
              <section key={section.heading} id={'part-' + index}>
                <h2>{section.heading}</h2>
                <p>{section.body}</p>
                {section.bullets && (
                  <dl>
                    {section.bullets.map(({label, detail}) => (
                      <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>
                    ))}
                  </dl>
                )}
              </section>
            ))}
            <section className={s.takeaway} id="takeaway">
              <h2>{copy.takeaway}</h2>
              <p>{post.takeaway}</p>
            </section>
            <a className="text-link" href="#top">{copy.back}<ArrowUp aria-hidden size={17} /></a>
          </div>
        </div>
      </article>
      {!!related.length && (
        <section className={s.related}>
          <div className="wrap section">
            <div className={s.line}>
              <h2>{copy.more}</h2>
              <Link className="text-link" href="/insights">{copy.browse}<ArrowRight size={17} aria-hidden /></Link>
            </div>
            <div className={s.more}>
              {related.map(item => (
                <Link key={item.slug} href={'/insights/' + item.slug}>
                  <CompanyCover category={item.category} />
                  <p className={s.meta}><span>{item.category}</span><span>{item.readTime}</span></p>
                  <h3>{item.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <section className={`wrap section ${s.line}`}>
        <h2>{copy.close}</h2>
        <BookLink />
      </section>
    </>
  );
}
