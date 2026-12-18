import test from 'node:test';
import assert from 'node:assert/strict';
import { slugify, safeJsonParse, chunk, deepClone } from '../src/index.js';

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

test('deepClone creates an independent deep copy', () => {
  const original = { user: { name: 'Mathis', skills: ['TS', 'React'] } };
  const copy = deepClone(original);
  copy.user.skills.push('Node.js');
  assert.deepEqual(original.user.skills, ['TS', 'React']);
  assert.deepEqual(copy.user.skills, ['TS', 'React', 'Node.js']);
});
