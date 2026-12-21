import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, FileText } from 'lucide-react';
import s from './Inner.module.css';

type IntroProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  children?: ReactNode;
};

export function InnerIntro({ eyebrow, title, intro, children }: IntroProps) {
  return (
    <header className={s.intro}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
      </div>
      {(intro || children) && (
        <div className={s.summary}>
          {intro && <p>{intro}</p>}
          {children}
        </div>
      )}
    </header>
  );
}

export function InnerLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className={`text-link ${s.link}`}>
      {children}<ArrowRight aria-hidden="true" size={18} />
    </Link>
  );
}

export function InnerLegal({ copy }: {
  copy: { eyebrow: string; title: string; status: string; note: string; related: string; href: string };
}) {
  return (
    <article className={`wrap section ${s.shortPage}`}>
      <InnerIntro eyebrow={copy.eyebrow} title={copy.title} />
      <div className={s.notice}>
        <FileText size={32} strokeWidth={1.5} aria-hidden="true" />
        <div className={s.summary}>
          <h2>{copy.status}</h2>
          <p>{copy.note}</p>
          <InnerLink href={copy.href}>{copy.related}</InnerLink>
        </div>
      </div>
    </article>
  );
}
