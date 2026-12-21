type BrandProps = { className?: string };

export function Wordmark({ className }: BrandProps) {
  return (
    <svg className={className} aria-hidden="true" viewBox="-6 -2 442 92" fill="none"
      stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="25" cy="55" r="25" />
      <path d="M50 30V80" />
      <path transform="translate(74 0)" d="M0 30V80M0 47.5A17.5 17.5 0 0 1 35 47.5V80M35 47.5A17.5 17.5 0 0 1 70 47.5V80" />
      <path d="M168 5V80" />
      <circle cx="193" cy="55" r="25" />
      <path transform="translate(238 0)" d="M0 30V80M0 55A25 25 0 0 1 25 30" />
      <path d="M281 30V80" />
      <path transform="translate(305 0)" d="M0 30V55A25 25 0 0 0 50 55M50 30V80" />
      <path transform="translate(379 0)" d="M0 30V80M0 55A25 25 0 0 1 50 55V80" />
      <circle cx="281" cy="9" r="6.5" fill="#7B5CFF" stroke="none" />
    </svg>
  );
}

export function Mark({ className }: BrandProps) {
  return (
    <svg aria-hidden="true" className={className} viewBox="-6 24 62 62" fill="none" strokeWidth="9" strokeLinecap="round">
      <circle cx="25" cy="55" r="25" stroke="currentColor" />
      <path d="M50 30V80" stroke="#7B5CFF" />
    </svg>
  );
}
