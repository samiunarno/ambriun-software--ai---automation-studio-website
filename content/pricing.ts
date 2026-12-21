export const pricing = {
  eyebrow: 'Ambriun Inquiry Assistant',
  title: 'Pricing',
  intro: 'Start with a 14-day pilot. Choose a monthly plan once you know which channels and updates you need.',
  jump: 'Try the loss calculator',
  provisional: '[PLACEHOLDER: confirm]',
  pilot: {
    title: 'Pilot',
    period: '14 days',
    price: '$500 to $1,500',
    unit: 'one-time',
    features: ['1 channel', 'Up to 30 products or FAQs', 'Lead sheet', '1 revision round', 'Day-14 report'],
    payment: 'Pilot is paid 50% before work starts and 50% at go-live',
  },
  monthly: 'Monthly plans',
  monthlyUnit: '/month',
  plans: [
    { name: 'Starter', price: '$200', features: ['1 channel', 'Monitoring', '2 hours of updates'] },
    { name: 'Growth', price: '$350', features: ['2 channels', 'Monthly report', '4 hours of updates'] },
    { name: 'Pro', price: '$500', features: ['3 channels', 'CRM sync', 'Weekly report', '8 hours of updates'] },
  ],
  projects: 'Also quoted per project: landing page, website, CRM integration, workflow automation, app maintenance.',
  services: 'Other services',
} as const;

export const calculator = {
  eyebrow: 'Loss calculator',
  title: 'What are after-hours inquiries worth?',
  fields: [
    { key: 'weekly', label: 'Inquiries per week', unit: '', value: 40, max: 200, step: 1 },
    { key: 'share', label: 'Share arriving after hours', unit: '%', value: 35, max: 100, step: 1 },
    { key: 'rate', label: 'Your close rate', unit: '%', value: 5, max: 100, step: 0.5 },
    { key: 'deal', label: 'Average deal value', unit: 'USD', value: 2000, max: 10000, step: 100 },
  ],
  sample: 'Sample data',
  custom: 'Your inputs',
  estimate: 'Estimated value of after-hours inquiries per month',
  disclaimer: 'An estimate, not a promise.',
  formula: 'Inquiries per week × 4.3 × after-hours share × close rate × average deal value',
  reset: 'Reset',
  range: 'Adjust',
} as const;
