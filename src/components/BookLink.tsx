'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { site } from '@/config/site';
import { track } from '@/lib/events';

export function BookLink({ href = '/contact#book', className = '' }: { href?: string; className?: string }) {
  return <Link prefetch={false} href={href} className={`button ${className}`} onClick={() => track('cta_book_click')}>
    {site.cta}<ArrowUpRight size={17} strokeWidth={2} aria-hidden />
  </Link>;
}

export function MessagingLink({label}: {label: string}) {
  if (!site.whatsapp.startsWith('https://')) return null;
  return <a className="text-link" href={site.whatsapp} onClick={() => track('whatsapp_click')}>{label}</a>;
}
