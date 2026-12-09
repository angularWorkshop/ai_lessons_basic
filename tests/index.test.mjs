import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readSettings } from '../dist/index.js';

const address = 'https://example.invalid/v1';

test('reads the address and the model without extra spaces', () => {
  assert.deepEqual(readSettings({ LLM_BASE_URL: ` ${address} `, LLM_MODEL: ' demo ' }), { baseUrl: address, model: 'demo' });
});
test('rejects settings without a model', () => {
  assert.throws(() => readSettings({ LLM_BASE_URL: address }), /^Error: Missing LLM_MODEL$/);
});
test('rejects an empty model', () => {
  assert.throws(() => readSettings({ LLM_BASE_URL: address, LLM_MODEL: '' }), /^Error: Missing LLM_MODEL$/);
});
test('rejects a model made of spaces', () => {
  assert.throws(() => readSettings({ LLM_BASE_URL: address, LLM_MODEL: '   ' }), /^Error: Missing LLM_MODEL$/);
});
test('rejects a missing address', () => {
  assert.throws(() => readSettings({ LLM_MODEL: 'demo' }), /^Error: Missing LLM_BASE_URL$/);
});
test('with nothing filled in, reports the address first', () => {
  assert.throws(() => readSettings({}), /^Error: Missing LLM_BASE_URL$/);
});
