import { isIP } from 'node:net';

export function limiter(limit: number, intervalMs: number) {
  const buckets = new Map<string, { until: number; count: number }>();
  return (headers: Headers, now = Date.now()) => {
    // The trusted ingress must replace this header rather than trusting a client-supplied chain.
    const raw = headers.get(process.env.CONTACT_IP_HEADER || 'x-forwarded-for')?.split(',')[0].trim();
    const ip = raw && isIP(raw) ? raw : 'local';
    const current = buckets.get(ip);
    if (current && now < current.until) return ++current.count <= limit;
    if (buckets.size >= 10000) {
      for (const [key, entry] of buckets) if (now >= entry.until) buckets.delete(key);
      if (buckets.size >= 10000) return false;
    }
    buckets.set(ip, { until: now + intervalMs, count: 1 });
    return true;
  };
}

export async function readJson(request: Request, limit: number) {
  if (!request.headers.get('content-type')?.startsWith('application/json') ||
      request.headers.get('sec-fetch-site') === 'cross-site' ||
      Number(request.headers.get('content-length')) > limit) return null;
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let size = 0, body = '';
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      size += chunk.value.byteLength;
      if (size > limit) { await reader.cancel(); return null; }
      body += decoder.decode(chunk.value, {stream: true});
    }
    return JSON.parse(body + decoder.decode());
  } catch { return null; }
}
