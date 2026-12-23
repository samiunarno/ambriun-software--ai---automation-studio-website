export type ServiceSlug =
  | 'website-development'
  | 'custom-web-applications'
  | 'mobile-app-development'
  | 'erp-software'
  | 'hrm-software'
  | 'ai-agents'
  | 'ai-chatbots';

export interface StackTabItem {
  id: string;
  badge: string;
  label: string;
  sublabel: string;
  heading: string;
  description: string;
  highlights: string[];
  technologies: { name: string; role: string }[];
}

export interface ModuleDetailItem {
  id: string;
  label: string;
  title: string;
  description: string;
  features: string[];
}

export interface ServiceOffering {
  slug: ServiceSlug;
  index: string;
  badge: string;
  title: string;
  shortTitle: string;
  bentoDescription: string;
  bentoTags: string[];
  bentoFeatured?: 'ERP' | 'AI';
  heroHeadline: string;
  heroSubheading: string;
  heroSecondaryCta: string;
  heroSecondaryHref: string;
  startingPrice: string;
  secondaryPrice?: { label: string; price: string; note: string };
  priceNote: string;
  heroPills: string[];
  timeline: string;
  previewType: 'web' | 'saas' | 'mobile' | 'erp' | 'hrm' | 'agent' | 'chatbot';
  stackSectionHeading?: string;
  stackSectionSubheading?: string;
  stackTabs?: StackTabItem[];
  modulesSectionHeading?: string;
  modulesSectionSubheading?: string;
  modules?: ModuleDetailItem[];
  industryFitHeading?: string;
  industryFits?: { title: string; detail: string; tags: string[] }[];
  whatWeBuildHeading?: string;
  whatWeBuildSubheading?: string;
  whatWeBuild?: { title: string; detail: string; tags: string[] }[];
  techGridHeading?: string;
  techGridSubheading?: string;
  techGrid?: { name: string; category: string; detail: string }[];
  pricingHeading: string;
  pricingSubtitle: string;
  baseInclusions: { title: string; detail: string }[];
  processHeading: string;
  process: { step: string; title: string; detail: string }[];
  faqHeading: string;
  faqs: { question: string; answer: string }[];
  finalCtaHeading: string;
}

export const WEBSITE_BUILD_TRACKS = [
  {
    id: 'cms',
    timeline: '2–4 weeks',
    title: 'CMS Website',
    description:
      'Built on a proven platform. Quick to launch, easy for your team to update, no coding needed.',
    startingPrice: '$300',
    platforms: ['WordPress', 'Shopify', 'Webflow'],
    bullets: [
      'Ready-made, proven platform',
      'Edit content without coding',
      'Faster launch, lower cost',
      'Huge plugin & app ecosystem',
      'Training for your team',
    ],
    bestFor: 'business sites, blogs, portfolios and online stores.',
  },
  {
    id: 'custom',
    timeline: '4–8 weeks',
    title: 'Custom Coded Website',
    description:
      'Written from scratch for your brand. Unlimited design freedom, maximum speed and any feature you need.',
    startingPrice: '$800',
    platforms: ['Custom Code'],
    bullets: [
      '100% unique design, no templates',
      'Performance testing and tuning',
      'Any feature or integration',
      'Scales with high traffic',
      'Full code ownership',
    ],
    bestFor: 'unique brands, high-traffic sites and custom features.',
  },
] as const;

export const WEBSITE_COMPARISON_ROWS = [
  { label: 'Starting price', cms: 'From $300', custom: 'From $800' },
  { label: 'Timeline', cms: '2–4 weeks', custom: '4–8 weeks' },
  { label: 'Design', cms: 'Theme-based, customised', custom: '100% unique' },
  { label: 'Content editing', cms: 'Built-in dashboard', custom: 'Admin panel / headless CMS' },
  { label: 'Performance', cms: 'Good', custom: 'Excellent' },
  { label: 'Custom features', cms: 'Via plugins & apps', custom: 'Unlimited' },
  { label: 'Best for', cms: 'Small–mid businesses, stores', custom: 'Unique brands, scale' },
] as const;

