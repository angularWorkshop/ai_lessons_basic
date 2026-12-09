import assert from 'node:assert/strict';
import { test } from 'node:test';
import { summarizeOrder } from '../dist/index.js';

test('uses the number and the issue', () => assert.equal(summarizeOrder('A48', 'late'), 'Order A48: late'));
test('works with a different order and issue', () => assert.equal(summarizeOrder('B02', 'no email'), 'Order B02: no email'));
test('two issues of the same order give two different lines', () => {
  assert.equal(summarizeOrder('A48', 'late'), 'Order A48: late');
  assert.equal(summarizeOrder('A48', 'wrong color'), 'Order A48: wrong color');
});
test('keeps capital letters and punctuation in the issue', () => {
  assert.equal(summarizeOrder('C15', 'Where is it? Paid on Monday!'), 'Order C15: Where is it? Paid on Monday!');
});
test('works when the order number is only digits', () => assert.equal(summarizeOrder('0907', 'late'), 'Order 0907: late'));
