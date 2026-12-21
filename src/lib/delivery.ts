import { createHash } from 'node:crypto';
import { z } from 'zod';
import type { ContactInput } from './contact.ts';
import { deliveryCopy, formCopy } from '../../content/form.ts';

const config = z.object({
  RESEND_API_KEY: z.string().min(1),
  CONTACT_TO_EMAIL: z.string().email(),
  CONTACT_FROM_EMAIL: z.string().email(),
  LEAD_WEBHOOK_URL: z.string().url().startsWith('https://'),
});

export async function deliver(input: ContactInput, env: Record<string, string | undefined>, send = fetch) {
  const settings = config.safeParse(env);
  if (!settings.success) return 503;
  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL, LEAD_WEBHOOK_URL } = settings.data;
  const { name, email, company, website, product, whatsapp, message, consent } = input;
  const lead = { name, email, company, website, product, whatsapp, message };
  const text = Object.entries(lead).map(([key, value]) =>
    formCopy.fields[key as keyof typeof lead] + ': ' + value).join('\n') + '\n' + deliveryCopy.consent;
  // Providers can deduplicate a retry after a partial failure. Never include the honeypot or IP.
  const key = createHash('sha256').update(JSON.stringify(lead)).digest('hex');
  const headers = {'Content-Type': 'application/json', 'Idempotency-Key': key};
  try {
    const mail = await send('https://api.resend.com/emails', {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(9000),
      headers: {...headers, Authorization: 'Bearer ' + RESEND_API_KEY},
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL, to: [CONTACT_TO_EMAIL], reply_to: email,
        subject: deliveryCopy.subject, text,
      }),
    });
    if (!mail.ok || !(await mail.json())?.id) return 502;
    const sheet = await send(LEAD_WEBHOOK_URL, {
      method: 'POST', headers, signal: AbortSignal.timeout(12000),
      body: JSON.stringify({ ...lead, consent }),
    });
    if (!sheet.ok || (await sheet.json())?.ok !== true) return 502;
    return 200;
  } catch { return 502; }
}
