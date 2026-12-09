import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createSession } from '../dist/index.js';

const user = text => ({ role: 'user', content: text });
const assistant = text => ({ role: 'assistant', content: text });

// Answers 'Reply 1', 'Reply 2', ... and remembers what was sent each time. Fails on the call numbered failOn.
function fakeModel(failOn = 0) {
  const calls = [];
  const ask = async messages => {
    calls.push(structuredClone(messages));
    if (calls.length === failOn) throw new Error('Offline');
    return 'Reply ' + calls.length;
  };
  return { calls, ask };
}

test('passes the first user message and returns the reply', async () => {
  const { calls, ask } = fakeModel();
  assert.equal(await createSession(ask).send('Order A48?'), 'Reply 1');
  assert.deepEqual(calls[0], [user('Order A48?')]);
});
test('sends earlier turns before the follow-up', async () => {
  const { calls, ask } = fakeModel();
  const session = createSession(ask);
  await session.send('Order A48?');
  await session.send('And tomorrow?');
  assert.deepEqual(calls[1], [user('Order A48?'), assistant('Reply 1'), user('And tomorrow?')]);
});
test('the third request carries both earlier exchanges', async () => {
  const { calls, ask } = fakeModel();
  const session = createSession(ask);
  await session.send('One');
  await session.send('Two');
  await session.send('Three');
  assert.deepEqual(calls[2], [user('One'), assistant('Reply 1'), user('Two'), assistant('Reply 2'), user('Three')]);
});
test('a failed exchange does not add a turn or erase earlier history', async () => {
  const { calls, ask } = fakeModel(2);
  const session = createSession(ask);
  await session.send('Order A48?');
  await assert.rejects(session.send('Failed turn'), /Offline/);
  await session.send('Retry');
  assert.deepEqual(calls[2], [user('Order A48?'), assistant('Reply 1'), user('Retry')]);
});
test('reset discards old turns', async () => {
  const { calls, ask } = fakeModel();
  const session = createSession(ask);
  await session.send('Old question');
  session.reset();
  await session.send('New question');
  assert.deepEqual(calls[1], [user('New question')]);
});
test('after a reset the new conversation is remembered again', async () => {
  const { calls, ask } = fakeModel();
  const session = createSession(ask);
  await session.send('Old question');
  session.reset();
  await session.send('New question');
  await session.send('And then?');
  assert.deepEqual(calls[2], [user('New question'), assistant('Reply 2'), user('And then?')]);
});
test('two sessions do not mix their histories', async () => {
  const { calls, ask } = fakeModel();
  const [anna, boris] = [createSession(ask), createSession(ask)];
  await anna.send('From Anna');
  await boris.send('From Boris');
  await anna.send('Anna again');
  assert.deepEqual(calls[2], [user('From Anna'), assistant('Reply 1'), user('Anna again')]);
});
