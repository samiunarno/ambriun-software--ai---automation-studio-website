import test from 'node:test';
import assert from 'node:assert/strict';
import { exportLead } from './exportLead.ts';

test('sample export preserves commas, quotes and Unicode and escapes spreadsheet formulas', () => {
  const csv = exportLead({name: '买家', company: 'Example, "Sample"', product: '=1+2'});
  assert.ok(csv.startsWith('\uFEFF"Name","Company"'));
  assert.ok(csv.includes('"买家","Example, ""Sample"""'));
  assert.ok(csv.includes('"\'=1+2"'));
});
