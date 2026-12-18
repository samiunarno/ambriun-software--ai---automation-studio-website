export const SITE_INFO = {
  brandName: 'Backbenchers Lab',
  shortMark: 'backbenchersLab',
  tagline: 'Engineering Better Ways to Work',
  subtitle:
    'Backbenchers Lab is a Bangladesh-based software company. We build custom websites, mobile apps, ERP and HRM systems, and AI solutions that help businesses grow faster.',
  phoneDisplay: '+88 01352578932',
  phoneCardDisplay: '+880 1352578932',
  phoneHref: 'tel:+8801352578932',
  whatsappHref: 'https://wa.me/8801352578932',
  email: 'info@backbencherslab.com',
  emailHref: 'mailto:info@backbencherslab.com',
  address: 'G.P. GA-27/1, Shahjadpur, Gulshan, Dhaka 1212, Bangladesh',
  shortAddress: 'G.P. GA-27/1, Shahjadpur, Gulshan, Dhaka 1212',
  businessHours: 'Sunday – Thursday · 09:00 AM – 18:00 PM',
  timezone: 'GMT+6 (Dhaka)',
  responseSla: 'Reply within 1 business hour',
  quoteSla: 'Written plan & quote within 48 hours',
  founded: 'April 2025',
  socials: {
    facebook: 'https://www.facebook.com/p/Backbenchers-Lab-61578108609776/',
    instagram: 'https://www.instagram.com/backbenchers.lab?mdxt=b3FhZHlrbmZ0d3B6',
    linkedin: 'https://www.linkedin.com/company/backbenchers-lab/',
  },
} as const;

export interface CompanyStat {
  value: number;
  suffix: string;
  label: string;
}

export const WORK_STATS: CompanyStat[] = [
  { value: 54, suffix: '+', label: 'Projects delivered' },
  { value: 31, suffix: '+', label: 'Happy clients' },
  { value: 8, suffix: '+', label: 'Industries served' },
  { value: 1, suffix: '+', label: 'Years building' },
];

export const HOME_STATS: CompanyStat[] = [
  { value: 54, suffix: '+', label: 'Projects Delivered' },
  { value: 31, suffix: '+', label: 'Happy Clients' },
  { value: 1, suffix: '+', label: 'Years of Experience' },
  { value: 11, suffix: '+', label: 'Team Members' },
];

export const CLIENT_LOGOS = [
  'Fitout',
  'Pretty Jewelry',
  'Nirvana Living',
  'Sunrise School',
  'HealthPoint',
  'Kaporer Bari',
] as const;

export interface IndustryStackSolution {
  id: string;
  name: string;
  headline: string;
  description: string;
  bullets: string[];
  stackItems: { title: string; subtitle: string; slug: string }[];
  ctaLabel: string;
}

