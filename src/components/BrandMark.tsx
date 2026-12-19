import { SITE_INFO } from '@/content/site';

export function BrandMark({compact, className = ''}: {
  compact?: boolean; className?: string; variant?: 'light' | 'dark';
}) {
  return <span className={'inline-flex items-center gap-2 select-none shrink-0 ' + className}>
    <svg width="35" height="35" viewBox="0 0 36 36" fill="none" aria-hidden>
      <path d="M1 31 15 4h6L8.8 31Z" fill="#487FFF"/>
      <path d="m22.4 7 12.5 24h-8L18.5 15z" fill="#89B5FF"/>
      <path d="m12 31 5.8-11 3.5 6.8L19 31Z" fill="#36CCE8"/>
    </svg>
    {!compact && <span className="font-display text-[24px] leading-none font-semibold tracking-[-.055em] text-[var(--text)]">{SITE_INFO.brandName}</span>}
  </span>;
}
