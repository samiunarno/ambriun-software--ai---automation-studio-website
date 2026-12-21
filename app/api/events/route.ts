import { z } from 'zod';
import { events } from '@/lib/events';
import { limiter, readJson } from '@/lib/limits';
import { site } from '@/config/site';

const allow = limiter(60, 60_000);
const event = z.object({
  name: z.enum(events),
  path: z.string().max(120).regex(/^\/[a-z0-9/-]*$/),
}).strict();

export async function POST(req: Request) {
  const url = process.env.UMAMI_URL;
  const website = process.env.UMAMI_WEBSITE_ID;
  if (!url || !website || req.headers.get('dnt') === '1') return new Response(null, {status: 204});
  if (!allow(req.headers)) return new Response(null, {status: 429});
  const input = event.safeParse(await readJson(req, 512));
  if (!input.success) return new Response(null, {status: 400});
  const payload = {website, name: input.data.name, url: input.data.path, hostname: new URL(site.siteUrl).hostname};
  try {
    const result = await fetch(new URL('/api/send', url), {
      method: 'POST', headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ type:'event', payload }), signal: AbortSignal.timeout(3000), redirect: 'error',
    });
    return new Response(null, {status: result.ok ? 204 : 502});
  } catch { return new Response(null, {status: 502}); }
}
