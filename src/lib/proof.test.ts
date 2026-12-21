import assert from 'node:assert/strict';
import test from 'node:test';
import { proof, verifiedOnly, type Evidence } from '../../content/proof.ts';

test('every archived item has a traceable, distinct source and a reason for withholding it', () => {
  const archived = proof.filter(item => item.source.startsWith('7c39aa7:'));
  assert.equal(archived.length, 32);
  assert.equal(new Set(archived.map(item => item.id)).size, archived.length);
  assert.ok(archived.every(item => item.permissionNote && item.verified === false));
  assert.deepEqual(verifiedOnly(archived), []);
});

test('only a literal boolean approval publishes a record', () => {
  const safe = {id:'fixture', source:'test', kind:'statistic', text:'test', permissionNote:'test', verified:true} as const;
  const records = [undefined, false, true, 1, 'true'].map(verified => ({ ...safe, verified })) as Evidence[];
  assert.deepEqual(verifiedOnly(records), [safe]);
});
