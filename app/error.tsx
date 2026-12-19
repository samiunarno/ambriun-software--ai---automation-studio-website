'use client';

import { ui } from '@/content/interface';
import Link from 'next/link';

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <section className="wrap py-32 text-center">
    <h1 role="alert" className="text-4xl mb-10">{ui.error}</h1>
    <div className="flex flex-wrap justify-center gap-4">
      <button className="btn-primary" onClick={reset}>{ui.retry}</button>
      <Link className="btn-secondary" href="/">{ui.home}</Link>
    </div>
  </section>;
}
