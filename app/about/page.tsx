import Link from 'next/link';
import { ArrowDown, ArrowRight, Braces, Compass, MessagesSquare, Plus, ScanLine } from 'lucide-react';
import { staticMeta } from '@/lib/meta';
import { about } from '@/content/about';
import { BookLink } from '@/components/BookLink';
import s from '@/components/Company.module.css';

export const metadata = staticMeta('/about');

export default function AboutPage() {
  return (
    <article>
      <header className={`wrap section ${s.aboutHead}`}>
        <div>
          <p className={`eyebrow ${s.label}`}>{about.eyebrow}</p>
          <h1>{about.title}</h1>
          <div className={s.actions}>
            <a className="text-link" href="#team">{about.teamLink}<ArrowDown size={17} aria-hidden /></a>
            <a className="text-link" href="#values">{about.valuesLink}<ArrowDown size={17} aria-hidden /></a>
          </div>
        </div>
        <div className={s.story}>
          <p>{about.introduction}</p>
          <p className="muted">{about.work}</p>
        </div>
      </header>
      <div className={s.statement}>
        <div className={`wrap section ${s.pair}`}>
          {[about.mission, about.vision].map(({ label, title, body }, index) => {
            const Icon = index ? ScanLine : Compass;
            return (
              <section key={label}>
                <p className="eyebrow"><Icon strokeWidth={1.55} aria-hidden />{label}</p>
                <h2>{title}</h2>
                <p>{body}</p>
              </section>
            );
          })}
        </div>
      </div>
      <section id="values" className={`wrap section ${s.split}`}>
        <div>
          <p className={`eyebrow ${s.label}`}>{about.principles}</p>
          <h2>{about.process}</h2>
        </div>
        <ol className={s.rows}>
          {about.values.map(([heading, body], index) => (
            <li key={heading}>
              <small aria-hidden>{String(index + 1).padStart(2, '0')}</small>
              <div><h3>{heading}</h3><p className="muted">{body}</p></div>
            </li>
          ))}
        </ol>
      </section>
      <section id="team" className={s.soft}>
        <div className="wrap section">
          <div className={s.split}>
            <div>
              <p className={`eyebrow ${s.label}`}>{about.teamLabel}</p>
              <h2>{about.team}</h2>
            </div>
            <p className={s.delivery}>{about.delivery}</p>
          </div>
          <div className={s.roles}>
            {about.roles.map(({ name, role, detail, path, action }, index) => {
              const Icon = index ? Braces : MessagesSquare;
              return (
                <details className={s.role} key={name}>
                  <summary>
                    <Icon strokeWidth={1.5} size={28} aria-hidden />
                    <span>{name}</span><Plus className={s.plus} size={20} aria-hidden />
                    <span className="muted">{role}</span>
                  </summary>
                  <div>
                    <p>{detail}</p>
                    <Link className="text-link" href={path}>{action}<ArrowRight size={18} aria-hidden /></Link>
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </section>
      <footer className={`wrap section ${s.end}`}>
        <h2>{about.close}</h2>
        <BookLink />
      </footer>
    </article>
  );
}
