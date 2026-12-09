import assert from 'node:assert/strict';
import { test } from 'node:test';
import { describeStatus } from '../dist/index.js';

test('uses the resolved status', async () => {
  assert.equal(await describeStatus(async () => 'in transit'), 'Status: in transit');
});
test('uses a different status', async () => {
  assert.equal(await describeStatus(async () => 'delivered'), 'Status: delivered');
});
test('waits for a slow lookup', async () => {
  const slow = () => new Promise(resolve => setTimeout(() => resolve('packed'), 50));
  assert.equal(await describeStatus(slow), 'Status: packed');
});
test('does not replace a resolved empty value with the promise', async () => {
  assert.equal(await describeStatus(async () => ''), 'Status: ');
});
test('calls lookup only once', async () => {
  let calls = 0;
  const result = await describeStatus(async () => { calls++; return 'in transit'; });
  assert.deepEqual({ calls, result }, { calls: 1, result: 'Status: in transit' });
});
test('a failed lookup is not turned into a status', async () => {
  await assert.rejects(describeStatus(async () => { throw new Error('Offline'); }), /Offline/);
});
