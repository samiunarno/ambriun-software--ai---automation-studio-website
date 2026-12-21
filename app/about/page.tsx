import { staticMeta } from '@/lib/meta';
import { Braces, MessagesSquare } from 'lucide-react';
import { InnerIntro, InnerLink } from '@/components/Inner';
import s from '@/components/Inner.module.css';
import { about } from '@/content/about';

export const metadata = staticMeta('/about');

export default function AboutPage() {
  return (
    <article className="wrap section">
      <InnerIntro eyebrow={about.eyebrow} title={about.title} intro={about.mission} />
      <section className={s.split}>
        <h2>{about.process}</h2>
        <div className={s.summary}>
          <p>{about.approach}</p>
          <p>{about.pilot}</p>
          <InnerLink href="/#demo">{about.demo}</InnerLink>
        </div>
      </section>
      <section className={s.split}>
        <div className={s.summary}>
          <h2>{about.team}</h2>
          <p className="muted">{about.delivery}</p>
        </div>
        <div className={s.roles}>
          {about.roles.map(({ name, role }, index) => {
            const Icon = index === 0 ? MessagesSquare : Braces;
            return (
              <div className={s.role} key={name}>
                <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                <h3>{name}</h3>
                <p>{role}</p>
              </div>
            );
          })}
        </div>
      </section>
    </article>
  );
}
