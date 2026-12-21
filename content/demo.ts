export const leadFields = ['name', 'company', 'contact', 'product', 'quantity', 'country', 'timeline'] as const;
export type LeadField = typeof leadFields[number];

const questions = [
  'Price for 1,000 pieces?',
  'Do you ship to Dubai?',
  'Can I get a sample?',
  'What is your warranty?',
] as const;

export const demoCopy = {
  businesses: 'Choose a sample business',
  title: 'Ambriun Inquiry Assistant',
  chat: 'Sample buyer conversation',
  typing: 'Writing a reply…',
  suggestion: 'Suggested questions',
  ask: 'Ask a buyer question…',
  reply: 'Type your answer…',
  send: 'Send message',
  restart: 'Reset',
  assistant: 'Assistant',
  buyer: 'You',
  sheet: 'Lead sheet',
  download: 'Download sample lead (.csv)',
  alert: 'New qualified lead',
  preview: 'Email alert preview',
  empty: '—',
  sample: 'Sample data',
  note: 'Sample business. Your assistant answers from your own product information.',
  privacy: 'Use sample details. This conversation stays in your browser.',
  fallback: "I'll check with the team and collect your details",
  completed: 'Thank you. Your inquiry is ready for the team to review.',
  failed: 'The assistant couldn’t reply. Please try again.',
  labels: {
    name: 'Name', company: 'Company', contact: 'Email or WhatsApp', product: 'Product',
    quantity: 'Quantity', country: 'Country', timeline: 'Timeline',
  },
  prompts: {
    name: 'What’s your name?',
    company: 'Which company are you with?',
    contact: 'What email or WhatsApp number should we use?',
    product: 'Which product do you need?',
    quantity: 'How many would you like?',
    country: 'Which country should we deliver to?',
    timeline: 'When do you need the order?',
  },
  contactIssue: 'Please enter a valid email or WhatsApp number.',
  examples: {
    name: 'Alex', company: 'Sample company', contact: 'buyer@example.com',
    quantity: '1,000', country: 'United Arab Emirates', timeline: 'Next month',
  },
  useSample: 'Use sample',
} as const;

// One topic per response. Keywords stay in the same content layer as the replies.
export const topics = {
  warranty: ['warranty', 'warranties', 'guarantee', 'defect', 'faulty', 'return', 'returns', 'refund'],
  sample: ['sample', 'samples', 'trial', 'prototype', 'preview', 'demo'],
  minimum: ['minimum', 'moq', 'min order', 'smallest', 'fewest'],
  customization: ['custom', 'customize', 'customise', 'personalize', 'logo', 'brand', 'branding', 'private label'],
  payment: ['pay', 'payment', 'payments', 'terms', 'invoice', 'deposit', 'credit card'],
  timing: ['when', 'how long', 'lead time', 'turnaround', 'delivery time', 'delivery date', 'how soon'],
  shipping: ['shipping', 'ship', 'ships', 'deliver', 'delivery', 'freight', 'export', 'send to', 'international'],
  price: ['price', 'prices', 'pricing', 'cost', 'costs', 'rate', 'rates', 'how much', 'quote', 'discount', 'bulk'],
} as const;

export type Topic = keyof typeof topics;
export type Business = {
  id: string;
  name: string;
  welcome: string;
  suggestions: readonly string[];
  products: readonly { name: string; pricing: string; aliases: readonly string[] }[];
  answers: Record<Exclude<Topic, 'price'>, string>;
  prompts?: Partial<Record<LeadField, string>>;
  quantity: string;
};

export const businesses: readonly Business[] = [
  {
    id: 'exporter', name: 'Factory exporter',
    welcome: 'We make insulated flasks and steel cups. What would you like to know?',
    suggestions: questions,
    products: [
      { name: 'Insulated flask', aliases: ['flask', 'flasks', 'bottle', 'bottles'], pricing: 'Insulated flasks cost $4.20 each for 1,000 pieces, before freight.' },
      { name: 'Steel cup', aliases: ['cup', 'cups', 'mug', 'mugs'], pricing: 'Steel cups cost $2.80 each for 1,000 pieces, before freight.' },
    ],
    answers: {
      shipping: 'We ship to Dubai by air or sea. The team confirms freight costs before you order.',
      sample: 'Yes. A sample costs $12 plus delivery. We credit it against your first bulk order.',
      warranty: 'We cover manufacturing defects for 12 months after delivery.',
      minimum: 'Our minimum order is 500 pieces per model.',
      timing: 'Production takes 15 to 20 days after you approve the sample. Shipping time varies by destination.',
      payment: 'A 30% deposit starts production. The balance is due before dispatch.',
      customization: 'We can laser engrave your logo on orders of 500 pieces or more.',
    },
    quantity: '1,000',
  },
  {
    id: 'store', name: 'Online store',
    welcome: 'We sell linen totes and canvas pouches. How can I help with your order?',
    suggestions: ['How much is a tote?', questions[1], questions[2], questions[3]],
    products: [
      { name: 'Linen tote', aliases: ['tote', 'totes', 'bag', 'bags'], pricing: 'A linen tote is $24 before shipping. Our team quotes bulk orders separately.' },
      { name: 'Canvas pouch', aliases: ['pouch', 'pouches'], pricing: 'A canvas pouch is $9 before shipping. Our team quotes bulk orders separately.' },
    ],
    answers: {
      shipping: 'We ship to Dubai by tracked delivery. The cost depends on the parcel weight.',
      sample: 'You can buy one item to check the fabric before placing a larger order.',
      warranty: 'We replace faulty stitching or zippers within 90 days of delivery.',
      minimum: 'You can order a single item. There is no minimum spend.',
      timing: 'We dispatch in-stock orders within 2 business days. Delivery time depends on your address.',
      payment: 'We accept card payments at checkout.',
      customization: 'We offer printed logos on orders of 50 or more bags.',
    },
    quantity: '2',
  },
  {
    id: 'services', name: 'B2B service',
    welcome: 'We offer catalog reviews and product copywriting. What would you like to know?',
    suggestions: ['What does a review cost?', 'How long does it take?', 'Can I see a sample?', 'How do I pay?'],
    products: [
      { name: 'Catalog review', aliases: ['review', 'reviews', 'audit'], pricing: 'A catalog review costs $150 for up to 20 listings.' },
      { name: 'Product copywriting', aliases: ['copy', 'copywriting', 'writing'], pricing: 'Product copywriting costs $35 per listing for up to 250 words.' },
    ],
    answers: {
      shipping: 'We deliver the files online. We work with teams in Dubai and other time zones.',
      sample: 'Yes. We can share a sample page before you commission a full catalog.',
      warranty: 'Each project includes one revision within 14 days of delivery.',
      minimum: 'We can start with a single product listing.',
      timing: 'A review takes 3 business days. Writing up to 10 listings takes 5 business days.',
      payment: 'We invoice half the fee at the start and the rest on delivery.',
      customization: 'We can follow your style guide and adapt the copy to your audience.',
    },
    prompts: {
      product: 'Which service are you interested in?',
      quantity: 'How many listings do you have?',
      country: 'Which country is your company based in?',
      timeline: 'When do you need the files?',
    },
    quantity: '12 listings',
  },
];
