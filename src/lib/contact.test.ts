import assert from 'node:assert/strict';
import test from 'node:test';
import { contactSchema } from './contact.ts';

const request = {
  name: ' Buyer ',
  email: 'buyer@example.com',
  company: 'Example',
  website: 'example.com',
  product: 'Cups',
  message: 'Could you demonstrate a volume order?',
  consent: true,
};

test('contact accepts bare domains, full URLs and optional messaging numbers', () => {
  const result = contactSchema.parse(request);
  assert.equal(result.name, 'Buyer');
  assert.equal(result.whatsapp, '');
  assert.equal(result.honeypot, '');
  assert.ok(contactSchema.safeParse({
    ...request, website: 'https://example.com/products', whatsapp: '+1 202 555 0146',
  }).success);
});

test('contact requires consent, valid fields and no unlisted values', () => {
  for (const change of [
    { consent: false }, { consent: 'true' }, { website: 'not a url' }, { website: 'javascript:alert(1)' },
    { website: 'https://name@example.com' }, { email: 'x@' }, { whatsapp: 'unknown' }, { message: ' ' },
    { name: '' }, { company: '' }, { product: '' }, { message: 'a'.repeat(3001) }, { surprise: true },
  ]) assert.equal(contactSchema.safeParse({ ...request, ...change }).success, false);
});
