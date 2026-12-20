export const work = {
  eyebrow: 'Our Work',
  title: 'Software that runs real businesses',
  intro: 'Every project is different. Custom online stores, company sites, and tailored ERP systems, built from real client needs and shipped on schedule.',
  featured: 'Featured Case Study',
  outcome: 'Outcome',
  readFull: 'Read full story',
  all: 'All Case Studies',
  filters: 'Filter by category to explore storefronts and operational ERP systems.',
  filter: 'Filter projects',
  categories: ['All', 'Web', 'ERP'],
  next: 'Next project',
  previous: 'Previous project',
  read: 'Read story',
  readCase: 'Read case study',
  contact: {
    heading: 'Want to see how we can help your business?',
    subheading: 'Book a free 30-minute consultation and get a clear project roadmap within 48 hours.',
    primaryLabel: 'Book a Free Call',
    primaryHref: '/contact',
  },
} as const;

export const servicesPage = {
  eyebrow: 'Our Services',
  title: 'Custom websites, apps, ERP, HRM & AI built to last',
  intro: 'Every solution is designed around your business workflow with transparent written quotes, weekly Friday demos and 100% source code ownership.',
  explore: 'Explore details',
  from: 'From',
} as const;

export const aboutControls = {
  team: 'Meet the team', journey: 'Our journey', grid: 'Card view', list: 'List view',
  previous: 'Previous member', next: 'Next member', close: 'Close profile',
  copy: 'Copy name and role', copied: 'Copied', failed: 'Copy unavailable',
  view: 'View profile', people: 'Leadership & Engineering',
} as const;

export const projectUI = {
  gallery: 'Project gallery',
  enlarge: 'View full image',
  close: 'Close image',
  zoomIn: 'Zoom in',
  zoomOut: 'Zoom out',
  chapters: [
    {id:'overview', label:'Overview'},
    {id:'challenge', label:'The Challenge'},
    {id:'solution', label:'The Solution'},
    {id:'delivery', label:'Delivery & Outcome'},
  ],
  focus: 'Project sections',
  goTo: 'Show project',
  project: 'Project',
  jump: 'Explore projects',
  outcome: 'Final Outcome',
  related: 'More case studies',
  all: 'All projects',
  details: ['Goal', 'Scope', 'Users', 'Team'],
} as const;