export const INDUSTRY_SOLUTIONS: IndustryStackSolution[] = [
  {
    id: 'ecommerce',
    name: 'E-commerce',
    headline: 'Sell more, answer faster',
    description:
      'From storefront to checkout to the 2 a.m. "is this in stock?" message, automate the whole funnel.',
    bullets: [
      'bKash, Nagad & card payments',
      'Courier & delivery integration',
      'Order-taking bot on Messenger',
    ],
    stackItems: [
      { title: 'E-commerce Website', subtitle: 'Storefront, checkout, offers', slug: 'website-development' },
      { title: 'AI Sales Chatbot', subtitle: 'Messenger, WhatsApp, web', slug: 'ai-chatbots' },
      { title: 'Inventory ERP', subtitle: 'Stock synced with every order', slug: 'erp-software' },
    ],
    ctaLabel: 'Get a plan for E-commerce',
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    headline: 'Track raw fabric to finished goods',
    description:
      'Control BOMs, factory shifts, supplier dues, and batch stock across warehouses without notebook guesswork.',
    bullets: [
      'BOM & production batch tracking',
      'Biometric factory shift & overtime payroll',
      'Vendor dues & overdue invoice alerts',
    ],
    stackItems: [
      { title: 'Custom ERP Software', subtitle: 'BOM, procurement & ledger', slug: 'erp-software' },
      { title: 'Factory HRM & Payroll', subtitle: 'Biometric shifts & overtime', slug: 'hrm-software' },
      { title: 'Invoice OCR Agent', subtitle: 'Automated vendor PO entry', slug: 'ai-agents' },
    ],
    ctaLabel: 'Get a plan for Manufacturing',
  },
  {
    id: 'retail',
    name: 'Retail',
    headline: 'Sync every branch outlet in real time',
    description:
      'Connect retail POS terminals, barcode stock transfers, discount campaigns, and loyalty messages across Dhaka and nationwide stores.',
    bullets: [
      'Multi-outlet POS & barcode lookup',
      'Live branch stock transfer orders',
      'WhatsApp stock availability & order updates',
    ],
    stackItems: [
      { title: 'Multi-Branch ERP & POS', subtitle: 'Outlets, warehouses & VAT', slug: 'erp-software' },
      { title: 'Retail Online Store', subtitle: 'WordPress, Shopify or Next.js', slug: 'website-development' },
      { title: 'Retail AI Chatbot', subtitle: 'Size, branch & COD answers', slug: 'ai-chatbots' },
    ],
    ctaLabel: 'Get a plan for Retail',
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    headline: 'Frictionless patient booking and staffing',
    description:
      'Streamline doctor rosters, patient portals, diagnostic reports, and 24/7 Bangla/English appointment scheduling.',
    bullets: [
      'Online slot booking & SMS/WhatsApp reminders',
      'Doctor & nurse shift roster HRM',
      '24/7 patient FAQ & report lookup bot',
    ],
    stackItems: [
      { title: 'Patient Portal & Booking App', subtitle: 'Appointments & digital records', slug: 'custom-web-applications' },
      { title: 'Clinic & Diagnostic App', subtitle: 'Android & iOS Flutter build', slug: 'mobile-app-development' },
      { title: 'Booking AI Assistant', subtitle: 'Instant Bangla/English triage', slug: 'ai-chatbots' },
    ],
    ctaLabel: 'Get a plan for Healthcare',
  },
  {
    id: 'education',
    name: 'Education',
    headline: 'Modern admissions, portals and fee collection',
    description:
      'Connect students, parents, teachers, and accounts with automated attendance alerts, notice boards, and online fee payments.',
    bullets: [
      'Parent & student mobile companion app',
      'Automated fee invoicing & bKash payment',
      'Admission counselor AI web & Messenger bot',
    ],
    stackItems: [
      { title: 'Campus Portal & LMS', subtitle: 'Results, notices & fee ledger', slug: 'custom-web-applications' },
      { title: 'School & College App', subtitle: 'Parent attendance & alerts', slug: 'mobile-app-development' },
      { title: 'Admissions Chatbot', subtitle: '24/7 course & fee inquiries', slug: 'ai-chatbots' },
    ],
    ctaLabel: 'Get a plan for Education',
  },
  {
    id: 'corporate',
    name: 'Corporate',
    headline: 'Eliminate busywork across every team',
    description:
      'Replace fragmented spreadsheets with unified dashboards, automated document processing agents, and one-click monthly payroll.',
    bullets: [
      'Executive KPI dashboards & internal approvals',
      'Invoice, email & CRM AI automation agents',
      'GPS field-force & office HRM attendance',
    ],
    stackItems: [
      { title: 'Internal Web Applications', subtitle: 'Workflows, approvals & KPIs', slug: 'custom-web-applications' },
      { title: 'HRM & Payroll Suite', subtitle: 'GPS check-in & compliance', slug: 'hrm-software' },
      { title: 'Workflow AI Agents', subtitle: 'Email, PDF & CRM sync', slug: 'ai-agents' },
    ],
    ctaLabel: 'Get a plan for Corporate',
  },
];

export const WHY_CARDS = [
  {
    num: '01',
    title: 'Custom-built for you',
    detail: 'No templates forced onto your business. We design around your process and your customers.',
  },
  {
    num: '02',
    title: 'Fast delivery',
    detail: 'Two-week sprints with a working demo every Friday, so progress is never a mystery.',
  },
  {
    num: '03',
    title: 'Transparent pricing',
    detail: 'Itemised written quotes and milestone payments. What we quote is what you pay.',
  },
  {
    num: '04',
    title: 'Modern tech stack',
    detail: 'React, Next.js, Flutter, Go and cloud-native infrastructure built to scale.',
  },
  {
    num: '05',
    title: 'Post-launch support',
    detail: 'Free support after launch, then flexible maintenance plans that keep you running.',
  },
  {
    num: '06',
    title: 'Local team, global standard',
    detail: 'Meet us in Dhaka, talk in Bangla, get code reviewed to international standards.',
  },
] as const;

