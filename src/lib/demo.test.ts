import test from 'node:test';
import assert from 'node:assert/strict';
import { businesses, demoCopy, leadFields } from '../../content/demo.ts';
import { assistant, nextField, sampleAnswer, scriptedReply, type Lead } from './demo.ts';

for (const business of businesses) {
  test(`${business.name} handles its suggestions and completes a sample lead one field at a time`, () => {
    let lead: Lead = {};
    for (const message of business.suggestions) {
      const reply = scriptedReply({ business, lead, message, started: false });
      assert.ok(!reply.text.includes(demoCopy.fallback));
      assert.equal(reply.complete, false);
      assert.deepEqual(reply.lead, {});
    }

    for (const field of leadFields) {
      assert.equal(nextField(lead), field);
      const message = sampleAnswer(field, business);
      const reply = scriptedReply({ business, lead, message, started: true });
      assert.deepEqual(reply.lead, { ...lead, [field]: message });
      assert.equal(reply.complete, field === 'timeline');
      lead = reply.lead;
    }
  });
}

test('an unknown question preserves the current lead, then collection resumes', () => {
  const business = businesses[0];
  const request = { business, lead: { name: 'A', company: 'B' }, started: true };
  const handoff = scriptedReply({ ...request, message: 'Where can I rent a warehouse?' });
  assert.ok(handoff.text.startsWith(demoCopy.fallback));
  assert.equal(nextField(handoff.lead), 'contact');
  const invalid = scriptedReply({ ...request, message: 'missing-address' });
  assert.equal(invalid.text, demoCopy.contactIssue);
  assert.equal(nextField(invalid.lead), 'contact');
  const valid = scriptedReply({ ...request, message: '+1 202 555 0146' });
  assert.equal(nextField(valid.lead), 'product');
});

test('price synonyms match the correct product', () => {
  const business = businesses[0];
  const reply = scriptedReply({ business, lead: {}, message: 'How much are the mugs?', started: false });
  assert.ok(reply.text.includes(business.products[1].pricing));
});

test('reset cancels an in-flight reply', async () => {
  const controller = new AbortController();
  const response = assistant.reply({
    business: businesses[0], lead: {}, message: 'Hello', started: false,
  }, controller.signal);
  controller.abort();
  await assert.rejects(response, { name: 'AbortError' });
});
