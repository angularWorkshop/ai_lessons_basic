import assert from 'node:assert/strict';
import { test } from 'node:test';
import { meetupNote } from '../dist/index.js';

test('the notice names Saturday', () => assert.match(meetupNote(), /Saturday/));
test('Friday is gone from the notice', () => assert.doesNotMatch(meetupNote(), /Friday/));
test('the time is still 11:00', () => assert.match(meetupNote(), /11:00/));
test('the notice still starts with the word Meeting', () => assert.match(meetupNote(), /^Meeting /));
test('the whole notice reads Meeting Saturday 11:00, with nothing extra', () => {
  assert.equal(meetupNote(), 'Meeting Saturday 11:00');
});
