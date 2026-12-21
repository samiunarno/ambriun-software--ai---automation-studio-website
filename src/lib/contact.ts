import { z } from 'zod';
import { formCopy } from '../../content/form.ts';

const { errors } = formCopy;
const required = (message: string, max = 160) =>
  z.string().trim().min(1, message).max(max, errors.tooLong);

function isWebsite(input: string): boolean {
  if (/\s/.test(input)) return false;
  try {
    const url = new URL(/^https?:\/\//i.test(input) ? input : `https://${input}`);
    return !url.username && !url.password &&
      url.hostname.split('.').every(part => /^[a-z\d]([a-z\d-]*[a-z\d])?$/i.test(part)) &&
      /\.[a-z][a-z\d-]+$/i.test(url.hostname);
  } catch {
    return false;
  }
}

export function isPhone(input: string): boolean {
  return /^\+?[\d ().-]+$/.test(input) && /^\d{7,15}$/.test(input.replace(/\D/g, ''));
}

export const contactSchema = z.object({
  name: required(errors.name),
  email: required(errors.email, 254).email(errors.email),
  company: required(errors.company),
  website: required(errors.website, 512).refine(isWebsite, errors.website),
  product: required(errors.product, 300),
  whatsapp: z.string().trim().max(32, errors.tooLong)
    .refine(value => !value || isPhone(value), errors.whatsapp).default(''),
  message: required(errors.message, 3000),
  consent: z.boolean().refine(value => value, errors.consent),
  honeypot: z.string().max(300).default(''),
}).strict();

export type ContactInput = z.infer<typeof contactSchema>;
