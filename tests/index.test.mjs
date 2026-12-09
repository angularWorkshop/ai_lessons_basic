import assert from 'node:assert/strict';
import { test } from 'node:test';
import { estimateCost } from '../dist/index.js';

test('applies one unit for input and two for output', () => assert.equal(estimateCost({ input: 3, output: 4 }), 11));
test('output alone costs two per token', () => assert.equal(estimateCost({ input: 0, output: 5 }), 10));
test('input alone costs one per token', () => assert.equal(estimateCost({ input: 7, output: 0 }), 7));
test('a long answer costs more than a long question', () => {
  assert.equal(estimateCost({ input: 900, output: 100 }), 1100);
  assert.equal(estimateCost({ input: 100, output: 900 }), 1900);
});
test('zero is a known value', () => assert.equal(estimateCost({ input: 0, output: 0 }), 0));
test('unknown usage stays unknown', () => assert.equal(estimateCost(), null));
