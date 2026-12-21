import { staticMeta } from '@/lib/meta';
import { InnerIntro, InnerLink } from '@/components/Inner';
import s from '@/components/Inner.module.css';
import { security } from '@/content/security';

export const metadata = staticMeta('/security');

export default function SecurityPage() {
  return (
    <article className="wrap section">
      <InnerIntro eyebrow={security.eyebrow} title={security.title}>
        <InnerLink href="/privacy">{security.privacy}</InnerLink>
      </InnerIntro>
      <dl className={s.rows}>
        {security.questions.map(question => (
          <div className={s.pair} key={question}>
            <dt>{question}</dt>
            <dd className="muted">{security.answer}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