export const SERVICES: ServiceOffering[] = [
  {
    slug: 'erp-software',
    index: '01',
    badge: 'Service',
    title: 'ERP Software',
    shortTitle: 'ERP Software',
    bentoDescription:
      'Inventory, sales, purchase and accounting in one system, ready for multi-branch operations.',
    bentoTags: ['Inventory', 'Accounting', 'Multi-branch'],
    bentoFeatured: 'ERP',
    heroHeadline: 'Run your whole business from one system',
    heroSubheading:
      'Inventory, sales, purchase, accounting and multi-branch operations, connected in real time and tailored to how your business works.',
    heroSecondaryCta: 'Explore Modules',
    heroSecondaryHref: '#modules',
    startingPrice: '$4,800',
    priceNote: 'One-time build · You own the code',
    heroPills: ['One-time build', 'You own the code'],
    timeline: '6–12 weeks',
    previewType: 'erp',
    modulesSectionHeading: 'Every department, connected',
    modulesSectionSubheading: 'Pick a module to see what it does.',
    modules: [
      {
        id: 'inventory',
        label: 'Inventory',
        title: 'Inventory',
        description:
          'Real-time stock across every warehouse and branch, with barcode, batch and expiry tracking and low-stock alerts.',
        features: [
          'Multi-warehouse stock',
          'Barcode & batch / expiry',
          'Low-stock alerts',
          'Stock transfer & adjustment',
        ],
      },
      {
        id: 'sales-pos',
        label: 'Sales & POS',
        title: 'Sales & POS',
        description:
          'Fast billing counter, GST/VAT invoices, customer credit limits and automatic warehouse deduction across outlets.',
        features: ['Retail & wholesale POS', 'Customer dues ledger', 'Discounts & promo rules', 'Live branch totals'],
      },
      {
        id: 'purchase',
        label: 'Purchase',
        title: 'Purchase & Suppliers',
        description:
          'Manage purchase orders, partial deliveries, supplier bills and overdue payment reminders in one view.',
        features: ['PO to GRN workflow', 'Vendor balance sheet', 'Overdue invoice alerts', 'Landed cost calculation'],
      },
      {
        id: 'accounting',
        label: 'Accounting',
        title: 'Accounting & VAT',
        description:
          'Automated journal entries tied directly to sales, purchases and expenses with profit & loss reporting.',
        features: ['Chart of accounts', 'VAT & tax summaries', 'Daybook & cash flow', 'Bank reconciliation'],
      },
      {
        id: 'multi-branch',
        label: 'Multi-branch',
        title: 'Multi-branch Operations',
        description:
          'Head-office visibility over every showroom, depot and warehouse with strict branch-level permissions.',
        features: ['Inter-branch requisitions', 'Consolidated P&L', 'Branch pricing rules', 'Role-based isolation'],
      },
      {
        id: 'manufacturing',
        label: 'Manufacturing',
        title: 'Manufacturing & BOM',
        description:
          'Track raw materials, bills of materials, production orders, wastage and per-unit finished product cost.',
        features: ['Multi-level BOM', 'Work order tracking', 'Wastage & yield logs', 'Finished goods costing'],
      },
      {
        id: 'crm',
        label: 'CRM',
        title: 'B2B CRM & Dealers',
        description:
          'Manage dealer tiers, field sales orders, follow-ups and collection targets directly inside your ERP.',
        features: ['Dealer price lists', 'Order approval queue', 'Sales rep targets', 'WhatsApp & SMS alerts'],
      },
      {
        id: 'reports',
        label: 'Reports',
        title: 'Executive Reports',
        description:
          'Download audit-ready stock, ledger, collection and branch performance sheets to Excel or PDF in one click.',
        features: ['1-click Excel & PDF export', 'Scheduled email summaries', 'Dead stock analysis', 'Margin by SKU'],
      },
    ],
    industryFitHeading: 'Built for the way your industry works',
    industryFits: [
      {
        title: 'Retail & wholesale',
        detail: 'Multi-outlet POS, stock sync and customer dues in one place.',
        tags: ['POS', 'Multi-branch', 'Dues'],
      },
      {
        title: 'Manufacturing',
        detail: 'BOM, production orders, raw materials and product costing.',
        tags: ['BOM', 'Production', 'Costing'],
      },
      {
        title: 'Distribution & trading',
        detail: 'Purchase, warehouse, delivery and dealer management.',
        tags: ['Warehouse', 'Delivery', 'Dealers'],
      },
    ],
    techGridHeading: 'What your ERP is built with',
    techGridSubheading: 'Proven, secure technologies, hosted on the cloud or on your own server.',
    techGrid: [
      { name: 'Laravel (PHP)', category: 'Backend', detail: 'Backend & business logic' },
      { name: 'Go', category: 'High-Speed Engine', detail: 'Fast stock & report processing' },
      { name: 'React · TypeScript', category: 'Frontend', detail: 'Web dashboard' },
      { name: 'Flutter', category: 'Mobile', detail: 'Mobile app for sales & field teams' },
      { name: 'PostgreSQL · MySQL', category: 'Database', detail: 'Secure database' },
      { name: 'Redis', category: 'Performance', detail: 'Caching & queues' },
      { name: 'REST APIs', category: 'Integrations', detail: 'POS, e-commerce & HRM integration' },
      { name: 'AWS · On-premise', category: 'Hosting', detail: 'Hosting your way' },
    ],
    pricingHeading: 'ERP software starts from $4,800',
    pricingSubtitle:
      'Final price depends on the modules you need, number of branches and users, and integrations like POS or e-commerce.',
    baseInclusions: [
      { title: 'Custom workflow', detail: 'Configured to how your business operates.' },
      { title: 'Data migration', detail: 'Products, customers and balances imported.' },
      { title: 'Branch setup', detail: 'Branches, warehouses and permissions set up.' },
      { title: 'Role-based access', detail: 'Each user sees only what they should.' },
      { title: 'Daily backups', detail: 'Scheduled backups for your business data.' },
      { title: 'Team training', detail: 'Hands-on training for every department.' },
      { title: 'Code ownership', detail: 'One-time build, the software is yours.' },
      { title: 'Free support', detail: 'Post-launch support period included.' },
    ],
    processHeading: 'From spreadsheets to live ERP',
    process: [
      { step: '01', title: 'Discover', detail: 'We map your departments, workflows and reports.' },
      { step: '02', title: 'Configure', detail: 'Modules set up and customised to your business.' },
      { step: '03', title: 'Migrate', detail: 'Existing data imported and checked.' },
      { step: '04', title: 'Train', detail: 'Every team trained on their part of the system.' },
      { step: '05', title: 'Go live', detail: 'Launch with on-site support and monitoring.' },
    ],
    faqHeading: 'ERP questions, answered',
    faqs: [
      {
        question: 'What does the $4,800 starting price include?',
        answer:
          'Core ERP modules, inventory, sales, purchase and accounting, customised to your workflow, plus setup, data migration and training. Extra modules, branches and integrations are quoted separately.',
      },
      {
        question: 'Can it work across multiple branches and warehouses?',
        answer:
          'Yes. Every branch and warehouse sees live stock levels, transfers, local POS sales and role-gated reports synced to head office in real time.',
      },
      {
        question: 'Is it a subscription or one-time payment?',
        answer:
          'One-time build. You own the source code and database outright with zero per-user licensing fees, plus optional maintenance if you want ongoing feature updates.',
      },
      {
        question: 'Can you move our data from Excel or old software?',
        answer:
          'Yes. We clean, validate and migrate your SKUs, supplier balances, customer dues and opening stock from spreadsheets or legacy databases.',
      },
      {
        question: 'Does it connect to our website, POS or HRM?',
        answer:
          'Yes. We connect your online store (WooCommerce, Shopify or custom Next.js), retail POS counters and Ambriun HRM over clean REST APIs.',
      },
    ],
    finalCtaHeading: 'See your ERP in action',
  },
  {
    slug: 'website-development',
    index: '02',
    badge: 'Service',
    title: 'Website Development',
    shortTitle: 'Website Development',
    bentoDescription:
      'Fast, SEO-ready business websites, landing pages and online stores that turn visitors into customers.',
    bentoTags: ['Business sites', 'Landing pages', 'E-commerce'],
    heroHeadline: 'Websites that bring in business',
    heroSubheading:
      'Business sites, landing pages and online stores, built on WordPress, Shopify, Webflow, or fully custom code. Fast, mobile-first and ready for Google.',
    heroSecondaryCta: 'Compare Options',
    heroSecondaryHref: '#compare',
    startingPrice: '$300',
    secondaryPrice: {
      label: 'Custom coded',
      price: '$800',
      note: 'Starting price · Built from scratch',
    },
    priceNote: 'CMS website from $300 (WordPress, Shopify, Webflow) · Custom coded from $800',
    heroPills: ['Mobile-first', 'SEO-ready', 'Fast loading', 'You own it'],
    timeline: '2–8 weeks',
    previewType: 'web',
    stackSectionHeading: 'What we build with, for each platform',
    stackSectionSubheading: 'Click a platform to see its recommended use cases and technology stack.',
    stackTabs: [
      {
        id: 'wordpress',
        badge: 'W',
        label: 'WordPress',
        sublabel: 'CMS · from $300',
        heading: 'WordPress CMS',
        description:
          "The world's most popular CMS. Ideal for business websites, blogs and WooCommerce stores your team can update from a simple dashboard.",
        highlights: ['Business & corporate sites', 'Blogs and news portals', 'WooCommerce online stores'],
        technologies: [
          { name: 'PHP', role: 'Core platform, themes & plugins' },
          { name: 'MySQL', role: 'Database for pages, posts & products' },
          { name: 'HTML5 & CSS3', role: 'Layout and styling' },
          { name: 'JavaScript', role: 'Interactions and Gutenberg blocks' },
          { name: 'WooCommerce', role: 'E-commerce features' },
        ],
      },
      {
        id: 'shopify',
        badge: 'S',
        label: 'Shopify',
        sublabel: 'CMS · E-commerce · from $300',
        heading: 'Shopify Storefronts',
        description:
          'Managed e-commerce storefront with smooth checkout, discount rules, courier apps and mobile-optimised product galleries.',
        highlights: ['Fashion & lifestyle stores', 'Automated courier sync', 'Multi-currency & promo codes'],
        technologies: [
          { name: 'Liquid', role: 'Custom Shopify themes & sections' },
          { name: 'HTML5 & CSS3', role: 'Responsive storefronts' },
          { name: 'JavaScript', role: 'Cart drawers & variant pickers' },
          { name: 'Shopify API', role: 'Payment & courier integrations' },
        ],
      },
      {
        id: 'webflow',
        badge: 'Wf',
        label: 'Webflow',
        sublabel: 'CMS · Visual · from $300',
        heading: 'Webflow Websites',
        description:
          'Pixel-accurate visual design with fast hosting, clean CMS collections and fluid micro-interactions your marketing team can edit.',
        highlights: ['SaaS & startup marketing sites', 'Editorial portfolios', 'High-converting landing pages'],
        technologies: [
          { name: 'Webflow CMS', role: 'Visual editor & collections' },
          { name: 'Interactions', role: 'Scroll & hover choreography' },
          { name: 'HTML5 & CSS3', role: 'Clean semantic markup' },
          { name: 'GSAP / JS', role: 'Advanced visual polish' },
        ],
      },
      {
        id: 'custom',
        badge: '</>',
        label: 'Custom',
        sublabel: 'Custom coded · from $800',
        heading: 'Custom Coded (Next.js / Go)',
        description:
          'Written from scratch for maximum speed, bespoke UI, custom inventory or theme engines, and 100% source ownership.',
        highlights: ['Unique flagship brands', 'Sub-second SSR performance', 'Built-in ERP / inventory sync'],
        technologies: [
          { name: 'Next.js · React', role: 'Server-rendered frontend' },
          { name: 'TypeScript', role: 'Type-safe application logic' },
          { name: 'Tailwind CSS', role: 'Bespoke design system' },
          { name: 'Go · Node.js', role: 'Fast API & inventory backend' },
        ],
      },
    ],
    pricingHeading: 'No hidden extras, the essentials come standard',
    pricingSubtitle: 'Every website ships mobile-ready, search-ready and backed by real post-launch training.',
    baseInclusions: [
      { title: 'Responsive design', detail: 'Looks great on phones, tablets and desktops.' },
      { title: 'SEO setup', detail: 'Meta tags, sitemap and clean structure.' },
      { title: 'Speed optimised', detail: 'Compressed images and fast loading.' },
      { title: 'SSL & security', detail: 'HTTPS and security best practices.' },
      { title: 'Analytics', detail: 'Self-hosted analytics and search performance monitoring.' },
      { title: 'Contact forms', detail: 'Leads delivered to your inbox or WhatsApp.' },
      { title: 'Team training', detail: 'Learn to update your own content.' },
      { title: 'Free support', detail: 'Post-launch support period included.' },
    ],
    processHeading: 'From brief to live in four steps',
    process: [
      { step: '01', title: 'Discover', detail: 'Free call to understand your goals, audience and must-have pages.' },
      { step: '02', title: 'Design', detail: 'Homepage design for your approval before we build.' },
      { step: '03', title: 'Build', detail: 'Development on your chosen platform with weekly previews.' },
      { step: '04', title: 'Launch', detail: 'Testing, go-live, training and post-launch support.' },
    ],
    faqHeading: 'Website questions, answered',
    faqs: [
      {
        question: 'Should I choose CMS or custom code?',
        answer:
          "CMS is best if you want a fast, affordable launch and to edit content yourself. Choose custom if you need a unique design, top performance or features a platform can't offer. We'll recommend honestly on a free call.",
      },
      {
        question: 'What does the $300 / $800 starting price include?',
        answer:
          'Responsive multi-page design, SEO metadata setup, speed optimization, SSL security, Analytics, contact forms/WhatsApp button, team training and post-launch support.',
      },
      {
        question: 'Can I update the website myself?',
        answer:
          'Yes. Both CMS websites and custom-coded websites with a headless admin panel let your non-technical team change photos, prices and copy in minutes.',
      },
      {
        question: 'Do you provide hosting and domain?',
        answer:
          'Yes. We help register your domain in your own name and deploy to fast, reliable cloud hosting with full ownership handed directly to you.',
      },
      {
        question: 'Will my website rank on Google?',
        answer:
          'Every build includes semantic HTML headings, clean URLs, compressed images, schema metadata, XML sitemap and Google Search Console setup so Google indexes your site cleanly.',
      },
    ],
    finalCtaHeading: 'Ready for a website that works?',
  },
  {
    slug: 'custom-web-applications',
    index: '03',
    badge: 'Service',
    title: 'Custom Web Applications',
    shortTitle: 'Custom Web Applications',
    bentoDescription:
      'Portals, SaaS products and internal dashboards engineered around how your team actually works.',
    bentoTags: ['Portals', 'SaaS', 'Dashboards'],
    heroHeadline: 'Web apps built around your workflow',
    heroSubheading:
      'Customer portals, SaaS products, dashboards and internal tools, engineered from scratch to fit exactly how your business runs.',
    heroSecondaryCta: 'See Our Stack',
    heroSecondaryHref: '#stack',
    startingPrice: '$2,800',
    priceNote: 'Custom-built · You own the code',
    heroPills: ['Custom-built', 'You own the code'],
    timeline: '5–10 weeks',
    previewType: 'saas',
    stackSectionHeading: 'A modern stack, layer by layer',
    stackSectionSubheading: 'Explore the frontend, backend, database and infrastructure tools behind our apps.',
    stackTabs: [
      {
        id: 'frontend',
        badge: 'UI',
        label: 'Frontend',
        sublabel: 'What users see',
        heading: 'Frontend',
        description: 'Fast, responsive interfaces that work beautifully on desktop, tablet and mobile browsers.',
        highlights: ['Type-safe component systems', 'SSR & fast initial paint', 'Accessible workflows'],
        technologies: [
          { name: 'TypeScript', role: 'Type-safe main language' },
          { name: 'React · Next.js', role: 'UI framework & server rendering' },
          { name: 'Vue.js', role: 'Alternative UI framework' },
          { name: 'Tailwind CSS', role: 'Design system & styling' },
          { name: 'React Query · Redux', role: 'Data & state management' },
        ],
      },
      {
        id: 'backend',
        badge: 'API',
        label: 'Backend',
        sublabel: 'Logic & APIs',
        heading: 'Backend & Business Logic',
        description: 'Clean, predictable APIs engineered for multi-tenant accounts, permissions, queues and third-party webhooks.',
        highlights: ['Role-based security', 'High concurrency', 'Clean REST / GraphQL APIs'],
        technologies: [
          { name: 'Go', role: 'High-throughput services & workers' },
          { name: 'Node.js', role: 'Fast JavaScript API servers' },
          { name: 'Laravel (PHP)', role: 'Rapid SaaS & admin scaffolding' },
          { name: 'REST · Webhooks', role: 'Payments, SMS & ERP sync' },
        ],
      },
      {
        id: 'database',
        badge: 'DB',
        label: 'Database',
        sublabel: 'Your data',
        heading: 'Database & Caching',
        description: 'ACID-compliant relational storage paired with Redis caching for instant dashboards and reliable audit logs.',
        highlights: ['Strict transactional integrity', 'Encrypted backups', 'Sub-20ms query paths'],
        technologies: [
          { name: 'PostgreSQL', role: 'Primary relational database' },
          { name: 'MongoDB', role: 'Flexible document storage' },
          { name: 'Redis', role: 'Sessions, queues & hot cache' },
        ],
      },
      {
        id: 'cloud',
        badge: 'OPS',
        label: 'Cloud & DevOps',
        sublabel: 'Hosting & security',
        heading: 'Cloud & DevOps',
        description: 'Containerized deployments with automated CI/CD, zero-downtime releases, SSL and observability.',
        highlights: ['99.9% uptime targets', 'Docker portability', 'Automated daily backups'],
        technologies: [
          { name: 'Docker', role: 'Reproducible app containers' },
          { name: 'AWS', role: 'Scalable cloud compute & S3 storage' },
          { name: 'CI/CD', role: 'Automated testing & deployment' },
        ],
      },
    ],
    whatWeBuildHeading: "Software that off-the-shelf tools can't do",
    whatWeBuildSubheading: 'From external customer portals to high-concurrency multi-tenant SaaS products.',
    whatWeBuild: [
      {
        title: 'Customer portals',
        detail: 'Let clients log in, track orders, download invoices and raise requests.',
        tags: ['Login', 'Self-service', 'Invoices'],
      },
      {
        title: 'SaaS products',
        detail: 'Subscription software with multi-tenant accounts, billing and admin.',
        tags: ['Multi-tenant', 'Billing', 'Admin'],
      },
      {
        title: 'Dashboards & analytics',
        detail: 'Live KPIs and reports pulled from all your data sources.',
        tags: ['KPIs', 'Charts', 'Exports'],
      },
      {
        title: 'Internal tools',
        detail: 'Replace spreadsheets with approvals, workflows and task tracking.',
        tags: ['Workflows', 'Approvals', 'Roles'],
      },
      {
        title: 'Booking systems',
        detail: 'Online scheduling and payments for clinics, services and events.',
        tags: ['Calendar', 'Payments', 'Reminders'],
      },
      {
        title: 'Marketplaces',
        detail: 'Multi-vendor platforms with listings, commissions and payouts.',
        tags: ['Vendors', 'Commission', 'Payouts'],
      },
    ],
    pricingHeading: 'Custom web apps start from $2,800',
    pricingSubtitle:
      'Final price depends on user roles, features, integrations and the number of screens.',
    baseInclusions: [
      { title: 'UI/UX design', detail: 'Clickable prototype approved before development.' },
      { title: 'Login & user roles', detail: 'Secure access for admins, staff and customers.' },
      { title: 'Admin panel', detail: 'Manage users, data and settings easily.' },
      { title: 'Integrations', detail: 'Payments, SMS, email and third-party APIs.' },
      { title: 'Security', detail: 'Encryption, backups and best practices.' },
      { title: 'Responsive', detail: 'Works on desktop, tablet and mobile.' },
      { title: 'Code ownership', detail: 'Full source code and documentation.' },
      { title: 'Free support', detail: 'Post-launch support period included.' },
    ],
    processHeading: 'From idea to production',
    process: [
      { step: '01', title: 'Discover', detail: 'Workshop to map users, workflows and requirements.' },
      { step: '02', title: 'Design', detail: 'Wireframes and a clickable prototype.' },
      { step: '03', title: 'Develop', detail: 'Two-week sprints with live demos.' },
      { step: '04', title: 'Test', detail: 'Automated and manual QA, security checks.' },
      { step: '05', title: 'Launch & scale', detail: 'Deployment, monitoring and new features.' },
    ],
    faqHeading: 'Web app questions, answered',
    faqs: [
      {
        question: 'What does the $2,800 starting price include?',
        answer:
          'A custom web app with UI/UX design, user login and roles, core features, an admin panel, testing and deployment. The final price depends on the features and integrations you need.',
      },
      {
        question: 'How is a web app different from a website?',
        answer:
          'A website showcases your business and captures leads. A web app provides interactive user accounts, custom databases, role permissions, workflows, billing and real-time operational logic.',
      },
      {
        question: 'Can it integrate with our existing software?',
        answer:
          'Yes. We regularly connect custom web apps to payment gateways (SSLCommerz, bKash, Stripe), SMS providers, couriers and existing ERPs.',
      },
      {
        question: 'How long does it take?',
        answer:
          'Most custom web applications ship in 5–10 weeks with weekly Friday progress demos every two-week sprint.',
      },
      {
        question: 'Can it grow into a SaaS product?',
        answer:
          'Yes. We architect multi-tenant isolation, subscription billing and role permissions cleanly so internal tools or MVPs scale to full commercial SaaS.',
      },
    ],
    finalCtaHeading: 'Got a process that needs software?',
  },
  {
    slug: 'mobile-app-development',
    index: '04',
    badge: 'Service',
    title: 'Mobile App Development',
    shortTitle: 'Mobile App Development',
    bentoDescription:
      'Android and iOS apps from one codebase with Flutter or React Native, shipped to both stores.',
    bentoTags: ['Android', 'iOS', 'Flutter / RN'],
    heroHeadline: 'Apps your customers open every day',
    heroSubheading:
      'Android and iOS apps, designed, built and published to Google Play and the App Store. Cross-platform with Flutter or React Native, or fully native.',
    heroSecondaryCta: 'See Technologies',
    heroSecondaryHref: '#stack',
    startingPrice: '$1,500',
    priceNote: 'Android + iOS · Store publishing',
    heroPills: ['Android + iOS', 'Store publishing'],
    timeline: '6–12 weeks',
    previewType: 'mobile',
    stackSectionHeading: 'Cross-platform or native, the right tool for your app',
    stackSectionSubheading: 'Compare our mobile frameworks for speed, offline access and store performance.',
    stackTabs: [
      {
        id: 'flutter',
        badge: 'F',
        label: 'Flutter',
        sublabel: 'Cross-platform',
        heading: 'Flutter · Cross-platform · Android + iOS',
        description:
          "Google's toolkit for building beautiful, fast apps for Android and iOS from a single codebase, our most popular choice.",
        highlights: [
          'One codebase, both stores',
          'Smooth, custom UI & animations',
          'Faster delivery, lower cost',
        ],
        technologies: [
          { name: 'Dart', role: 'Main programming language' },
          { name: 'Flutter SDK', role: 'Widgets, UI and animations' },
          { name: 'Firebase', role: 'Auth, push notifications, analytics' },
          { name: 'REST / GraphQL', role: 'Connect to your backend' },
          { name: 'SQLite · Hive', role: 'Offline storage on device' },
        ],
      },
      {
        id: 'react-native',
        badge: 'RN',
        label: 'React Native',
        sublabel: 'Cross-platform',
        heading: 'React Native · Shared JS/TS Stack',
        description:
          'Share business logic and TypeScript types with your Next.js web platform while rendering native iOS and Android components.',
        highlights: ['TypeScript codebase', 'Native modules', 'Hot OTA updates'],
        technologies: [
          { name: 'React Native', role: 'Native UI bridge & components' },
          { name: 'TypeScript', role: 'Shared types with web backend' },
          { name: 'Expo', role: 'Fast builds & notifications' },
        ],
      },
      {
        id: 'android',
        badge: 'A',
        label: 'Android',
        sublabel: 'Native',
        heading: 'Native Android (Kotlin)',
        description:
          'Direct hardware access, background GPS services and custom Android device integrations for logistics and POS terminals.',
        highlights: ['Background location & BLE', 'POS printer hardware', 'Offline sync'],
        technologies: [
          { name: 'Kotlin', role: 'Modern Android language' },
          { name: 'Jetpack Compose', role: 'Declarative native UI' },
          { name: 'Room SQLite', role: 'Persistent local database' },
        ],
      },
      {
        id: 'ios',
        badge: 'i',
        label: 'iOS',
        sublabel: 'Native',
        heading: 'Native iOS (Swift)',
        description:
          'Apple-native responsiveness, Face ID security and App Store human-interface craft for premium consumer apps.',
        highlights: ['SwiftUI ergonomics', 'Apple Pay & Face ID', 'App Store compliance'],
        technologies: [
          { name: 'Swift', role: 'Apple native performance' },
          { name: 'SwiftUI', role: 'Smooth system animations' },
          { name: 'CoreData', role: 'Encrypted local storage' },
        ],
      },
    ],
    whatWeBuildHeading: 'Apps for every kind of business',
    whatWeBuildSubheading: 'Consumer shopping, live delivery tracking, staff attendance and ERP companion apps.',
    whatWeBuild: [
      {
        title: 'E-commerce apps',
        detail: 'Product catalogue, cart, bKash/Nagad payments and order tracking.',
        tags: ['Catalog', 'bKash / Nagad', 'Tracking'],
      },
      {
        title: 'Delivery & ride apps',
        detail: 'Customer, rider and admin apps with live GPS tracking.',
        tags: ['Live GPS', 'Rider App', 'Dispatch'],
      },
      {
        title: 'Booking apps',
        detail: 'Appointments for clinics, salons, services and events.',
        tags: ['Slots', 'Reminders', 'Prepay'],
      },
      {
        title: 'Employee & HR apps',
        detail: 'Attendance, leave and payslips for your team on mobile.',
        tags: ['GPS Check-in', 'Leave', 'Payslips'],
      },
      {
        title: 'Education apps',
        detail: 'Courses, results, notices and parent communication.',
        tags: ['Courses', 'Notices', 'Attendance'],
      },
      {
        title: 'Business & field apps',
        detail: 'Sales, inventory and field-force apps connected to your ERP.',
        tags: ['Field Sales', 'Offline Sync', 'ERP'],
      },
    ],
    pricingHeading: 'Mobile apps start from $1,500',
    pricingSubtitle:
      'Final price depends on screens, features, integrations and whether you need an admin panel.',
    baseInclusions: [
      { title: 'UI/UX design', detail: 'Clickable designs approved before development.' },
      { title: 'Android & iOS', detail: 'Built and tested on real devices.' },
      { title: 'Backend & APIs', detail: 'Secure server, database and integrations.' },
      { title: 'Push notifications', detail: 'Offers, order updates and reminders.' },
      { title: 'Payments', detail: 'bKash, Nagad, cards and Cash on Delivery.' },
      { title: 'Store publishing', detail: 'Google Play & App Store submission.' },
      { title: 'Analytics', detail: 'See how users use your app.' },
      { title: 'Free support', detail: 'Post-launch support period included.' },
    ],
    processHeading: 'From idea to app store',
    process: [
      { step: '01', title: 'Discover', detail: 'Free call to define users, features and goals.' },
      { step: '02', title: 'Design', detail: 'Wireframes and clickable UI designs.' },
      { step: '03', title: 'Develop', detail: 'Two-week sprints with a test build each time.' },
      { step: '04', title: 'Test', detail: 'QA on real Android and iOS devices.' },
      { step: '05', title: 'Launch', detail: 'Store publishing, monitoring and support.' },
    ],
    faqHeading: 'App questions, answered',
    faqs: [
      {
        question: 'What does the $1,500 starting price include?',
        answer:
          'A professionally designed app with core screens, user login, backend connection and publishing to the stores. The final price depends on the number of screens, features and integrations.',
      },
      {
        question: 'Flutter, React Native or native, which should I choose?',
        answer:
          'Flutter is our most popular choice for shipping smooth Android and iOS apps from one codebase at lower cost. Choose React Native to share code with an existing React/Next.js team, or native for specialised hardware requirements.',
      },
      {
        question: 'How long does it take to build an app?',
        answer:
          'Focused business and e-commerce apps launch in 6–10 weeks; multi-app delivery ecosystems take 10–16 weeks.',
      },
      {
        question: 'Do you publish the app to Google Play and the App Store?',
        answer:
          'Yes. We prepare store screenshots, handle review compliance, and publish directly under your Google Play and Apple Developer accounts.',
      },
      {
        question: 'Do you provide an admin panel and backend?',
        answer:
          'Yes. We build both the REST/GraphQL backend and a responsive web admin panel so your team manages users, orders and notifications easily.',
      },
    ],
    finalCtaHeading: "Have an app idea? Let's build it.",
  },
  {
    slug: 'ai-agents',
    index: '05',
    badge: 'AI Service',
    title: 'AI Agents',
    shortTitle: 'AI Agents',
    bentoDescription:
      'Autonomous agents that handle repetitive work, data entry, reports, follow-ups, and plug into the tools you already use.',
    bentoTags: ['Task automation', 'Workflow agents', 'Integrations'],
    heroHeadline: 'AI agents that do the busywork',
    heroSubheading:
      'Autonomous agents that read emails and documents, update your systems, create reports and follow up, 24/7, connected to the tools you already use.',
    heroSecondaryCta: 'See Technologies',
    heroSecondaryHref: '#stack',
    startingPrice: '$1,200',
    priceNote: 'Built for your workflow · Works 24/7',
    heroPills: ['Built for your workflow', 'Works 24/7'],
    timeline: '3–6 weeks',
    previewType: 'agent',
    stackSectionHeading: 'What your AI agent is built with',
    stackSectionSubheading: 'We pair frontier models with guardrails, OCR pipelines and direct API actions.',
    stackTabs: [
      {
        id: 'models',
        badge: 'AI',
        label: 'AI Models',
        sublabel: 'The thinking',
        heading: 'AI Models',
        description:
          'Large language models that read, understand and decide, chosen for accuracy, speed and cost for your task.',
        highlights: ['Structured JSON output', 'Vision & PDF OCR', 'Low cost per run'],
        technologies: [
          { name: 'OpenAI GPT', role: 'Reasoning, writing & tool use' },
          { name: 'Anthropic Claude', role: 'Long documents & careful reasoning' },
          { name: 'Google Gemini', role: 'Multimodal: text, images & PDFs' },
          { name: 'Llama · Mistral', role: 'Open-source, self-hosted options' },
          { name: 'Vision & OCR', role: 'Read invoices, receipts & scans' },
        ],
      },
      {
        id: 'frameworks',
        badge: 'FW',
        label: 'Agent Frameworks',
        sublabel: 'The logic',
        heading: 'Agent Frameworks & Guardrails',
        description:
          'Deterministic workflows, retry policies and human-approval gates so agents never execute risky actions unchecked.',
        highlights: ['Deterministic state graphs', 'Human-in-the-loop review', 'Audit logging'],
        technologies: [
          { name: 'LangGraph', role: 'Multi-step stateful workflows' },
          { name: 'LangChain', role: 'Tool calling & document chains' },
          { name: 'Worker Queues', role: 'Background scheduled tasks' },
        ],
      },
      {
        id: 'integrations',
        badge: 'API',
        label: 'Integrations',
        sublabel: 'The hands',
        heading: 'Business Tool Integrations',
        description:
          'Connect agents straight into Gmail, WhatsApp, Slack, Google Sheets, CRM and Ambriun ERP/HRM.',
        highlights: ['Two-way ERP sync', 'Email & PDF ingestion', 'Slack / WhatsApp alerts'],
        technologies: [
          { name: 'ERP & CRM APIs', role: 'Auto-create POs, orders & leads' },
          { name: 'Gmail · Outlook', role: 'Parse incoming customer threads' },
          { name: 'Sheets · Slack', role: 'Morning digests & notifications' },
        ],
      },
      {
        id: 'infra',
        badge: 'DB',
        label: 'Data & Infra',
        sublabel: 'Memory & hosting',
        heading: 'Memory & Cloud Hosting',
        description:
          'Encrypted vector retrieval and strict role-based data boundaries hosted on your cloud or private server.',
        highlights: ['Vector knowledge memory', 'Zero model training on private data', 'Daily monitoring'],
        technologies: [
          { name: 'pgvector · PostgreSQL', role: 'Structured + semantic memory' },
          { name: 'Redis', role: 'Rate limits & job state' },
          { name: 'Docker · AWS', role: 'Isolated cloud deployment' },
        ],
      },
    ],
    whatWeBuildHeading: 'Tasks our agents take off your plate',
    whatWeBuildSubheading: 'Save hours every day across finance, order desk, sales follow-ups and HR.',
    whatWeBuild: [
      {
        title: 'Invoice & document processing',
        detail: 'Read invoices, POs and receipts, extract data and enter it into your ERP.',
        tags: ['OCR', 'ERP', 'Accounts'],
      },
      {
        title: 'Order processing',
        detail: 'Turn emails and messages into orders, check stock and confirm automatically.',
        tags: ['Email', 'Stock', 'Orders'],
      },
      {
        title: 'Automated reporting',
        detail: 'Daily sales, stock and finance reports compiled and sent every morning.',
        tags: ['Daily', 'Sheets', 'Email'],
      },
      {
        title: 'Lead follow-up',
        detail: 'Qualify new leads, update the CRM and send personalised follow-ups.',
        tags: ['CRM', 'Email', 'WhatsApp'],
      },
      {
        title: 'HR assistant',
        detail: 'Screen CVs, schedule interviews and answer employee policy questions.',
        tags: ['CVs', 'Calendar', 'HRM'],
      },
      {
        title: 'Data entry & sync',
        detail: 'Move data between systems so nobody copies and pastes again.',
        tags: ['Sync', 'APIs', 'Sheets'],
      },
    ],
    pricingHeading: 'AI agents start from $1,200',
    pricingSubtitle:
      'Final price depends on the number of tasks, the tools it connects to and the volume it handles.',
    baseInclusions: [
      { title: 'Task analysis', detail: 'We map the task and measure time saved.' },
      { title: 'Custom agent', detail: 'Built and tuned for your exact workflow.' },
      { title: 'Integrations', detail: 'Connected to your email, ERP, CRM or sheets.' },
      { title: 'Human approval', detail: 'Approval steps for important actions.' },
      { title: 'Monitoring dashboard', detail: 'See every task the agent completes.' },
      { title: 'Data security', detail: 'Access controls and encrypted data.' },
      { title: 'Bangla + English', detail: 'Understands documents in both languages.' },
      { title: 'Free support', detail: 'Tuning and support after launch.' },
    ],
    processHeading: 'From repetitive task to running agent',
    process: [
      { step: '01', title: 'Pick a task', detail: 'We find the repetitive work costing you the most time.' },
      { step: '02', title: 'Design', detail: 'Map steps, tools, rules and approval points.' },
      { step: '03', title: 'Build', detail: 'Develop the agent and connect your systems.' },
      { step: '04', title: 'Test', detail: 'Run on real examples until results are reliable.' },
      { step: '05', title: 'Launch & improve', detail: 'Go live, monitor and keep improving accuracy.' },
    ],
    faqHeading: 'AI agent questions, answered',
    faqs: [
      {
        question: 'What does the $1,200 starting price include?',
        answer:
          'One AI agent that automates a defined task end-to-end, connected to your tools, with testing, a dashboard to monitor it and a free support period. More tasks and integrations are quoted separately.',
      },
      {
        question: "What's the difference between an AI agent and a chatbot?",
        answer:
          'A chatbot talks to customers in real time on web, Messenger or WhatsApp. An AI agent works behind the scenes—reading PDFs, updating ERPs, generating reports and triggering follow-ups automatically.',
      },
      {
        question: 'Is my data safe?',
        answer:
          'Provider terms depend on the model and contract. Confirm data access, retention and training policies before connecting business tools.',
      },
      {
        question: 'What if the agent makes a mistake?',
        answer:
          'We add validation checks and human-in-the-loop approval gates before sensitive actions (like issuing invoices or posting bank transactions), plus full audit logs.',
      },
      {
        question: 'Are there ongoing costs?',
        answer:
          'Only your direct LLM API usage and cloud hosting—typically a few dollars per month—paid directly with zero agency markup.',
      },
    ],
    finalCtaHeading: 'What would you automate first?',
  },
  {
    slug: 'hrm-software',
    index: '06',
    badge: 'Service',
    title: 'HRM Software',
    shortTitle: 'HRM Software',
    bentoDescription:
      'Attendance, payroll, leave and a self-service employee portal that removes HR paperwork.',
    bentoTags: ['Attendance', 'Payroll', 'Employee portal'],
    heroHeadline: 'HR without the paperwork',
    heroSubheading:
      "Attendance, payroll, leave and an employee self-service app, in one HRM system built around your company's rules. For offices, factories and field teams.",
    heroSecondaryCta: 'Explore Modules',
    heroSecondaryHref: '#modules',
    startingPrice: '$4,500',
    priceNote: 'One-time build · You own the code',
    heroPills: ['One-time build', 'You own the code'],
    timeline: '6–10 weeks',
    previewType: 'hrm',
    modulesSectionHeading: 'Everything HR needs, in one system',
    modulesSectionSubheading: 'Pick a module to see what it does.',
    modules: [
      {
        id: 'attendance',
        label: 'Attendance',
        title: 'Attendance',
        description:
          'Track attendance automatically from biometric devices, mobile check-in with GPS, or web, with late, early-leave and absence reports.',
        features: [
          'Biometric & face device integration',
          'Mobile check-in with GPS & selfie',
          'Late / early / absent reports',
          'Multi-branch attendance',
        ],
      },
      {
        id: 'payroll',
        label: 'Payroll',
        title: 'One-Click Payroll',
        description:
          'Compute basic salary, allowances, overtime, late deductions, advances and tax slips in minutes with bank advice export.',
        features: ['Automated salary sheet', 'Overtime & bonus rules', 'Tax & PF deductions', 'PDF payslips & bank sheet'],
      },
      {
        id: 'leave',
        label: 'Leave',
        title: 'Leave & Holidays',
        description:
          'Custom annual, casual and sick leave policies with manager approvals, holiday calendars and live team balance tracking.',
        features: ['Multi-step approvals', 'Pro-rata accruals', 'Leave encashment', 'Holiday roster'],
      },
      {
        id: 'shifts',
        label: 'Shifts & Overtime',
        title: 'Shifts & Overtime',
        description:
          'Rotating factory shifts, night-shift allowances, roster planning and automatic overtime calculations.',
        features: ['Rotating shift rosters', 'Grace periods', 'Auto overtime logs', 'Floor supervisor views'],
      },
      {
        id: 'employee-app',
        label: 'Employee App',
        title: 'Self-Service Employee App',
        description:
          'Staff check in with GPS, apply for leave, download monthly payslips and read company notices from their phones.',
        features: ['Android & iOS Flutter app', 'GPS geofenced punch', 'Downloadable payslips', 'Push notices'],
      },
      {
        id: 'recruitment',
        label: 'Recruitment',
        title: 'Hiring & Onboarding',
        description:
          'Track job applicants from CV upload to interview schedule and convert hired candidates into employee profiles.',
        features: ['Candidate pipeline', 'Interview scorecards', 'Digital offer letters', 'Onboarding checklist'],
      },
      {
        id: 'performance',
        label: 'Performance',
        title: 'Performance & Appraisals',
        description:
          'Set quarterly KPIs, collect manager reviews and tie appraisal ratings directly to salary increments.',
        features: ['KPI goal tracking', '360° review cycles', 'Increment history', 'Promotion logs'],
      },
      {
        id: 'reports',
        label: 'Reports',
        title: 'Compliance & HR Reports',
        description:
          'Export attendance registers, salary summaries, tax filings and headcount trends in one click.',
        features: ['Audit-ready registers', 'Department cost center', 'Turnover analytics', 'Excel & PDF exports'],
      },
    ],
    industryFitHeading: 'Built for how your team actually works',
    industryFits: [
      {
        title: 'Corporate offices',
        detail: 'Leave approvals, payroll and employee self-service for office teams.',
        tags: ['Leave', 'Payroll', 'Self-service'],
      },
      {
        title: 'Factories',
        detail: 'Shifts, overtime and biometric attendance for hundreds of workers.',
        tags: ['Shifts', 'Overtime', 'Biometric'],
      },
      {
        title: 'Field & multi-branch teams',
        detail: 'GPS check-in, branch-wise attendance and mobile approvals.',
        tags: ['GPS', 'Multi-branch', 'Mobile'],
      },
    ],
    techGridHeading: 'What your HRM is built with',
    techGridSubheading: 'Proven, secure technologies, hosted on the cloud or on your own server.',
    techGrid: [
      { name: 'Laravel (PHP)', category: 'Backend', detail: 'Backend & business logic' },
      { name: 'Go', category: 'Engine', detail: 'High-speed payroll processing' },
      { name: 'React · TypeScript', category: 'Frontend', detail: 'Web dashboard' },
      { name: 'Flutter', category: 'Mobile', detail: 'Employee mobile app' },
      { name: 'PostgreSQL · MySQL', category: 'Database', detail: 'Secure database' },
      { name: 'Redis', category: 'Performance', detail: 'Caching & queues' },
      { name: 'REST APIs', category: 'Devices', detail: 'Biometric & ERP integration' },
      { name: 'AWS · On-premise', category: 'Hosting', detail: 'Hosting your way' },
    ],
    pricingHeading: 'HRM software starts from $4,500',
    pricingSubtitle:
      'Final price depends on the modules you need, number of branches and integrations like biometric devices.',
    baseInclusions: [
      { title: 'Custom rules', detail: 'Salary, leave and approvals set to your policy.' },
      { title: 'Data migration', detail: 'We import your existing employee data.' },
      { title: 'Device setup', detail: 'Biometric attendance device integration.' },
      { title: 'Role-based access', detail: 'HR, managers and employees see only what they should.' },
      { title: 'Daily backups', detail: 'Scheduled backups for payroll and personnel records.' },
      { title: 'Team training', detail: 'Hands-on training for HR and managers.' },
      { title: 'Code ownership', detail: 'One-time build, the software is yours.' },
      { title: 'Free support', detail: 'Post-launch support period included.' },
    ],
    processHeading: 'From spreadsheets to live HRM',
    process: [
      { step: '01', title: 'Discover', detail: 'We map your HR policies, salary rules and workflows.' },
      { step: '02', title: 'Configure', detail: 'Modules set up and customised to your company.' },
      { step: '03', title: 'Migrate', detail: 'Employee data imported and devices connected.' },
      { step: '04', title: 'Train', detail: 'HR team and managers trained on the system.' },
      { step: '05', title: 'Go live', detail: 'Launch with support through your first payroll.' },
    ],
    faqHeading: 'HRM questions, answered',
    faqs: [
      {
        question: 'What does the $4,500 starting price include?',
        answer:
          'Core HRM modules, employee records, attendance, leave and payroll, customised to your rules, plus setup, data migration and training. Extra modules, branches and integrations are quoted separately.',
      },
      {
        question: 'Can it connect to our biometric attendance devices?',
        answer:
          'Yes. We connect directly with ZKTeco and standard cloud/push biometric and face-recognition terminals across all your offices and factories.',
      },
      {
        question: 'Is it a subscription or one-time payment?',
        answer:
          'One-time build. The core system has no recurring per-employee subscription.',
      },
      {
        question: 'Can it handle our own salary and leave rules?',
        answer:
          'Yes. Grace minutes, weekend duty, holiday overtime multipliers, festival bonuses and multi-step approval chains are tailored directly to your HR handbook.',
      },
      {
        question: 'Where is the data hosted?',
        answer:
          'Hosted on your preferred cloud server (AWS/DigitalOcean) or on-premise inside your company network.',
      },
    ],
    finalCtaHeading: 'See your HRM in action',
  },
  {
    slug: 'ai-chatbots',
    index: '07',
    badge: 'AI Service',
    title: 'AI Chatbots',
    shortTitle: 'AI Chatbots',
    bentoDescription:
      'Support and sales bots for your website, Facebook and WhatsApp that answer, qualify leads and take orders around the clock.',
    bentoTags: ['Website', 'Messenger', 'WhatsApp'],
    bentoFeatured: 'AI',
    heroHeadline: 'Chatbots that answer, sell and never sleep',
    heroSubheading:
      'AI chatbots for your website, Messenger and WhatsApp that answer questions, qualify leads and take orders in Bangla and English, and hand over to your team when needed.',
    heroSecondaryCta: 'See Technologies',
    heroSecondaryHref: '#stack',
    startingPrice: '$3,000',
    priceNote: 'Trained on your business · Bangla + English',
    heroPills: ['Trained on your business', 'Bangla + English'],
    timeline: '4–8 weeks',
    previewType: 'chatbot',
    stackSectionHeading: 'What your chatbot is built with',
    stackSectionSubheading: 'Multilingual AI models grounded in your catalogue, stock and delivery rules.',
    stackTabs: [
      {
        id: 'ai-models',
        badge: 'AI',
        label: 'AI Models',
        sublabel: 'The understanding',
        heading: 'AI Models',
        description:
          'Language models that understand questions in Bangla, English and Banglish and reply naturally, picked for accuracy, speed and cost.',
        highlights: ['Bangla + English + Banglish', 'Voice-note transcription', 'Low-latency replies'],
        technologies: [
          { name: 'OpenAI GPT', role: 'Natural conversation & tool use' },
          { name: 'Anthropic Claude', role: 'Careful, on-brand answers' },
          { name: 'Google Gemini', role: 'Images, voice notes & PDFs' },
          { name: 'Llama · Mistral', role: 'Open-source, self-hosted options' },
          { name: 'Speech-to-text', role: 'Understand voice messages' },
        ],
      },
      {
        id: 'knowledge',
        badge: 'KB',
        label: 'Knowledge',
        sublabel: 'What it knows',
        heading: 'Custom Knowledge Base',
        description:
          'Grounded strictly in your product catalogue, prices, size charts, return policies and FAQ documents.',
        highlights: ['Zero hallucinated prices', 'Instant catalog sync', 'PDF & URL ingestion'],
        technologies: [
          { name: 'RAG Pipeline', role: 'Fetches exact product & policy facts' },
          { name: 'pgvector', role: 'Semantic search over your SKUs' },
          { name: 'Catalog Sync', role: 'Live size & stock lookups' },
        ],
      },
      {
        id: 'channels',
        badge: 'CH',
        label: 'Channels',
        sublabel: 'Where it talks',
        heading: 'Omnichannel Messaging',
        description:
          'Deploy the same assistant across your website widget, Facebook Messenger, Instagram DM and official WhatsApp Business API.',
        highlights: ['Unified shared inbox', 'Instant human handover', 'Verified WhatsApp Cloud API'],
        technologies: [
          { name: 'WhatsApp API', role: 'Official Cloud API integration' },
          { name: 'Messenger', role: 'Facebook Page & comment replies' },
          { name: 'Web Widget', role: 'Lightweight embed for your site' },
        ],
      },
      {
        id: 'integrations',
        badge: 'API',
        label: 'Integrations',
        sublabel: 'What it can do',
        heading: 'Action & Commerce Integrations',
        description:
          'Connect conversations directly to WooCommerce, custom ERPs, courier trackers and your sales CRM.',
        highlights: ['Real order placement', 'Live stock check', 'Lead logging to CRM'],
        technologies: [
          { name: 'WooCommerce / Shopify', role: 'Live stock & order creation' },
          { name: 'ERP · CRM', role: 'Auto-capture buyer details' },
          { name: 'Courier APIs', role: 'Instant parcel status checks' },
        ],
      },
    ],
    whatWeBuildHeading: 'Chatbots for every conversation',
    whatWeBuildSubheading: 'Support, retail sales, bookings, internal staff policy help and voice messages.',
    whatWeBuild: [
      {
        title: 'Customer support bot',
        detail: 'Answer FAQs, order status and policy questions instantly, day and night.',
        tags: ['FAQ', 'Tracking', '24/7'],
      },
      {
        title: 'Sales & order bot',
        detail: 'Recommend products, check stock and take orders right inside the chat.',
        tags: ['Messenger', 'WhatsApp', 'Payments'],
      },
      {
        title: 'Lead generation bot',
        detail: 'Qualify visitors, collect contact details and send hot leads to your CRM.',
        tags: ['Website', 'CRM', 'Forms'],
      },
      {
        title: 'Booking bot',
        detail: 'Book appointments, send reminders and handle reschedules automatically.',
        tags: ['Clinics', 'Salons', 'Calendar'],
      },
      {
        title: 'Internal knowledge bot',
        detail: 'Let staff ask about policies, products and procedures and get instant answers.',
        tags: ['HR', 'Docs', 'Slack'],
      },
      {
        title: 'Voice & multilingual bot',
        detail: 'Understand voice notes and reply in Bangla, English or Banglish.',
        tags: ['Voice', 'Bangla', 'English'],
      },
    ],
    pricingHeading: 'AI chatbots start from $3,000',
    pricingSubtitle:
      'Final price depends on the channels, languages, integrations and how much your bot needs to know.',
    baseInclusions: [
      { title: 'Conversation design', detail: 'We map the questions your customers really ask.' },
      { title: 'Custom knowledge base', detail: 'Trained on your products, prices and policies.' },
      { title: 'Website + 1 channel', detail: 'Web widget plus Messenger or WhatsApp.' },
      { title: '1 integration', detail: 'Connected to your store, ERP or CRM.' },
      { title: 'Human handover', detail: 'Shared inbox for your team to take over.' },
      { title: 'Admin & analytics', detail: 'Edit answers and track chats and conversions.' },
      { title: 'Bangla + English', detail: 'Understands Bangla, English and Banglish.' },
      { title: 'Free support', detail: 'Tuning and support after launch.' },
    ],
    processHeading: 'From first chat to live chatbot',
    process: [
      { step: '01', title: 'Discover', detail: 'Learn your customers, channels and most common questions.' },
      { step: '02', title: 'Design', detail: 'Plan conversation flows, tone of voice and handover rules.' },
      { step: '03', title: 'Train & build', detail: 'Build the knowledge base, connect channels and systems.' },
      { step: '04', title: 'Test', detail: 'Test with real customer messages until answers are reliable.' },
      { step: '05', title: 'Launch & improve', detail: 'Go live, review chats and keep improving accuracy.' },
    ],
    faqHeading: 'AI chatbot questions, answered',
    faqs: [
      {
        question: 'What does the $3,000 starting price include?',
        answer:
          'A custom-trained chatbot on your website plus one messaging channel, a knowledge base built from your content, one system integration, an admin panel, analytics and a free support period. Extra channels and integrations are quoted separately.',
      },
      {
        question: 'Does it understand Bangla and Banglish?',
        answer:
          'Yes. Whether a buyer types "Apnader kache blue kurta M size ache?", Bangla script, or English, the bot replies naturally and accurately.',
      },
      {
        question: "What happens when the bot can't answer?",
        answer:
          'It immediately pauses automation and routes the thread cleanly to your shared team inbox for a human agent to reply.',
      },
      {
        question: "What's the difference between a chatbot and an AI agent?",
        answer:
          'Chatbots engage buyers on website chat, WhatsApp and Messenger. AI agents automate back-office processes like reading invoices, updating ERPs and emailing reports.',
      },
      {
        question: 'Are there ongoing costs?',
        answer:
          'Direct WhatsApp conversation fees (if using WhatsApp Cloud API) and lightweight LLM token usage, plus optional monthly tuning retainers.',
      },
    ],
    finalCtaHeading: 'Ready to answer every customer, instantly?',
  },
];

