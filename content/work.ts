export type CaseStudyCategory = 'All' | 'Web' | 'ERP';

export interface CaseStudyFeature {
  title: string;
  description: string;
}

export interface DeliveryPhase {
  duration: string;
  title: string;
  detail: string;
}

export interface CaseStudy {
  slug: string;
  aliasSlugs: string[];
  client: string;
  title: string;
  shortTitle: string;
  category: Exclude<CaseStudyCategory, 'All'>;
  industry: string;
  timeline: string;
  featured?: boolean;
  image: string;
  imageAlt: string;
  summaryHeading: string;
  summaryParagraphs: string[];
  goal: string;
  scope: string;
  users: string;
  team: string;
  challengeHeading: string;
  challengeParagraphs: string[];
  challengeBullets: string[];
  solutionHeading: string;
  solutionParagraphs: string[];
  features: CaseStudyFeature[];
  deliveryHeading: string;
  deliveryPhases: DeliveryPhase[];
  outcomeParagraphs: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'seitanwatch-custom-ecommerce-website',
    aliasSlugs: ['seitanwatch'],
    client: 'Seitanwatch',
    title: 'Seitanwatch: A Custom-Built Watch Store With Its Own Inventory System',
    shortTitle: 'Seitanwatch, Custom Store for a Watch Brand',
    category: 'Web',
    industry: 'Watches & Luxury Retail E-commerce',
    timeline: '28 Days',
    featured: true,
    image: '/images/case-seitanwatch.jpg',
    imageAlt: 'Seitanwatch: A Custom-Built Watch Store With Its Own Inventory System',
    summaryHeading: 'A watch store that runs on its own system, with no extra software',
    summaryParagraphs: [
      'Seitanwatch is a watch brand that wanted more than a good-looking website. They wanted one place to show their watches, take orders, and keep track of stock, without paying for a separate inventory tool.',
      'So we didn’t use a ready-made platform. We built the store from scratch with Next.js on the frontend and Go on the backend, and put the inventory system inside the same backend. The Seitanwatch team can now manage products, stock, and orders from one dashboard.',
      'We also made it flexible. The store comes with a set of ready themes, and the client can switch the look whenever they like, or upload a new theme of their own.',
    ],
    goal: 'Launch a premium watch store with built-in inventory and a look the client can change anytime',
    scope:
      'UI/UX design, custom frontend and backend development, inventory system, theme system, payments, WhatsApp',
    users: 'Seitanwatch’s staff and online watch shoppers, on mobile and desktop',
    team: 'Backbenchers Lab team',
    challengeHeading: 'Premium watches, a growing catalogue, and no tool to keep it all in sync',
    challengeParagraphs: [
      'Buying a watch online is a big decision. Shoppers want to see clear photos, check the price, and feel sure the brand is real before they order. The store had to feel premium from the very first screen.',
      'Behind the scenes, there was a second problem. A catalogue of 70+ watches changes all the time: new arrivals, discounts, stock running out. Most stores handle this with a separate inventory app, which means another subscription and another place to update. Seitanwatch wanted to avoid that.',
      'They also wanted freedom. A brand’s look changes over time, and the client didn’t want to call a developer every time they wanted a new homepage banner or a different header.',
    ],
    challengeBullets: [
      'Give a watch brand a premium, trustworthy look',
      'Help shoppers find the right watch fast in a large catalogue',
      'Manage stock without a separate inventory software',
      'Let the client change the store’s look without redesigning from scratch',
      'Offer payment options Bangladeshi customers actually use',
      'Make buying smooth on mobile, where most people browse',
    ],
    solutionHeading: 'A custom store with inventory built in and a look the client controls',
    solutionParagraphs: [
      'We built the storefront in Next.js so pages load fast and are easy for search engines to read, and the backend in Go so it stays quick as the catalogue grows.',
      'The inventory system is part of the same backend. When the team adds a watch, sets a price, or updates stock, the store reflects it right away. There is no second tool to log into and nothing to keep in sync by hand.',
      'For the shopping experience, the shop page has a budget range filter, categories, collections, search, and sorting, so a customer can narrow 70+ watches down in seconds. Discount badges, clear price comparison, and a “Buy now” button on every product page make the decision easier. On mobile, a sticky bar keeps quantity and “Add to bag” always within thumb’s reach.',
      'The theme system is the part we’re proudest of. The client can choose from 4 navbars, 4 footers, 5 hero sections, and 3 product page layouts, and mix them to get the look they want. If they ever want something new, they can upload a theme of their own.',
      'Customers can pay with SSLCommerz or Cash on Delivery, and WhatsApp is connected so shoppers can ask questions before they order. The top bar also tells visitors about custom engraving and nationwide delivery.',
    ],
    features: [
      {
        title: 'Custom-Built Store',
        description:
          'Built from scratch with a Next.js frontend and a Go backend, so it’s fast and free from the limits of ready-made platforms.',
      },
      {
        title: 'Built-In Inventory Management',
        description:
          'Stock, prices and orders are managed from one dashboard, with no separate inventory software needed.',
      },
      {
        title: 'Switchable Theme System',
        description:
          'Choose from 4 navbars, 4 footers, 5 hero sections and 3 product page layouts, and mix them to get the look you want.',
      },
      {
        title: 'Smart Shop Page',
        description:
          'A budget range filter, categories, collections, search and sorting help shoppers find the right watch among 70+ in seconds.',
      },
      {
        title: 'SSLCommerz & Cash on Delivery',
        description:
          'Customers can pay online or in cash on delivery, the two options most shoppers in Bangladesh prefer.',
      },
      {
        title: 'WhatsApp Integration',
        description:
          'Shoppers can message the team directly on WhatsApp with any question before ordering.',
      },
    ],
    deliveryHeading: 'From a blank page to a store with its own back office',
    deliveryPhases: [
      { duration: '2 Days', title: 'Discovery & Planning', detail: 'Brand review, catalogue structure, inventory needs, sitemap' },
      { duration: '7 Days', title: 'UI/UX Design', detail: 'Homepage, shop, product page and theme options, mobile and desktop' },
      { duration: '12 Days', title: 'Development', detail: 'Next.js storefront, Go backend, inventory system, theme engine' },
      { duration: '2 Days', title: 'Integrations', detail: 'SSLCommerz, Cash on Delivery, WhatsApp' },
      { duration: '4 Days', title: 'Testing & QA', detail: 'Cross-device testing, payment flow, stock updates, speed checks' },
      { duration: '1 Day', title: 'Launch', detail: 'Go-live and team handover' },
    ],
    outcomeParagraphs: [
      'Seitanwatch launched with a premium storefront and a back office that handles stock and orders in one place. The team can change the store’s look whenever they like, add new watches themselves, and take payments online or on delivery.',
      'The store is built to grow, so new brands, collections and themes can be added without rebuilding anything.',
    ],
  },
  {
    slug: 'fitout-wordpress-ecommerce-website-bangladesh',
    aliasSlugs: ['fitout'],
    client: 'Fitout',
    title: 'A WordPress Online Store the Team Can Run on Their Own',
    shortTitle: 'Fitout, WordPress Store for a Panjabi Brand',
    category: 'Web',
    industry: 'Fashion & Apparel E-commerce',
    timeline: '14 Days',
    image: '/images/case-fitout.jpg',
    imageAlt: 'A WordPress Online Store the Team Can Run on Their Own',
    summaryHeading: 'An online store that Fitout manages without a developer',
    summaryParagraphs: [
      'Fitout is a Bangladeshi clothing brand that sells premium Panjabi and printed two-piece sets. When they came to us, they had great photos and good products, but no website. They also told us something important up front: they didn’t want a store they’d have to call a developer for every time they launched a new design.',
      'So we built their store on WordPress with WooCommerce. It looks clean and works well on a phone, and behind the scenes it’s simple enough that the Fitout team can add products, update prices, and handle orders themselves.',
    ],
    goal: 'Launch Fitout’s online store, easy for the team to manage daily',
    scope: 'Design, WordPress development, product catalog setup, cart and ordering, team handover',
    users: 'Fitout’s staff and online fashion shoppers, mostly on mobile',
    team: 'Backbenchers Lab team',
    challengeHeading: 'A new brand, a busy team, and customers who can’t try the clothes on',
    challengeParagraphs: [
      'For shoppers, buying a Panjabi online is a trust question. They can’t touch the fabric or try the fit, so the page has to answer everything: what it’s made of, how to wash it, which size to pick.',
      'For the Fitout team, the problem was day-to-day work. New designs came often, and they didn’t have a technical person on staff.',
    ],
    challengeBullets: [
      'Make a new brand feel trustworthy from the first visit',
      'Show fabric, fit and care details without crowding the page',
      'Keep size selection simple to avoid wrong-size orders',
      'Make the store fast and comfortable on mobile',
      'Let a non-technical team add and edit products on their own',
    ],
    solutionHeading: 'A photo-first store, built on WordPress so the team stays in control',
    solutionParagraphs: [
      'We let Fitout’s photography lead the design. The homepage opens with a large hero slider and a “Shop by Category” section that takes people straight to Panjabi, Two Pieces, or the full shop.',
      'Each product page keeps everything in one place: photos, price, fabric, care instructions, and one-tap size selection.',
      'After launch, we walked the team through WooCommerce management so they publish new collections in minutes.',
    ],
    features: [
      { title: 'Hero slider & category browse', description: 'Panjabi, Two Pieces and Shop sit right in the menu for fast navigation.' },
      { title: 'Product gallery with zoom', description: 'Shoppers zoom in to inspect fabric weave and embroidery up close.' },
      { title: 'Simple size selector', description: 'One-tap M, L, XL, XXL size selection helps reduce return rates.' },
      { title: 'WhatsApp chat button', description: 'Sticky WhatsApp support lets local buyers ask fit questions before checkout.' },
    ],
    deliveryHeading: 'From brand photos to a live store, and a team ready to run it',
    deliveryPhases: [
      { duration: '2 Days', title: 'Planning', detail: 'Understood the brand, products and daily operational needs' },
      { duration: '4 Days', title: 'Design', detail: 'Homepage, shop and product pages for mobile and desktop' },
      { duration: '5 Days', title: 'Development', detail: 'WordPress and WooCommerce setup, catalog, cart, WhatsApp' },
      { duration: '2 Days', title: 'Testing', detail: 'Checked on different phones, browsers and screen sizes' },
      { duration: '1 Day', title: 'Handover and launch', detail: 'Went live on fitoutbd.com and trained the team' },
    ],
    outcomeParagraphs: [
      'Fitout now has an online store that matches the quality of its clothes. Customers browse collections, check care details, pick a size, and order through the cart or WhatsApp while the team adds new launches independently.',
    ],
  },
  {
    slug: 'zyverra-textile-erp-inventory-management-system',
    aliasSlugs: ['zyverra-textile'],
    client: 'Zyverra Textile',
    title: 'Zyverra Textile ERP: A Custom Inventory and Payment System Built for a Fabric Business',
    shortTitle: 'Zyverra Textile, Custom ERP System',
    category: 'ERP',
    industry: 'Textile & Fabric Trading (ERP / Inventory Software)',
    timeline: '36 Days',
    image: '/images/case-zyverra.jpg',
    imageAlt: 'Zyverra Textile ERP: A Custom Inventory and Payment System Built for a Fabric Business',
    summaryHeading: 'One system for fabric stock, purchases and vendor payments',
    summaryParagraphs: [
      'Zyverra Textile trades in fabrics like twill, canvas, ripstop, poplin, voile, and chambray. Every day, the team buys from mills, issues fabric to buyers, and keeps track of what is owed to vendors.',
      'Backbenchers Lab built Zyverra Textile ERP from scratch with Next.js on the frontend and Go on the backend, giving the team live stock visibility, purchase/sales entry, vendor dues tracking, and one-click reports.',
    ],
    goal: 'Replace manual records with one reliable ERP for stock, purchases and payments',
    scope: 'UI/UX design, custom frontend and backend development, inventory and payment modules, reports, user access',
    users: 'Zyverra Textile’s team of 3, working on desktop and laptop only',
    team: 'Backbenchers Lab team',
    challengeHeading: 'Too many fabrics, too many vendors, and no single source of truth',
    challengeParagraphs: [
      'Each fabric carries its own code, colour, GSM and width. Purchases are frequently on credit, making overdue mill invoices easy to miss in spreadsheets.',
    ],
    challengeBullets: [
      'Keep accurate, live stock across fabric categories, colours and widths',
      'Stop fabric from being issued when available stock is insufficient',
      'Track vendor dues and spot overdue invoices early',
      'Find the right fabric in seconds and export monthly reports effortlessly',
    ],
    solutionHeading: 'A simple, fast ERP built around the way Zyverra Textile actually works',
    solutionParagraphs: [
      'We built the workflow around three core actions: Stock In (purchase entry), Stock Out (sales/issue entry), and Vendor Payment tracking.',
      'Before any Stock Out is saved, the Go backend validates available meters/yards so inventory never drifts negative.',
    ],
    features: [
      { title: 'Live Dashboard', description: 'Total stock, stock value, vendor payables, monthly payments and low-stock alerts immediately on login.' },
      { title: 'Smart Fabric Inventory', description: 'Tracked by code, name, category, colour, GSM, width, unit and rate.' },
      { title: 'Stock Check Before Issue', description: 'Automatically flags entries exceeding available inventory.' },
      { title: 'Overdue Alerts & 1-Click Exports', description: 'Highlights 30+ day overdue vendor bills and exports Excel or PDF reports.' },
    ],
    deliveryHeading: 'From daily workflow to a live custom ERP',
    deliveryPhases: [
      { duration: '3 Days', title: 'Discovery & Planning', detail: 'Workflow study, fabric categories, units and vendor payment rules' },
      { duration: '7 Days', title: 'UI/UX Design', detail: 'Desktop & laptop tables, stock-in/out forms and report layouts' },
      { duration: '17 Days', title: 'Development', detail: 'Next.js frontend, Go backend, stock validation and PDF/Excel exports' },
      { duration: '7 Days', title: 'Testing & QA', detail: 'Stock ledger checks, vendor balance tests, access permissions' },
      { duration: '2 Days', title: 'Launch & Handover', detail: 'Data import and walkthrough with the Zyverra Textile team' },
    ],
    outcomeParagraphs: [
      'Zyverra Textile now runs stock, mill purchases and vendor payables from a single fast Go + Next.js ERP, cutting monthly reconciliation from hours to one click.',
    ],
  },
];

export function findCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug || c.aliasSlugs.includes(slug));
}
