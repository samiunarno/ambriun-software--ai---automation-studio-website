export const studio = {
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
    action: 'Try the Inquiry Assistant',
  },
  industries: {
    label: 'Solutions by industry', title: 'The right stack for how your industry works',
    tabs: 'Industry stack explorer', stack: 'Recommended Ambriun stack',
  },
  erp: {
    label: 'Ambriun ERP', title: 'Run every branch from one source of truth',
    intro: 'Inventory, sales, purchase and accounting connected in real time, tailored to your workflow, not the other way round.',
    features: ['Multi-branch inventory', 'Sales & POS', 'Purchase & suppliers', 'Accounting & VAT reports', 'Barcode & batch tracking', 'Role-based access'],
    action: 'Explore ERP Software', href: '/services/erp-software',
  },
  hrm: {
    label: 'Ambriun HRM', title: 'Payroll in an afternoon, not a week',
    intro: 'Attendance, leave, payroll and an employee self-service portal, for offices, factories and field teams alike.',
    features: ['Biometric & GPS attendance', 'One-click payroll', 'Leave & approvals', 'Employee self-service app', 'Overtime & shift rules', 'Payslips & tax reports'],
    action: 'Explore HRM Software', href: '/services/hrm-software',
  },
  preview: { label: 'Product preview', title: 'Your business at a glance', intro: 'Switch branches to compare stock, check today’s attendance and see how AI handles a new lead.' },
  why: { label: 'Why Ambriun', title: 'What you can expect from our team' },
  process: {
    label: 'How we work', title: 'From first call to live product in six clear steps',
    intro: 'You’ll always know where things stand: clear updates, a shared board, and one project manager who takes responsibility for your timeline.',
  },
  work: { label: 'Case studies', title: 'Our work', action: 'View case studies' },
  tech: {
    label: 'Tech stack', title: 'Modern tools, chosen for the job',
    intro: 'Proven frameworks and cloud infrastructure, so your product is fast today and easy to hire for tomorrow.',
  },
  engagement: {
    label: 'Engagement models', title: 'Work with us the way that fits',
    intro: 'Transparent, written quotes. No hidden charges, ever.',
  },

  insights: { label: 'Insights', title: 'Ideas for growing with software & AI', action: 'Read the blog' },
  faq: { label: 'FAQ', title: 'Questions we hear every week', action: 'Talk to a real person' },
  cta: { title: "Have a project in mind? Let's build it together.", subtitle: 'Tell us what you need. We’ll map out a plan, timeline and quote with you.' },
  all: 'All services',
  pricing: 'Starting prices in USD · [PLACEHOLDER: confirm price]',
  from: 'From',
  sample: 'Sample data',
  previewLink: 'Explore a sample workflow',
  tools: [
    ['Web and mobile', 'React', 'Next.js', 'Flutter', 'React Native', 'TypeScript'],
    ['Backend and data', 'Node.js', 'Go', 'Laravel', 'PostgreSQL', 'MongoDB', 'Redis'],
    ['AI and infrastructure', 'OpenAI', 'LangChain', 'Docker', 'AWS', 'Firebase'],
  ],
} as const;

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
    detail: 'Talk to the team in Bangla or English and get your code reviewed before launch.',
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

export const ENGAGEMENT_MODELS = [
  {
    id: 'fixed',
    name: 'Fixed Project',
    subtitle: 'For clear, well-defined scopes',
    headlinePrice: 'Fixed quote',
    subPrice: 'Milestone-based payments',
    bullets: [
      'Detailed scope & timeline upfront',
      'Milestone payments',
      'Weekly progress demos',
      'Free post-launch support period',
    ],
  },
  {
    id: 'retainer',
    name: 'Monthly Retainer',
    subtitle: 'For products that keep growing',
    headlinePrice: 'Monthly plan',
    subPrice: 'Reserved hours, cancel anytime',
    bullets: [
      'Reserved team hours every month',
      'New features, fixes & improvements',
      'Priority support with SLA',
      'Monthly performance report',
    ],
  },
  {
    id: 'dedicated',
    name: 'Dedicated Team',
    subtitle: 'Your own extended engineering team',
    headlinePrice: 'Per engineer / month',
    subPrice: 'Scale up or down monthly',
    bullets: [
      'Hand-picked developers, QA & PM',
      'Works in your tools & timezone',
      'Flexible team size',
      'Full code & IP ownership',
    ],
  },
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
      'CMS websites start from $300 and custom-coded websites start from $800. Mobile apps start from $1,500, AI agents from $1,200, custom web apps from $2,800, AI chatbots from $3,000, HRM from $4,500, and ERP software from $4,800. [PLACEHOLDER: confirm price]',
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
      'Yes. Our engineering team works remotely with international founders and teams.',
  },
];
