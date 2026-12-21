'use client';
import { common } from '@/content/meta';
export default function ErrorPage({reset}: {reset: () => void}) {
  return <section className="wrap section">
    <h1>{common.issue}</h1>
    <button type="button" className="text-link" onClick={reset}>{common.retry}</button>
  </section>;
}
