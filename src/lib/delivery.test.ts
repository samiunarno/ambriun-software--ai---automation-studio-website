import test from 'node:test';
import assert from 'node:assert/strict';
import { deliver } from './delivery.ts';
import { limiter, readJson } from './limits.ts';

const form = {
  name: 'Sample', company: 'Sample', website: 'example.com', email: 'buyer@example.com',
  message: 'Test only', product: 'Item', whatsapp: '', consent: true, honeypot: '',
};
const config = {
  CONTACT_TO_EMAIL: 'team@example.com', CONTACT_FROM_EMAIL: 'demo@example.com',
  RESEND_API_KEY: 'test-only', LEAD_WEBHOOK_URL: 'https://example.com/test',
};
test('delivery fails closed without credentials or either acknowledgement', async () => {
  assert.equal(await deliver(form, {}, async () => assert.fail()), 503);
  assert.equal(await deliver(form, config, async () => new Response(null,{status:403})), 502);
  assert.equal(await deliver(form, config, async () => Response.json({id: 'email'})), 502);
  assert.equal(await deliver(form, config, async () => {throw Error();}), 502);
});
test('successful delivery requires email followed by sheet, without extra data', async () => {
  const calls: Request[] = [];
  const code = await deliver(form, config, async (url, options) => {
    calls.push(new Request(url, options));
    return Response.json(calls.length === 1 ? {id: 'email'} : {ok: true});
  });
  assert.equal(code, 200);
  assert.equal(calls.length, 2);
  assert.equal(calls[1].url, config.LEAD_WEBHOOK_URL);
  assert.equal(calls[1].headers.get('authorization'), null);
  assert.equal(calls[0].headers.get('idempotency-key'), calls[1].headers.get('idempotency-key'));
  const body = await calls[1].json();
  assert.ok(!('honeypot' in body));
  assert.deepEqual({...body, honeypot:''}, form);
});
test('separate IP buckets recover after the limit window', () => {
  const allow = limiter(1, 100);
  const make = (ip: string) => new Headers({[process.env.CONTACT_IP_HEADER || 'x-forwarded-for']: ip});
  assert.ok(allow(make('192.0.2.1'), 0));
  assert.ok(!allow(make('192.0.2.1'), 1));
  assert.ok(allow(make('192.0.2.2'), 1));
  assert.ok(allow(make('192.0.2.1'), 100));
});
test('oversize JSON, malformed input and cross-site bodies are refused', async () => {
  const req = (body: string, origin = 'same-origin') => new Request('https://example.com', {
    method: 'POST', body, headers: {'Content-Type':'application/json', 'Sec-Fetch-Site': origin},
  });
  assert.deepEqual(await readJson(req('{}'), 2), {});
  assert.equal(await readJson(req('['), 4), null);
  assert.equal(await readJson(req('{"a":1}'), 2), null);
  assert.equal(await readJson(req('{}', 'cross-site'), 4), null);
});
