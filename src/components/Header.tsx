'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, Globe, Menu, Moon, Pause, Play, Sun, X } from 'lucide-react';
import { navigation as copy } from '@/content/home';
import { BookLink } from './BookLink';
import { Wordmark } from './Brand';
import s from './HomeNav.module.css';

type Preference = 'theme' | 'motion';

function savePreference(name: Preference, value: string) {
  document.documentElement.dataset[name] = value;
  try { localStorage.setItem(`ambriun-${name}`, value); } catch { /* Storage may be disabled. */ }
}

function usePreference(name: Preference, value: string) {
  const [active, setActive] = useState(false);
  useEffect(() => {
    const html = document.documentElement;
    const sync = () => setActive(html.dataset[name] === value);
    const observer = new MutationObserver(sync);
    observer.observe(html, { attributes: true, attributeFilter: [`data-${name}`] });
    sync();
    return () => observer.disconnect();
  }, [name, value]);
  return active;
}

export function MotionSwitch() {
  const [reduced, setReduced] = useState(false);
  const paused = usePreference('motion', 'paused');
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  const label = reduced ? copy.reduced : paused ? copy.resume : copy.pause;
  const Icon = paused && !reduced ? Play : Pause;
  return (
    <button className={s.iconButton} disabled={reduced} aria-label={label} title={label}
      onClick={() => savePreference('motion', paused ? 'running' : 'paused')}>
      <Icon size={15} fill="currentColor" strokeWidth={1.5} aria-hidden />
    </button>
  );
}

export function ThemeSwitch() {
  const dark = usePreference('theme', 'dark');
  const label = dark ? copy.light : copy.dark;
  const Icon = dark ? Sun : Moon;
  return (
    <button className={s.iconButton} title={label} aria-label={label}
      onClick={() => savePreference('theme', dark ? 'light' : 'dark')}>
      <Icon size={17} aria-hidden />
    </button>
  );
}

export function Language({ above = false }: { above?: boolean }) {
  const el = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (event: Event) => {
      if (el.current?.open && !el.current.contains(event.target as Node)) el.current.open = false;
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('focusin', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('focusin', close);
    };
  }, []);
  return (
    <details className={s.language} ref={el} onKeyDown={event => {
      if (event.key === 'Escape' && el.current?.open) {
        el.current.open = false;
        el.current.querySelector('summary')?.focus();
        event.stopPropagation();
      }
    }}>
      <summary aria-label={`${copy.shortLanguage} · ${copy.language}`}>
        <Globe size={17} aria-hidden />{copy.shortLanguage}<ChevronDown size={14} aria-hidden />
      </summary>
      <div className={above ? s.above : s.below}>
        <p lang="en">{copy.languages.en}<Check size={16} aria-hidden /></p>
        <p><span lang="zh-CN">{copy.languages['zh-CN']}</span><small>{copy.comingSoon}</small></p>
      </div>
    </details>
  );
}

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [bar, setBar] = useState(false);
  const [compact, setCompact] = useState(false);
  const services = useRef<HTMLDetailsElement>(null);
  function dismiss() {
    if (services.current) services.current.open = false;
    setOpen(false);
  }
  const trigger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const isHome = path === '/' || path === '/product';
  const booking = path === '/product' ? '/product#book' : '/contact#book';

  useEffect(() => {
    for (const [name, value] of [['motion', 'paused'], ['theme', 'dark']] as const) {
      try {
        if (localStorage.getItem(`ambriun-${name}`) === value) document.documentElement.dataset[name] = value;
      } catch { /* Session preferences still work. */ }
    }
    const outside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) dismiss();
      else if (services.current && !services.current.contains(event.target as Node)) services.current.open = false;
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, []);

  useEffect(() => {
    dismiss();
    const hero = document.getElementById(path === '/' ? 'studio' : 'product');
    const book = document.getElementById('book');
    const nav = header.current;
    let previous = window.scrollY;
    const show = () => nav?.removeAttribute('data-away');
    show();
    nav?.addEventListener('focusin', show);
    const update = () => {
      const y = Math.max(0, window.scrollY);
      if (Math.abs(y - previous) >= 6 || y <= 64) {
        const locked = nav?.matches(':focus-within') || nav?.querySelector('details[open], [data-open=true]');
        nav?.toggleAttribute('data-away', !locked && y > previous && y > 100);
        previous = y;
      }
      setCompact(window.scrollY > 64);
      setBar(!!(isHome && hero && book && hero.getBoundingClientRect().bottom <= 64 &&
        book.getBoundingClientRect().top > window.innerHeight));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      nav?.removeEventListener('focusin', show);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [path, isHome]);

  return (
    <header ref={header} className={s.header} data-compact={compact} onKeyDown={event => {
      if (event.key === 'Escape' && services.current?.open) {
        services.current.open = false;
        services.current.querySelector('summary')?.focus();
      } else if (event.key === 'Escape' && open) {
        setOpen(false);
        trigger.current?.focus();
      }
    }}>
      <div className={s.backdrop}>
        <div className={`wrap ${s.row}`}>
          <Link href="/" aria-label={copy.home} onClick={dismiss}><Wordmark className={s.logo} /></Link>
          <div className={s.mobile}>
            <Language />
            <button className={s.menu} aria-label={open ? copy.close : copy.menu} aria-expanded={open}
              aria-controls="site-navigation" ref={trigger} onClick={() => setOpen(!open)}>
              {open ? <X aria-hidden /> : <Menu aria-hidden />}
            </button>
          </div>
          <nav aria-label={copy.main} className={s.nav} id="site-navigation" data-open={open}
            onClick={e => { if ((e.target as Element).closest('a')) dismiss(); }}>
            <details ref={services} className={s.services}>
              <summary aria-current={path.startsWith('/services') ? 'location' : undefined}>
                {copy.services}<ChevronDown size={15} aria-hidden />
              </summary>
              <div>
                {copy.columns[0].links.map(([name, href]) =>
                  <Link key={href} href={href}>{name}<ArrowUpRight size={15} aria-hidden /></Link>
                )}
                <Link href="/services">{copy.all}<ArrowUpRight size={15} aria-hidden /></Link>
              </div>
            </details>
            {copy.links.map(({href, label}) => {
              const active = path === href || path.startsWith(href + '/');
              return <Link key={href} href={href} aria-current={active ? 'location' : undefined}>{label}</Link>;
            })}
            <div className={s.mobile}><BookLink href={booking} /></div>
          </nav>
          <div className={s.actions}>
            <Language />
            <BookLink href={booking} />
          </div>
        </div>
      </div>
      {bar && !open && <div className={s.bar}><BookLink href={booking} /></div>}
    </header>
  );
}
