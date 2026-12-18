import test from 'node:test';
import assert from 'node:assert/strict';
import { slugify, safeJsonParse, chunk } from '../src/index.js';

test('slugify handles accents and punctuation', () => {
  assert.equal(slugify('Développeur Full-Stack & Node.js!'), 'developpeur-full-stack-node-js');
  assert.equal(slugify('  Hello   World  '), 'hello-world');
});

test('safeJsonParse returns parsed value or fallback', () => {
  assert.deepEqual(safeJsonParse('{"a":1}', {}), { a: 1 });
  assert.deepEqual(safeJsonParse('invalid-json', { ok: false }), { ok: false });
});

test('chunk splits arrays cleanly', () => {
  assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
  assert.throws(() => chunk([1, 2], 0), RangeError);
});
