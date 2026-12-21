const origin = process.env.NEXT_PUBLIC_SITE_URL?.trim();
if (origin) {
  const url = new URL(origin);
  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash || url.pathname !== '/') {
    throw new Error('NEXT_PUBLIC_SITE_URL requires a public HTTPS origin.');
  }
}

export const site = {
  name: 'Ambriun',
  tagline: 'Never miss a buyer.',
  cta: 'Book a 10-minute demo',
  // The reserved development origin is excluded from indexing until configured.
  siteUrl: origin ? new URL(origin).origin : 'https://ambriun.example',
  configured: Boolean(origin),
  email: '[PLACEHOLDER: business email]',
  phone: '[PLACEHOLDER: business phone]',
  whatsapp: '[PLACEHOLDER: WhatsApp URL]',
  address: '[PLACEHOLDER: business address]',
  linkedin: '[PLACEHOLDER: LinkedIn company URL]',
};

export const languages = {
  en: { live: true, path: '' },
  'zh-CN': { live: false, path: '/zh-CN' },
};

export const isPublicLink = (value: string) => /^https:\/\//.test(value);
