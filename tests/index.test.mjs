import assert from 'node:assert/strict';
import { test } from 'node:test';
import { addUserMessage } from '../dist/index.js';

const user = text => ({ role: 'user', content: text });
const assistant = text => ({ role: 'assistant', content: text });

test('starts a conversation with the new message', () => {
  assert.deepEqual(addUserMessage([], 'Hello'), [user('Hello')]);
});
test('puts the new message after the previous reply', () => {
  assert.deepEqual(addUserMessage([assistant('Ready')], 'Status?'), [assistant('Ready'), user('Status?')]);
});
test('keeps the order of a longer conversation', () => {
  const history = [user('Hello'), assistant('Hi'), user('Order A48?'), assistant('On its way')];
  assert.deepEqual(addUserMessage(history, 'When?'),
    [user('Hello'), assistant('Hi'), user('Order A48?'), assistant('On its way'), user('When?')]);
});
test('two messages in a row both stay in the list', () => {
  const first = addUserMessage([], 'Hello');
  assert.deepEqual(addUserMessage(first, 'Are you there?'), [user('Hello'), user('Are you there?')]);
});
test('the text is kept exactly as written', () => {
  assert.deepEqual(addUserMessage([], '  Order A48,\nplease!  '), [user('  Order A48,\nplease!  ')]);
});
test('the list passed in stays as it was', () => {
  const history = [assistant('Ready')];
  addUserMessage(history, 'Status?');
  assert.deepEqual(history, [assistant('Ready')]);
});