export const PROCESS_STEPS = [
  { step: '01', title: 'Discover', detail: 'We learn your business, goals and users in a free workshop.' },
  { step: '02', title: 'Plan & Design', detail: 'Scope, timeline and clickable designs you approve.' },
  { step: '03', title: 'Develop', detail: 'Two-week sprints, so you always see what’s moving.' },
  { step: '04', title: 'Test', detail: 'Manual and automated QA on real devices.' },
  { step: '05', title: 'Launch', detail: 'Deployment, data migration and team training.' },
  { step: '06', title: 'Support', detail: 'Monitoring, fixes and new features as you grow.' },
] as const;

export const TECH_ROW_1 = [
  'React',
  'Next.js',
  'Node.js',
  'Go',
  'Laravel',
  'Flutter',
  'TypeScript',
  'Docker',
] as const;

export const TECH_ROW_2 = [
  'React Native',
  'PostgreSQL',
  'MongoDB',
  'AWS',
  'OpenAI',
  'LangChain',
  'Redis',
  'Firebase',
] as const;

export const TESTIMONIALS = [
  {
    id: 'kawsar',
    initials: 'KA',
    name: 'Kawsar Ahamed',
    role: 'Founder, Fitout',
    quote:
      'Working with Backbenchers Lab to develop our website, Fitout, has been a great experience. Their team delivered a modern, professional, and user-friendly website that perfectly aligns with our business needs. I appreciate their communication, creativity, and commitment to quality. Highly recommended for anyone looking for reliable website development and web design services!',
  },
  {
    id: 'sanjay',
    initials: 'SS',
    name: 'Sanjay Saha',
    role: 'Dhaka Fiber Net Ltd.',
    quote:
      'Excellent experience working with Backbenchers Lab! Their team delivered a professional, user-friendly website with great attention to detail. Outstanding service, smooth communication, and great value for the quality delivered. Highly recommended!',
  },
] as const;

export const ENGAGEMENT_MODELS = [
  {
    id: 'fixed',
    name: 'Fixed Project',
    popular: false,
    subtitle: 'For clear, well-defined scopes',
    headlinePrice: 'Fixed quote',
    subPrice: 'Milestone-based payments',
    bullets: [
      'Detailed scope & timeline upfront',
      'Milestone payments',
      'Weekly progress demos',
      'Free post-launch support period',
    ],
    ctaLabel: 'Get a Quote',
  },
  {
    id: 'retainer',
    name: 'Monthly Retainer',
    popular: true,
    subtitle: 'For products that keep growing',
    headlinePrice: 'Monthly plan',
    subPrice: 'Reserved hours, cancel anytime',
    bullets: [
      'Reserved team hours every month',
      'New features, fixes & improvements',
      'Priority support with SLA',
      'Monthly performance report',
    ],
    ctaLabel: 'Start a Retainer',
  },
  {
    id: 'dedicated',
    name: 'Dedicated Team',
    popular: false,
    subtitle: 'Your own extended engineering team',
    headlinePrice: 'Per engineer / month',
    subPrice: 'Scale up or down monthly',
    bullets: [
      'Hand-picked developers, QA & PM',
      'Works in your tools & timezone',
      'Flexible team size',
      'Full code & IP ownership',
    ],
    ctaLabel: 'Build My Team',
  },
] as const;

export const TEAM_MEMBERS = [
  { name: 'Mamun Hasan Shehab', role: 'Founder & CEO', initials: 'MH' },
  { name: 'Partho Kumar Ray Amit', role: 'Co-founder & COO', initials: 'PK' },
  { name: 'Samiun Mahmud Arno', role: 'CMO', initials: 'SM' },
  { name: 'Mehedi Hasan', role: 'Project Manager', initials: 'MH' },
  { name: 'Salman Farsi', role: 'QA Engineer', initials: 'SF' },
  { name: 'Masum Billa Shakil', role: 'IT Executive', initials: 'MB' },
  { name: 'Hridoy Babu', role: 'Jr. Wordpress Developer', initials: 'HB' },
  { name: 'Shamim Hossain', role: 'Graphics Designer', initials: 'SH' },
] as const;

