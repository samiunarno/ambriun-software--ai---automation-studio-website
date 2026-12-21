export const navigation = {
  home: 'Ambriun home',
  menu: 'Menu',
  close: 'Close menu',
  main: 'Main navigation',
  links: [
    { label: 'Product', href: '/#product' },
    { label: 'How it works', href: '/#how-it-works' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Work', href: '/work' },
    { label: 'Contact', href: '/contact' },
  ],
  language: 'Language',
  languages: {en: 'English', 'zh-CN': '简体中文'},
  shortLanguage: 'EN',
  comingSoon: 'Coming soon',
  pause: 'Pause motion',
  resume: 'Resume motion',
  reduced: 'Motion off in device settings',
  dark: 'Use dark theme',
  light: 'Use light theme',
  linkedin: 'LinkedIn',
  copyright: '© Ambriun',
  columns: [
    {title: 'Product', links: [
      ['How it works', '/#how-it-works'], ['Pricing', '/pricing'], ['Security', '/security'], ['Use cases', '/use-cases'],
    ]},
    {title: 'Company', links: [
      ['About', '/about'], ['Work', '/work'], ['Contact', '/contact'], ['Services', '/services'],
    ]},
    {title: 'Legal', links: [
      ['Privacy', '/privacy'], ['Terms', '/terms'],
    ]},
  ],
} as const;

export const home = {
  product: 'Ambriun Inquiry Assistant',
  subhead: 'Ambriun builds AI assistants that answer buyer inquiries 24/7 and turn them into qualified leads.',
  see: 'See it answer a buyer',
  pilot: 'Pilot from $500 · Live in about 7 days · You keep your leads',
  confirm: '[PLACEHOLDER: confirm]',
  diagram: {
    title: 'Ambriun answers messages across time zones and collects the buyer’s details in your lead sheet.',
    cities: [
      ['Hamburg', '12:05 AM'], ['Shenzhen', '7:14 AM'], ['Lagos', '11:40 PM'], ['Dubai', '2:14 AM'],
    ],
    leads: 'Your leads',
    sample: 'Sample data',
    name: 'Noor',
    product: '1,000 bottles',
    country: 'UAE',
  },
  problem: {
    title: 'Buyers write when your team is asleep.',
    text: 'Inquiries arrive at night and in other time zones. A slow reply sends the buyer to the next supplier.',
    list: ['After-hours messages', 'Too many messages', 'Leads lost in chat history'],
  },
  demo: 'Try it as a buyer.',
  how: 'How it works',
  steps: [
    'We learn your products.',
    'It answers and qualifies from your information only.',
    'It captures the lead into your sheet or CRM and alerts you.',
    'Your team takes over for quotes, negotiation and complaints.',
  ],
  results: 'Results.',
  empty: 'First pilot results will be published here',
  pricing: {
    title: 'Pricing',
    confirm: '[PLACEHOLDER: confirm after sales calls]',
    plans: [
      ['Pilot', '$500 to $1,500', 'One-time, 14 days'],
      ['Monthly plans', 'From $200/month', 'Ongoing support'],
      ['Projects', 'Quoted per scope', 'Custom requirements'],
    ],
    see: 'See all plans and the calculator',
  },
  faqTitle: 'Frequently asked questions',
  faq: [
    ['Does it replace my sales team?', 'No. It answers first and captures the lead. People handle quotes, negotiation and complaints.'],
    ['What if it answers wrong?', 'It answers only from your product information and hands over when unsure. We test with a standard question list before go-live and review conversations during the pilot.'],
    ['Which channels and languages?', "Website chat first, then WhatsApp Business. WhatsApp approval can take time. It replies in the buyer's language, English by default. Quality per language is tested in the pilot."],
    ['Who owns the leads?', 'You do.'],
    ['What do you need from me?', 'Product list, prices, FAQs, shipping and payment terms, and who answers on hand-over.'],
  ],
  book: 'See it answer your buyers.',
} as const;
