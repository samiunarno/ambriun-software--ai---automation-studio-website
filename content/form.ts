export const formCopy = {
  label: 'Demo request',
  fields: {
    name: 'Name',
    email: 'Work email',
    company: 'Company',
    website: 'Website',
    product: 'What you sell',
    whatsapp: 'WhatsApp (optional)',
    message: 'Message',
    honeypot: 'Leave this field empty',
  },
  hints: {
    website: 'example.com',
    product: 'Products or services',
    message: 'Which buyer questions would you like the assistant to answer?',
  },
  consent: 'I agree to be contacted about this demo and have read the',
  privacy: 'Privacy Policy',
  errors: {
    name: 'Enter your name.',
    email: 'Enter a valid work email address.',
    company: 'Enter your company name.',
    website: 'Enter a website address like example.com.',
    product: 'Tell us what you sell.',
    whatsapp: 'Enter a phone number with a country code.',
    message: 'Enter a message.',
    consent: 'Confirm your consent to request a demo.',
    tooLong: 'Please shorten this entry.',
  },
  pending: 'Sending your request…',
  rateLimited: 'Too many attempts. Please wait a few minutes before trying again.',
  invalid: 'We couldn’t validate these details. Check your entries and try again.',
  unavailable: 'Demo requests are temporarily unavailable. Please try again later.',
  failed: 'We couldn’t confirm delivery. Check your connection and try again.',
  success: 'Demo request received.',
  next: 'We’ll email you within 1 business day to arrange your 10-minute demo.',
} as const;

export const deliveryCopy = {
  subject: 'Ambriun demo request',
  consent: 'Privacy consent given',
} as const;
