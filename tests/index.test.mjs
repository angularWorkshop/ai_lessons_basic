import assert from 'node:assert/strict';
import { test } from 'node:test';
import { handleReply } from '../dist/index.js';

test('reads a valid successful response', async () => {
  assert.equal(await handleReply(async () => ({ ok: true, status: 200, json: async () => ({ text: 'Ready' }) })), 'Ready');
});
test('any successful status is fine, not only 200', async () => {
  assert.equal(await handleReply(async () => ({ ok: true, status: 201, json: async () => ({ text: 'Created' }) })), 'Created');
});
test('rejects non-OK status before reading a valid-looking body', async () => {
  let bodyReads = 0;
  const json = async () => { bodyReads++; return { text: 'Not a result' }; };
  await assert.rejects(handleReply(async () => ({ ok: false, status: 503, json })), /HTTP 503/);
  assert.equal(bodyReads, 0);
});
test('the error names the status that came back', async () => {
  const json = async () => ({ text: 'Not found' });
  await assert.rejects(handleReply(async () => ({ ok: false, status: 404, json })), /HTTP 404/);
});
test('reports the status even when the body cannot be read', async () => {
  const json = async () => { throw new Error('Broken body'); };
  await assert.rejects(handleReply(async () => ({ ok: false, status: 500, json })), /HTTP 500/);
});
test('rejects unexpected response data', async () => {
  for (const body of [{ text: 42 }, {}, null]) {
    await assert.rejects(handleReply(async () => ({ ok: true, status: 200, json: async () => body })), /no text/);
  }
});
test('does not disguise a network failure', async () => {
  await assert.rejects(handleReply(async () => { throw new Error('Offline'); }), /Offline/);
});
