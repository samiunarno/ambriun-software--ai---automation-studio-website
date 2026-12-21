import test from 'node:test';
import assert from 'node:assert/strict';
import { estimate } from './calculator.ts';

test('monthly value converts both percentage inputs', () => {
  assert.ok(Math.abs(estimate(40, 35, 5, 2000) - 6020) < 1e-8);
  assert.equal(estimate(10, 100, 100, 100), 4300);
  assert.ok(Math.abs(estimate(100, 25, 0.5, 150) - 80.625) < 1e-8);
});

test('a zero factor yields zero', () => {
  for (let i = 0; i < 4; i++) {
    const inputs: [number, number, number, number] = [40, 35, 5, 2000];
    inputs[i] = 0;
    assert.equal(estimate(...inputs), 0);
  }
});