export const SERVICES_OVERVIEW_ORDER: ServiceSlug[] = [
  'website-development',
  'custom-web-applications',
  'mobile-app-development',
  'erp-software',
  'hrm-software',
  'ai-agents',
  'ai-chatbots',
];

export const SERVICE_DROPDOWN_ORDER = SERVICES_OVERVIEW_ORDER;

export function findServiceBySlug(slug: string): ServiceOffering | undefined {
  return SERVICES.find(service => service.slug === slug);
}

export const serviceUI = {
  index: 'Our Services',
  title: 'Custom websites, apps, ERP, HRM & AI built to last',
  description: 'Every solution is designed around your business workflow with transparent written quotes, weekly Friday demos and 100% source code ownership.',
  home: 'Home',
  services: 'Services',
  explore: 'Explore details',
  from: 'Starting from',
  enquiry: 'Have a project in mind? Let’s build it together.',
  enquiryText: 'Tell us what you need and we’ll put together a project plan, timeline and quote.',
  demo: 'Try the Inquiry Assistant',
  nav: 'On this page',
  select: 'Select a module',
  modules: 'Modules',
  stack: 'Languages & technologies',
  tech: 'Technology',
  industries: 'Industry fit',
  applications: 'What we build',
  pricing: 'Pricing & inclusions',
  process: 'How we deliver',
  faq: 'Frequently asked questions',
  tracks: 'Two ways to build',
  choice: 'Choose how you want to build your website',
  comparison: 'CMS vs Custom, side by side',
  columns: ['Criteria', 'CMS', 'Custom coded'],
  bestFor: 'Best for',
  compare: 'Compare features',
  estimates: '[PLACEHOLDER: confirm price]',
  sample: 'Sample data',
} as const;

