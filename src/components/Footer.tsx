import Link from 'next/link';
import { navigation as copy } from '@/content/home';
import { site } from '@/config/site';
import { Wordmark } from './Brand';
import { Language, MotionSwitch, ThemeSwitch } from './Header';
import s from './HomeNav.module.css';

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className="wrap">
        <div className={s.columns}>
          <div>
            <Link href="/" aria-label={copy.home}><Wordmark className={s.logo} /></Link>
          </div>
          {copy.columns.map(({title, links}) => (
            <nav aria-label={title} key={title}>
              <h2>{title}</h2>
              {links.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
            </nav>
          ))}
        </div>
        <div className={s.end}>
          <small>{copy.copyright}</small>
          {site.linkedin?.startsWith('https://') && <a href={site.linkedin}>{copy.linkedin}</a>}
          <div>
            <Language above />
            <ThemeSwitch />
            <MotionSwitch />
          </div>
        </div>
      </div>
    </footer>
  );
}
