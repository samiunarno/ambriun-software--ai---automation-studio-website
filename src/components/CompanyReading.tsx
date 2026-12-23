'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, Check, Copy, Search, SearchX } from 'lucide-react';
import { reading as copy } from '@/content/reading';
import type { InsightArticle } from '@/content/insights';
import { CompanyCover } from './CompanyCover';
import s from './CompanyReading.module.css';

type Summary = Pick<InsightArticle,'title' | 'slug' | 'category' | 'publishedAt' | 'readTime' | 'excerpt'>;

export function CompanyReading({ articles }: { articles: Summary[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>(copy.all);
  const categories = [copy.all, ...new Set(articles.map(article => article.category))];
  const search = query.trim().toLowerCase();
  const matching = articles.filter(article =>
    (category === copy.all || category === article.category) &&
    [article.title, article.category, article.excerpt].join(' ').toLowerCase().includes(search)
  );
  const feature = category === copy.all && !search;
  return (
    <>
      <div className={s.controls}>
        <div role="group" aria-label={copy.categories} className={s.filters}>
          {categories.map(name => (
            <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)}>
              {name}
            </button>
          ))}
        </div>
        <label className={s.search}>
          <Search size={18} aria-hidden />
          <input type="search" placeholder={copy.search} aria-label={copy.search} value={query}
            onChange={event => setQuery(event.currentTarget.value)} />
        </label>
      </div>
      <p className={s.count} role="status">
        {matching.length} {matching.length === 1 ? copy.article : copy.articles}
      </p>
      {matching.length ? (
        <div className={s.grid}>
          {matching.map((post, index) => {
            const featured = feature && index === 0;
            return (
              <Link key={post.slug} href={'/insights/' + post.slug} className={featured ? s.featured : s.card}>
                <CompanyCover category={post.category} />
                <div>
                  <div className={s.meta}>
                    {featured && <strong>{copy.featured}</strong>}
                    <span>{post.category}</span><span>{post.readTime}</span><span>{post.publishedAt}</span>
                  </div>
                  <h2>{post.title}</h2>
                  <p className="muted">{post.excerpt}</p>
                  <span className="text-link">{copy.read}<ArrowRight size={18} aria-hidden /></span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className={s.empty}>
          <SearchX strokeWidth={1.4} size={36} aria-hidden />
          <h2>{copy.empty}</h2>
          <button type="button" className="text-link" onClick={() => {
            setCategory(copy.all);
            setQuery('');
          }}>{copy.reset}<ArrowRight size={18} aria-hidden /></button>
        </div>
      )}
    </>
  );
}

export function CopyArticleLink() {
  const [status, setStatus] = useState<'ready' | 'copied' | 'manual'>('ready');

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(location.origin + location.pathname);
      setStatus('copied');
    } catch {
      setStatus('manual');
    }
  }

  if (status === 'manual') return (
    <input className={s.manual} aria-label={copy.copyManually} autoFocus readOnly
      value={location.origin + location.pathname} onFocus={event => event.currentTarget.select()} />
  );

  const Icon = status === 'copied' ? Check : Copy;
  return (
    <button type="button" className="text-link" onClick={copyLink}>
      <Icon size={16} aria-hidden />
      <span aria-live="polite">{status === 'copied' ? copy.copied : copy.copy}</span>
    </button>
  );
}
