export type InsightCategory = 'All' | 'HRM' | 'Web' | 'Business' | 'Software' | 'ERP';

export interface InsightSection {
  heading: string;
  body: string;
  bullets?: { label: string; detail: string }[];
}

export interface InsightArticle {
  slug: string;
  aliasSlugs: string[];
  title: string;
  category: Exclude<InsightCategory, 'All'>;
  publishedAt: string;
  readTime: string;
  author: string;
  authorRole: string;
  featured?: boolean;
  image?: string;
  coverTheme: 'go-php' | 'custom-saas' | 'growth-web' | 'hr-ai' | 'outgrown-manual';
  ctaSubject: string;
  ctaButtonLabel: string;
  ctaHref: string;
  excerpt: string;
  intro: string[];
  sections: InsightSection[];
  takeaway: string;
}

export const INSIGHTS: InsightArticle[] = [
  {
    slug: 'go-vs-php-choosing-the-right-stack-for-your-saas-in-2026',
    aliasSlugs: ['go-vs-php'],
    title: 'Go vs PHP: Choosing the Right Stack for Your SaaS in 2026',
    category: 'ERP',
    publishedAt: 'Oct 22, 2026',
    readTime: '9 min',
    author: 'Backbenchers Lab',
    authorRole: 'Engineering & Product Studio',
    featured: true,
    image: '/images/insight-go-php.jpg',
    coverTheme: 'go-php',
    ctaSubject: 'Thinking about a SaaS?',
    ctaButtonLabel: 'Contact with us',
    ctaHref: '/contact',
    excerpt:
      'Every founder hits this question sooner or later: which backend should power my SaaS? In 2026, two names keep coming up.',
    intro: [
      "Every founder hits this question sooner or later: which backend should power my SaaS? In 2026, two names keep coming up. Go is the fast, modern favorite. PHP is the old workhorse that refuses to retire. Both can build a great product, but they suit different situations. Let's break it down in plain language.",
    ],
    sections: [
      {
        heading: 'Why Your Tech Stack Matters More Than You Think',
        body: 'Your stack affects how fast you launch, how much you pay developers, and how easily your product scales when real users arrive. A wrong choice rarely kills a startup overnight. It just slows you down, drains your budget, and makes every new feature harder than it should be.',
      },
      {
        heading: 'Go: Built for Speed and Scale',
        body: 'Go (or Golang) was created at Google to handle heavy, concurrent workloads. If your SaaS deals with thousands of simultaneous users, real-time data, or AI-powered features, Go shines.',
        bullets: [
          { label: 'Performance', detail: 'Go compiles to a single binary and uses very little memory, which keeps server bills low at scale.' },
          { label: 'Concurrency', detail: 'Goroutines make it simple to handle many tasks at once, like API calls, background jobs, and live updates.' },
          { label: 'Easy deployment', detail: 'One binary, no heavy runtime. Docker images stay tiny.' },
          { label: 'Clean, predictable code', detail: 'The language is deliberately small, so large teams stay consistent.' },
          { label: 'Where Go struggles', detail: 'The ecosystem is younger, ready-made SaaS tools are fewer, and experienced Go developers can cost more.' },
        ],
      },
      {
        heading: 'PHP: Fast to Build, Easy to Hire',
        body: 'Many people still write PHP off as outdated. That is a mistake. Modern PHP (version 8 and beyond) is fast, typed, and mature, and frameworks like Laravel give you login, billing, queues, and admin tools almost out of the box.',
        bullets: [
          { label: 'Speed to market', detail: 'You can launch an MVP in weeks, not months.' },
          { label: 'Huge talent pool', detail: 'Finding developers is easier and usually cheaper.' },
          { label: 'Rich ecosystem', detail: 'Packages exist for almost everything, from payments to multi-tenancy, with low early-stage hosting costs.' },
          { label: 'Where PHP struggles', detail: 'Handling heavy concurrency and real-time workloads takes extra tooling, and raw performance trails Go when traffic gets serious.' },
        ],
      },
      {
        heading: 'Quick Comparison & Recommendation',
        body: 'Choose PHP with Laravel if you are validating an idea, working with a tight budget, or need to launch quickly. Choose Go if you already know your product needs high performance, real-time processing, or heavy AI and data workloads. Many successful teams do both: start with PHP to move fast, then move performance-critical services to Go as they grow.',
      },
    ],
    takeaway: 'Go rewards you at scale, and PHP rewards you at the start. Match the stack to your stage and concurrency goals.',
  },
  {
    slug: 'custom-software-vs-ready-made-software-which-one-fits-your-business',
    aliasSlugs: ['custom-software-vs-ready-made-software'],
    title: 'Custom Software vs Ready-Made Software: Which One Fits Your Business?',
    category: 'Software',
    publishedAt: 'Dec 13, 2026',
    readTime: '7 min',
    author: 'Backbenchers Lab',
    authorRole: 'Engineering & Product Studio',
    image: '/images/insight-custom-software.jpg',
    coverTheme: 'custom-saas',
    ctaSubject: 'Thinking about Custom Software?',
    ctaButtonLabel: 'Contact Us',
    ctaHref: '/contact',
    excerpt:
      'Every growing business hits the same crossroads sooner or later. Your spreadsheets are breaking, your team is juggling five different tools...',
    intro: [
      'Every growing business hits the same crossroads sooner or later. Your spreadsheets are breaking, your team is juggling five different tools, and someone finally says we need real software. That brings up the big choice: build custom software tailored to your company, or rent ready-made off-the-shelf tools.',
    ],
    sections: [
      {
        heading: 'Benefits & Limits of Ready-Made Software',
        body: "Ready-made SaaS tools are like buying a suit off the rack: faster to start, lower upfront subscription cost, and proven by thousands of users. The trade-off is rigidity—if your process doesn't match the software, your team has to bend around workarounds.",
      },
      {
        heading: 'Custom Software vs Ready-Made Software: Key Differences',
        body: 'When evaluating both paths across fit, flexibility, cost and ownership, long-term economics flip decisively as teams grow.',
        bullets: [
          { label: 'Fit', detail: 'Custom software mirrors your exact approval chains, pricing rules and VAT formats.' },
          { label: 'Long-Term Cost', detail: 'Per-user SaaS licenses compound every year, while one-time custom software incurs zero seat fees.' },
          { label: 'Ownership', detail: 'When you build custom software, you own the code completely without vendor price hikes.' },
        ],
      },
      {
        heading: 'When Should You Choose Custom Software?',
        body: 'Choose custom engineering when you have unique operational workflows, pay for multiple disconnected subscriptions, need tight local integrations (like bKash, Nagad, or biometric hardware), or want permanent data & source ownership.',
      },
    ],
    takeaway: 'Rent commodity utilities; own the software that powers your competitive advantage.',
  },
  {
    slug: 'your-website-is-more-than-a-digital-storefront-it-s-a-business-growth-tool',
    aliasSlugs: ['your-website-is-more-than-a-digital-storefront'],
    title: "Your Website Is More Than a Digital Storefront: It's a Business Growth Tool",
    category: 'Web',
    publishedAt: 'Oct 04, 2026',
    readTime: '5 min',
    author: 'Backbenchers Lab',
    authorRole: 'Engineering & Product Studio',
    coverTheme: 'growth-web',
    ctaSubject: 'Thinking about a Website?',
    ctaButtonLabel: 'Contact Us',
    ctaHref: '/contact',
    excerpt:
      'Many business owners still treat their website like a shop window. It looks nice, it lists services, and then it sits there. But in 2026...',
    intro: [
      'Many business owners still treat their website like a shop window. It looks nice, it lists services, and then it sits there. But in 2026, a static brochure leaves qualified buyers on the table every single day.',
    ],
    sections: [
      {
        heading: '5 Pillars of a Growth-Focused Website',
        body: 'Transforming a digital brochure into a 24/7 lead and revenue channel comes down to clear positioning, speed and frictionless capture.',
        bullets: [
          { label: 'Search visibility', detail: 'Structured headings, semantic HTML and technical SEO capture active buyer demand.' },
          { label: 'Built-in lead capture', detail: 'Direct contact forms, WhatsApp routing and booking tools turn anonymous visitors into conversations.' },
          { label: 'Speed and performance', detail: 'Fast Core Web Vitals lift both search rankings and paid campaign conversion.' },
          { label: 'Scalable technology', detail: 'Seamless connections to e-commerce inventory, ERP and CRM prevent manual copy-pasting.' },
        ],
      },
      {
        heading: 'Track What Matters',
        body: 'A growth website is measurable. Watch traffic sources, bounce rate, form submissions and conversion rates monthly—then tune one bottleneck at a time.',
      },
    ],
    takeaway: 'Build for search, design for conversion and improve with real buyer metrics.',
  },
  {
    slug: 'manual-hr-management-is-costing-your-business-more-than-you-think',
    aliasSlugs: ['manual-hr-management-costing-your-business'],
    title: 'Manual HR Management Is Costing Your Business More Than You Think',
    category: 'HRM',
    publishedAt: 'Sep 17, 2026',
    readTime: '8 min',
    author: 'Backbenchers Lab',
    authorRole: 'Engineering & Product Studio',
    coverTheme: 'hr-ai',
    ctaSubject: 'Thinking about a HRM System?',
    ctaButtonLabel: 'Contact Us',
    ctaHref: '/contact',
    excerpt:
      'Many growing companies still run HR on spreadsheets, paper forms, and endless email threads. It feels manageable at first...',
    intro: [
      'Many growing companies still run HR on spreadsheets, paper forms, and endless email threads. It feels manageable at first, but manual HR management quietly drains time, money, and employee morale.',
    ],
    sections: [
      {
        heading: 'The Hidden Costs of Manual HR Processes',
        body: 'Manual HR rarely appears as a separate line item in your P&L, yet every department feels the drag.',
        bullets: [
          { label: 'Wasted working hours', detail: 'Reconciling biometric exports, paper leave forms and overtime by hand eats entire days each month.' },
          { label: 'Costly human errors', detail: 'One formula mistake in an overtime spreadsheet damages trust on payday.' },
          { label: 'Poor employee experience', detail: 'Slow leave approvals and missing payslips push strong staff elsewhere.' },
        ],
      },
      {
        heading: 'How AI & Automated HRM Changes the Game',
        body: 'Connecting biometric attendance devices, GPS field check-ins, leave approvals and one-click payroll removes clerical bottlenecks while keeping your HR team focused on culture and coaching.',
      },
    ],
    takeaway: 'Automating attendance-to-payroll turns days of spreadsheet work into an afternoon review.',
  },
  {
    slug: '7-signs-your-business-has-outgrown-manual-management-systems',
    aliasSlugs: ['7-signs-your-business-has-outgrown-manual-management'],
    title: '7 Signs Your Business Has Outgrown Manual Management Systems',
    category: 'Business',
    publishedAt: 'Sep 03, 2026',
    readTime: '6 min',
    author: 'Backbenchers Lab',
    authorRole: 'Engineering & Product Studio',
    coverTheme: 'outgrown-manual',
    ctaSubject: 'Thinking about a Manual management System?',
    ctaButtonLabel: 'Explore Custom Software',
    ctaHref: '/contact',
    excerpt:
      'Every business starts small. Spreadsheets, paper files, and email chains work fine in the early days.',
    intro: [
      'Every business starts small. Spreadsheets, paper files, and email chains work fine in the early days. But as order volume and branch headcount climb, manual coordination becomes a hidden tax on revenue.',
    ],
    sections: [
      {
        heading: 'Seven Warning Signals',
        body: 'If your team recognizes three or more of these bottlenecks, custom ERP or workflow automation pays for itself rapidly.',
        bullets: [
          { label: '1. Repetitive data entry', detail: 'Staff copy orders from WhatsApp into spreadsheets and courier portals manually.' },
          { label: '2. Errors keep creeping in', detail: 'Duplicate orders, missed vendor invoices and miscalculated stock balances.' },
          { label: '3. Slow reporting', detail: 'Simple monthly stock or payable reports take days to compile.' },
          { label: '4. Slipping response times', detail: 'Customer messages sit unanswered in busy social inboxes.' },
          { label: '5. Inventory out of sync', detail: 'Overselling items on your store that already sold at a branch.' },
          { label: '6. Scaling by headcount alone', detail: 'Every new batch of orders forces another clerical hire.' },
          { label: '7. Burned-out teams', detail: 'Talented staff spend half their day chasing paperwork instead of customers.' },
        ],
      },
      {
        heading: 'Practical AI & ERP Adoption',
        body: 'At Backbenchers Lab, we replace repetitive data work with automated AI chatbots, OCR document agents and unified ERP systems so people focus on high-judgment work.',
      },
    ],
    takeaway: 'Scale operations through integrated software and automation—not endless spreadsheet admin.',
  },
];

export const INSIGHT_FILTER_CATEGORIES: InsightCategory[] = ['All', 'HRM', 'Web', 'Business', 'Software'];

export function findInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHTS.find((item) => item.slug === slug || item.aliasSlugs.includes(slug));
}
