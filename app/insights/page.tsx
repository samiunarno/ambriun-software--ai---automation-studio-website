import Link from 'next/link';
import { notFound } from 'next/navigation';
import { published } from '@/content/insights';
import { common } from '@/content/meta';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/insights', common.insights, common.articleDescription, published.length > 0);

export default function Insights() {
  if (!published.length) notFound();
  return <section className="wrap section">
    <h1>{common.insights}</h1>
    {published.map(post => <article className="mt-10" key={post.slug}>
      <h2><Link className="text-link" href={'/insights/' + post.slug}>{post.title}</Link></h2>
      <p>{post.excerpt}</p>
    </article>)}
  </section>;
}
