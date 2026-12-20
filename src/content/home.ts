import { SITE_INFO } from '@/content/site';

export const NAV = {
  home: SITE_INFO.shortMark + ' home',
  services: 'Services', count: 'Seven services, one team', all: 'All Services', overview: 'Overview',
  quote: 'Get a Free Quote', from: 'from',
  primary: 'Primary navigation', show: 'Open navigation menu', hide: 'Close navigation menu',
  links: [
    { label: 'Work', href: '/work' }, { label: 'About', href: '/about' },
    { label: 'Insights', href: '/insights' }, { label: 'Contact', href: '/contact' },
  ],
} as const;
export const FOOTER = {
  services: [
    { label: 'Website Development', href: '/services/website-development' },
    { label: 'Custom Web Apps', href: '/services/custom-web-applications' },
    { label: 'Mobile Apps', href: '/services/mobile-app-development' },
    { label: 'ERP Software', href: '/services/erp-software' },
    { label: 'HRM Software', href: '/services/hrm-software' },
    { label: 'AI Agents', href: '/services/ai-agents' },
    { label: 'AI Chatbots', href: '/services/ai-chatbots' },
  ],
  social: { facebook: 'Facebook', instagram: 'Instagram', linkedin: 'LinkedIn' },
  top: 'Back to top', company: 'Company', contact: 'Contact', rights: 'All rights reserved.', origin: 'Made in Dhaka, Bangladesh',
  newsletter: 'Get product updates', subscribe: 'Subscribe', placeholder: 'you@company.com',
  emailLabel: 'Work email for product updates', invalid: 'Enter a valid email address.',
  ready: "You're subscribed — one practical dispatch a month.", chat: 'Chat with us on WhatsApp',
} as const;
export const CTA = {
  heading: "Have a project in mind? Let's build it together.",
  subheading: "Tell us what you need. You'll get a clear plan, timeline and quote within 48 hours, free.",
  primaryLabel: 'Book a Free Consultation', whatsapp: 'WhatsApp Us',
} as const;
export const HOME = {
  hero: {
    apps: 'Custom Web Apps', erp: 'ERP Software', ai: 'AI Chatbots',
    label: 'Software · AI · Automation',
    title: ['Engineering', 'Better Ways', 'to Work'],
    intro: 'We build powerful ERP, HRM, POS, and Custom software solutions, along with modern websites and mobile applications that help businesses operate smarter and grow digitally.',
    primary: 'Start Your Project', secondary: 'View Our Work',
    highlights: ['Free consultation', '100% code ownership', 'Bangla + English'],
    scroll: 'Scroll to explore', trusted: 'Trusted by 20+ businesses',
  },
  services: {
    label: 'What we build', title: 'Everything Your Business Needs, Under One Roof',
    intro: 'Seven services, one team. Start with a website, grow into apps, ERP and AI, without switching vendors.',
    erp: 'ERP · Featured', chat: 'AI · Featured', more: 'Learn more',
  },
  ai: {
    label: 'AI Solutions', title: 'AI That Works For Your Business 24/7',
    intro: 'Chatbots talk to your customers. Agents do the work behind the scenes. Together they answer, sell and update your systems while your team focuses on what matters.',
    features: [
      { title: 'Instant replies', detail: 'Answers in seconds, day or night.' },
      { title: 'Order taking', detail: 'Checks stock, confirms and logs orders.' },
      { title: 'Lead capture', detail: 'Qualifies buyers and sends them to your CRM.' },
      { title: 'Bangla + English', detail: 'Understands Bangla, English and Banglish.' },
    ],
    action: 'Build Your AI Assistant', stats: [['80%', 'faster response'], ['24/7', 'support']], sample: 'Sample data',
  },
  industries: {
    label: 'Solutions by industry', title: 'The right stack for how your industry works',
    tabs: 'Industry stack explorer', stack: 'Recommended Ambriun stack',
  },
  erp: {
    label: 'Ambriun ERP', title: 'Run every branch from one source of truth',
    intro: 'Inventory, sales, purchase and accounting connected in real time, tailored to your workflow, not the other way round.',
    features: ['Multi-branch inventory', 'Sales & POS', 'Purchase & suppliers', 'Accounting & VAT reports', 'Barcode & batch tracking', 'Role-based access'],
    action: 'Explore ERP Software', href: '/services/erp-software', demo: '/contact?need=ERP',
  },
  hrm: {
    label: 'Ambriun HRM', title: 'Payroll in an afternoon, not a week',
    intro: 'Attendance, leave, payroll and an employee self-service portal, for offices, factories and field teams alike.',
    features: ['Biometric & GPS attendance', 'One-click payroll', 'Leave & approvals', 'Employee self-service app', 'Overtime & shift rules', 'Payslips & tax reports'],
    action: 'Explore HRM Software', href: '/services/hrm-software', demo: '/contact?need=HRM',
  },
  preview: { label: 'Product preview', title: 'Your business at a glance', intro: 'Switch branches to compare stock, check today’s attendance and see how AI handles a new lead.' },
  demo: 'Request a Demo',
  why: { label: 'Why Ambriun', title: 'What you can expect from our team' },
  process: {
    label: 'How we work', title: 'From first call to live product in six clear steps',
    intro: 'You’ll always know where things stand: clear updates, a shared board, and one project manager who takes responsibility for your timeline.',
  },
  work: { label: 'Case studies', title: 'Work that moved the numbers', action: 'View All Projects' },
  tech: {
    label: 'Tech stack', title: 'Modern tools, chosen for the job, not the trend',
    intro: 'Proven frameworks and cloud infrastructure, so your product is fast today and easy to hire for tomorrow.',
  },
  stories: { label: 'Client stories', title: 'What our clients say after launch', previous: 'Previous story', next: 'Next story' },
  engagement: {
    label: 'Engagement models', title: 'Work with us the way that fits',
    intro: 'Transparent, written quotes. No hidden charges, ever.', popular: 'Most Popular',
  },
  insights: {
    previous: 'Previous article', next: 'Next article',
    label: 'Insights', title: 'Ideas for growing with software & AI', action: 'Read the Blog',
    featured: 'Featured', article: 'Read article', more: 'Read more',
  },
  faq: {
    label: 'FAQ', title: 'Questions we hear every week', prefix: 'Still unsure?',
    action: 'Talk to a real person', suffix: ', we reply within one business hour.',
  },
} as const;
