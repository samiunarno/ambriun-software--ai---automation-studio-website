import { notFound, permanentRedirect } from 'next/navigation';
import { published } from '@/content/insights';
import { pageMeta } from '@/lib/meta';

type Props = {params: Promise<{slug: string}>};

async function getArticle({params}: Props) {
  const {slug} = await params;
  const post = published.find(item => item.slug === slug || item.aliasSlugs.includes(slug));
  if (!post) notFound();
  if (post.slug !== slug) permanentRedirect('/insights/' + post.slug);
  return post;
}

export async function generateMetadata(props: Props) {
  const post = await getArticle(props);
  return pageMeta('/insights/' + post.slug, post.title, post.excerpt);
}

export default async function Article(props: Props) {
  const post = await getArticle(props);
  return <article className="wrap section space-y-8">
    <h1>{post.title}</h1>
    <p className="muted">{post.author} · {post.publishedAt}</p>
    {post.intro.map(line => <p key={line}>{line}</p>)}
    {post.sections.map(section => <section key={section.heading} className="space-y-4">
      <h2>{section.heading}</h2><p>{section.body}</p>
      {section.bullets?.map(item => <p key={item.label}><strong>{item.label}</strong> {item.detail}</p>)}
    </section>)}
    <p>{post.takeaway}</p>
  </article>;
}
