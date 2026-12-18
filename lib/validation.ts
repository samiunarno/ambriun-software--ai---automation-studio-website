import { z } from 'zod';
import { CASE_STUDIES, type CaseStudy, type CaseStudyCategory } from '../content/work';
import { INSIGHTS, type InsightArticle, type InsightCategory } from '../content/insights';

export const NEED_OPTIONS = [
  'Website',
  'Web App',
  'Mobile App',
  'ERP',
  'HRM',
  'AI Agent',
  'AI Chatbot',
] as const;

export const BUDGET_OPTIONS = [
  'Under $1,000',
  '$1,000 – $4,999',
  '$5,000 – $9,999',
  '$10,000+',
] as const;

export const TIMELINE_OPTIONS = [
  'ASAP',
  'Within 1 month',
  'Just exploring',
] as const;

export const leadFormSchema = z.object({
  need: z.string().min(2, 'Please select what you need.'),
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  workEmail: z.string().trim().email('Please enter a valid work email address.'),
  phoneWhatsapp: z
    .string()
    .trim()
    .refine(
      (val) => val === '' || /^[+0-9()\-\s]{7,24}$/.test(val),
      'Phone or WhatsApp number contains invalid characters or is too short.',
    )
    .optional()
    .default(''),
  company: z.string().trim().optional().default(''),
  budget: z
    .string()
    .refine(
      (val) => val === '' || (BUDGET_OPTIONS as readonly string[]).includes(val),
      'Please choose a valid estimated budget range.',
    )
    .optional()
    .default(''),
  timeline: z
    .string()
    .refine(
      (val) => val === '' || (TIMELINE_OPTIONS as readonly string[]).includes(val),
      'Please select a valid target timeline.',
    )
    .optional()
    .default(''),
  projectDetails: z
    .string()
    .trim()
    .min(10, 'Please share a brief summary (at least 10 characters) of your project.'),
  requestNda: z.boolean().default(false),
  consultationSlot: z.string().optional().default(''),
});

export type LeadFormInput = z.infer<typeof leadFormSchema>;

export interface LeadValidationResult {
  success: boolean;
  data?: LeadFormInput;
  errors: Partial<Record<keyof LeadFormInput, string>>;
}

export function validateLeadForm(input: unknown): LeadValidationResult {
  const parsed = leadFormSchema.safeParse(input);
  if (parsed.success) {
    return { success: true, data: parsed.data, errors: {} };
  }
  const errors: Partial<Record<keyof LeadFormInput, string>> = {};
  for (const issue of parsed.error.issues) {
    const key = issue.path[0] as keyof LeadFormInput | undefined;
    if (key && !errors[key]) {
      errors[key] = issue.message;
    }
  }
  return { success: false, errors };
}

export const newsletterSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.'),
});

export function validateNewsletterEmail(email: string): { valid: boolean; error?: string } {
  const res = newsletterSchema.safeParse({ email });
  if (res.success) return { valid: true };
  return { valid: false, error: res.error.issues[0]?.message ?? 'Invalid email.' };
}

export function generateLeadReference(seedNumber?: number): string {
  const now = new Date();
  const y = now.getFullYear().toString().slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const suffix = String(
    seedNumber !== undefined ? seedNumber % 10000 : Math.floor(1000 + Math.random() * 9000),
  ).padStart(4, '0');
  return `BBL-${y}${m}-${suffix}`;
}

export function filterCaseStudies(
  category: CaseStudyCategory,
  items: CaseStudy[] = CASE_STUDIES,
): CaseStudy[] {
  if (category === 'All') return items;
  return items.filter((item) => item.category === category);
}

export function filterInsights(
  category: InsightCategory,
  query: string,
  items: InsightArticle[] = INSIGHTS,
): InsightArticle[] {
  const normalizedQuery = query.trim().toLowerCase();
  return items.filter((article) => {
    const matchesCategory = category === 'All' || article.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      article.title.toLowerCase().includes(normalizedQuery) ||
      article.excerpt.toLowerCase().includes(normalizedQuery) ||
      article.category.toLowerCase().includes(normalizedQuery) ||
      article.takeaway.toLowerCase().includes(normalizedQuery) ||
      article.sections.some(
        (s) =>
          s.heading.toLowerCase().includes(normalizedQuery) ||
          s.body.toLowerCase().includes(normalizedQuery),
      )
    );
  });
}
