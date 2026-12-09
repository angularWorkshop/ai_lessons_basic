import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ticketState } from '../dist/index.js';

test('a missing title needs input', () => assert.equal(ticketState(), 'needs-input'));
test('an empty title needs input', () => assert.equal(ticketState(''), 'needs-input'));
test('spaces are not a title', () => assert.equal(ticketState('   '), 'needs-input'));
test('a tab and a line break are not a title', () => assert.equal(ticketState('\t\n'), 'needs-input'));
test('a title with spaces around it is ready', () => assert.equal(ticketState(' A48 '), 'ready'));
test('a title of one character is ready', () => assert.equal(ticketState('7'), 'ready'));
