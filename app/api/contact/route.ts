import { contactSchema } from '@/lib/contact';
import { deliver } from '@/lib/delivery';
import { limiter, readJson } from '@/lib/limits';

const allow = limiter(5, 60_000);

export async function POST(request: Request) {
  if (!allow(request.headers)) return Response.json({ok: false}, {status: 429, headers: {'Retry-After':'60'}});
  const parsed = contactSchema.safeParse(await readJson(request, 24000));
  if (!parsed.success || parsed.data.honeypot) return Response.json({ok: false}, {status: 400});
  const status = await deliver(parsed.data, process.env);
  return Response.json({ok: status === 200}, {status});
}
