import { SITE_INFO } from '@/content/site';

export function BrandMark({ compact, className = '' }: {
  compact?: boolean; className?: string; variant?: 'light' | 'dark';
}) {
  return (
    <span className={'brand inline-flex items-center select-none shrink-0 ' + className}>
      <img src="/images/ambriun.webp" width={48} height={48} className="brand-monogram"
        draggable={false} alt="" aria-hidden="true" />
      {!compact && <span className="font-display">{SITE_INFO.brandName}</span>}
    </span>
  );
}
