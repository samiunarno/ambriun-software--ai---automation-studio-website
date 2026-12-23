import type { InsightArticle } from '@/content/insights';
import s from './CompanyReading.module.css';

type Category = InsightArticle['category'];

// Geometric printing plates for each editorial topic.
export function CompanyCover({ category }: { category: Category }) {
  return (
    <svg className={s.cover} viewBox="0 0 500 320" aria-hidden preserveAspectRatio="xMidYMid slice">
      <rect width="500" height="320" fill={category === 'Software' || category === 'HRM' ? '#46348e' : '#101c31'} />
      <g transform="translate(250 160)" fill="none" strokeWidth="1.45">
        {Array.from({length: 27}, (_, i) => {
          const stroke = i % 7 === 0 ? '#faf8ff' : '#b3aaff';
          switch (category) {
            case 'ERP':
              return <ellipse key={i} stroke={stroke} rx="107" ry="119" transform={`rotate(-24) translate(${i * 9 - 117} 0) scale(${1 - Math.sin(i * Math.PI / 26) * 0.53} 1)`} />;
            case 'Software':
              return <rect key={i} stroke={stroke} x="-111" y="-111" width="222" height="222" rx="30" transform={`rotate(${i * 3}) scale(${1.5 - i * .045})`} />;
            case 'Web':
              return <ellipse key={i} stroke={stroke} rx="194" ry="62" transform={`rotate(${i * 180 / 27})`} />;
            case 'Business':
              return <rect key={i} stroke={stroke} width="200" height="200" x="-100" y="-100" rx="8" transform={`scale(1 .55) translate(0 ${i * 12 - 156}) rotate(${i * 3})`} />;
            case 'HRM':
              return <ellipse key={i} stroke={stroke} rx="54" ry="104" transform={`rotate(${i * 360 / 27}) translate(0 68)`} />;
          }
        })}
      </g>
    </svg>
  );
}