export const previews = {
  erp: {
    title: 'Inventory',
    filters: ['All branches', 'Dhaka', 'Ctg', 'Sylhet'],
    columns: ['Product', 'Branch', 'Qty', 'Status'],
    rows: [['Cotton Panjabi, M', 'Dhaka', '412', 'OK'], ['Rice 25kg bag', 'Ctg', '18', 'Low'], ['LED bulb 12W', 'Sylhet', '960', 'OK']],
    facts: [['Stock value', '৳84.2L'], ['Low stock', '23 SKUs'], ['Branches', '12']],
  },
  hrm: {
    title: 'October payroll',
    facts: [['Present today', '482 / 510'], ['On leave', '17'], ['Net payable', '৳96.8L']],
    chart: 'Attendance · last 14 days',
    figure: '94.6%',
    bars: [83,73,85,71,84,91,70,69,76,94,80,90,84,96],
    leave: 'Leave request · 2 days',
    approve: 'Approve',
    done: 'Approved',
    reset: 'Reset',
  },
  web: {
    title: 'Website preview',
    speed: 'Core Web Vitals & mobile speed',
    score: '99 / 100',
  },
  saas: {
    title: 'Overview',
    facts: [['MRR', '$18.4k'], ['Active users', '2,341'], ['Tickets', '14']],
    periods: ['4 weeks', '8 weeks'],
    series: [18,43,38,56,39,71,60,92],
    titleChart: 'Signups',
    change: ['+12%', '+18%'],
  },
  mobile: {
    title: 'Delivery',
    destination: 'Banani, Dhaka',
    order: 'Order #4821',
    status: ['Order received', 'Preparing', 'On the way', 'Delivered'],
    rider: 'Rider · 8 min away',
    total: '৳1,240',
    next: 'Next update',
    reset: 'Replay',
  },
  agent: {
    title: 'Order agent',
    steps: ['New order email', 'Read PDF and extract 12 line items', 'Check stock and create order in ERP', 'Generate invoice and reply to customer', 'Notify the sales team'],
    next: 'Run next step',
    reset: 'Replay',
  },
  chatbot: {
    title: 'Shop assistant',
    messages: [
      ['Hi! Do you have the black hoodie in size L?', 'Ji ache! Premium fleece black hoodie, size L, ৳1,490. Six pieces in stock. Should I book cash on delivery?'],
      ['Apnader kache blue kurta M size ache?', 'Ji ache! Blue cotton kurta, size M, ৳1,450. Three pieces in stock. Order korte chan?'],
    ],
  },
} as const;
