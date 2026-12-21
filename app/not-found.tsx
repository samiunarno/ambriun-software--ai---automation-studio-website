import { pageMeta } from '@/lib/meta';
import { InnerLink } from '@/components/Inner';
import s from '@/components/Inner.module.css';
import { missing } from '@/content/not-found';

export const metadata = pageMeta('/404', missing.title, missing.detail, false);

export default function NotFound() {
  return (
    <div className={`wrap section ${s.shortPage}`}>
      <div className={s.errorLine} aria-hidden="true">{missing.eyebrow}</div>
      <div className={s.summary}>
        <h1>{missing.title}</h1>
        <p>{missing.detail}</p>
        <InnerLink href="/">{missing.home}</InnerLink>
      </div>
    </div>
  );
}
