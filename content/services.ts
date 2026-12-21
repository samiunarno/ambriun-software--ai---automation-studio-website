export const serviceCopy = {
  eyebrow: 'Other services',
  title: 'Software services',
  intro: 'For work beyond the Inquiry Assistant, we quote each project separately.',
  back: 'All services',
  overview: 'Project scope',
  pricing: 'Starting price',
  placeholder: '[PLACEHOLDER: confirm price]',
  project: 'Quoted per project',
  process: 'How we work',
  steps: [
    ['Scope', 'We review your current process and agree on the features, cost and timeline.'],
    ['Build', 'We show your team a working version and test it with everyday tasks.'],
    ['Handover', 'We prepare the release and walk your team through the software.'],
  ],
  related: 'Related service',
} as const;

interface Service {
  slug: string;
  title: string;
  description: string;
  price?: string;
  scope: ReadonlyArray<readonly [string, string]>;
  related: string;
}

export const SERVICES: readonly Service[] = [
  {
    slug: 'website-development',
    title: 'Websites',
    description: 'Give buyers a clear way to explore your products and send an inquiry.',
    price: 'CMS from $300 · Custom from $800',
    scope: [
      ['Content management', 'Manage product pages and articles in a content editor, or choose a custom build for a more specific buying journey.'],
      ['Discovery', 'Plan navigation, mobile layouts, page titles and a sitemap around how buyers search for your products.'],
      ['Inquiries', 'Route completed contact forms to your sales inbox and show the team how to update the site.'],
    ],
    related: 'custom-web-applications',
  },
  {
    slug: 'custom-web-applications',
    title: 'Custom web apps',
    description: 'Manage customer requests, bookings and internal work in a browser.',
    price: 'From $2,800',
    scope: [
      ['Portals', 'Give customers a place to book a service, submit a request and see its status.'],
      ['Internal tools', 'Design staff dashboards and approval queues with separate views for different roles.'],
      ['Integrations', 'Connect the app to payments, email and the business systems you already use.'],
    ],
    related: 'mobile-app-development',
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile apps',
    description: 'Bring orders, deliveries and field work to your customers’ and employees’ phones.',
    price: 'From $1,500',
    scope: [
      ['Customer apps', 'Plan shopping, payment, booking and order tracking around the customer’s next action.'],
      ['Field apps', 'Let staff check schedules, update delivery status and submit work from a phone.'],
      ['Release', 'Connect the app to your backend, test on devices and prepare the store submission.'],
    ],
    related: 'custom-web-applications',
  },
  {
    slug: 'erp-software',
    title: 'ERP',
    description: 'Connect purchases, inventory, sales and accounting across branches.',
    price: 'From $4,800',
    scope: [
      ['Products and stock', 'Import opening balances, organize warehouses and record supplier purchases and transfers.'],
      ['Sales and manufacturing', 'Connect sales and dealer orders with stock movements, production plans and bills of materials.'],
      ['Accounting and reporting', 'Set up role permissions and review transactions, margins and branch performance.'],
    ],
    related: 'hrm-software',
  },
  {
    slug: 'hrm-software',
    title: 'HRM',
    description: 'Bring attendance, leave, shifts and payroll into one employee record.',
    price: 'From $4,500',
    scope: [
      ['People records', 'Import employee details, define access by role and organize onboarding and reviews.'],
      ['Attendance and leave', 'Connect attendance devices and let staff view shifts and request leave.'],
      ['Payroll', 'Apply your salary and overtime rules, review deductions and prepare reports for each pay period.'],
    ],
    related: 'erp-software',
  },
  {
    slug: 'ai-agents',
    title: 'AI agents',
    description: 'Use AI to read incoming documents and prepare actions for human review.',
    price: 'From $1,200',
    scope: [
      ['Document processing', 'Extract details from invoices, orders and incoming requests for a reviewer to check.'],
      ['Follow-up', 'Use an existing lead or order record to draft a response and flag missing information.'],
      ['Review', 'Route decisions to a person before an agent changes a record or sends a reply.'],
    ],
    related: 'ai-chatbots',
  },
  {
    slug: 'custom-automation',
    title: 'Custom automation',
    description: 'Move information between forms, spreadsheets and business software without repeated data entry.',
    scope: [
      ['Triggers', 'Choose the event that starts the process, such as a new order or an approved request.'],
      ['Data transfer', 'Map fields between systems and check entries before updating the destination.'],
      ['Exceptions', 'Send incomplete records and failed updates to a team member for review.'],
    ],
    related: 'ai-agents',
  },
  {
    slug: 'ai-chatbots',
    title: 'AI chatbots',
    description: 'Build a custom chat flow for support, bookings or staff questions.',
    price: 'From $3,000',
    scope: [
      ['Conversation design', 'Map common questions to approved answers about your policies, products and services.'],
      ['Channels', 'Plan website chat and the connections to your booking system, store or CRM.'],
      ['Human handover', 'Define when a teammate takes over and which conversation details they need.'],
    ],
    related: 'ai-agents',
  },
];

export const listedServices = SERVICES.filter(service => service.slug !== 'ai-chatbots');