export const COMPANY_MILESTONES = [
  {
    date: 'April 2025',
    title: 'Where it all began',
    detail: 'Founded with one PC and a clear vision: to build reliable digital solutions that help businesses grow.',
  },
  {
    date: 'August 2025',
    title: 'A co-founder joins the mission',
    detail: 'A trusted friend joined as co-founder, bringing new skills and fresh momentum to turn the vision into real results.',
  },
  {
    date: 'February 2026',
    title: 'AI chatbot development',
    detail: 'We launched AI chatbot development, building smart assistants that answer customer questions and support businesses 24/7.',
  },
  {
    date: 'October 2026',
    title: '11+ team, 54+ projects',
    detail: 'Serving clients across Bangladesh and all over the world.',
  },
] as const;

export const COMPANY_VALUES = [
  { num: '01', title: 'Understand first', detail: 'We learn your business before writing a line of code.' },
  { num: '02', title: 'Radical transparency', detail: 'Weekly demos, shared boards and honest timelines.' },
  { num: '03', title: 'Own the outcome', detail: 'We measure success by your results, not by launch day.' },
  { num: '04', title: 'Stay for the long run', detail: 'Support, maintenance and new features as you grow.' },
] as const;

export const HOMEPAGE_FAQS = [
  {
    question: 'How long does it take to build a website or app?',
    answer:
      'A business website usually takes 2–4 weeks. Web and mobile apps take 8–16 weeks, and ERP or HRM rollouts 6–12 weeks depending on modules. You get an exact timeline after the discovery call.',
  },
  {
    question: 'How much does a project cost?',
    answer:
      'CMS websites start from $300 and custom-coded websites start from $800. Mobile apps start from $1,500, AI agents from $1,200, custom web apps from $2,800, AI chatbots from $3,000, HRM from $4,500, and ERP software from $4,800.',
  },
  {
    question: 'Will I own the source code?',
    answer:
      'Yes, 100%. All custom websites, web apps, mobile apps, ERP, HRM, and AI solutions include complete source code and database ownership with zero vendor lock-in.',
  },
  {
    question: 'Do you provide support after launch?',
    answer:
      'Every project includes a free post-launch support window for bug fixes, team onboarding, and monitoring, followed by flexible monthly maintenance plans if you want continuous feature iteration.',
  },
  {
    question: 'What does maintenance include?',
    answer:
      'Server & database backups, security updates, uptime monitoring, performance tuning, and priority developer hours for tweaks or new features.',
  },
  {
    question: 'Can ERP and HRM be customised to our workflow?',
    answer:
      'Yes. We design around your branch hierarchy, SKU attributes (batch, GSM, size, colour), supplier credit terms, biometric attendance devices, and company-specific overtime or leave policies.',
  },
  {
    question: 'Do you work with clients outside Bangladesh?',
    answer:
      'Yes. While our engineering team meets clients face-to-face in Dhaka, we regularly deliver software, web apps, and AI systems for international founders and teams across North America, Europe, and APAC.',
  },
];

export const CONTACT_FAQS = [
  {
    question: 'Is the first consultation really free?',
    answer:
      'Yes. The first call (30–45 minutes) is free with no obligation. We listen, ask questions and suggest the right approach.',
  },
  {
    question: 'How soon will I get a quote?',
    answer:
      'A project lead replies within 1 business hour, and you receive an itemised written scope, timeline, and fixed quote within 48 hours of our discovery call.',
  },
  {
    question: "I don't know exactly what I need. Can I still contact you?",
    answer:
      'Absolutely. Just tell us the operational headache or business goal—whether reducing HR paperwork or launching an online store—and we will map out the right stack honestly.',
  },
  {
    question: 'Can we sign an NDA first?',
    answer:
      'Yes. Simply check "Send me an NDA before we talk" in the form below and we will email a signed mutual NDA prior to reviewing any proprietary workflows.',
  },
];
