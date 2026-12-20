/* Unit tests for storage.js. Zero dependencies: run with `node tests/storage.test.js`. */
'use strict';
const assert = require('assert');
const path = require('path');

const mem = {};
globalThis.localStorage = {
  getItem: (k) => (k in mem ? mem[k] : null),
  setItem: (k, v) => { mem[k] = String(v); }
};
require(path.join(__dirname, '..', 'storage.js'));
const S = globalThis.TodoStore;

// load(): missing / corrupt / wrong-shape data never throws
assert.deepStrictEqual(S.load(), []);
mem[S.STORAGE_KEY] = '{bad json'; assert.deepStrictEqual(S.load(), []);
mem[S.STORAGE_KEY] = '{"a":1}'; assert.deepStrictEqual(S.load(), []);

// validateTitle()
assert.strictEqual(S.validateTitle('   ').ok, false);
assert.strictEqual(S.validateTitle('').ok, false);
assert.strictEqual(S.validateTitle(null).ok, false);
assert.strictEqual(S.validateTitle('x'.repeat(201)).ok, false);
assert.strictEqual(S.validateTitle('x'.repeat(200)).ok, true);
assert.strictEqual(S.validateTitle('  سلام ').value, 'سلام');

// add(): trims, shape, ignores invalid, does not mutate
const a = S.add([], '  کار ۱ ');
assert.strictEqual(a.length, 1);
assert.strictEqual(a[0].title, 'کار ۱');
assert.strictEqual(a[0].done, false);
assert.ok(/^[0-9a-f-]{36}$/.test(a[0].id));
assert.ok(!isNaN(Date.parse(a[0].createdAt)));
assert.strictEqual(S.add(a, '  ').length, 1);
const snapshot = JSON.stringify(a);
let b = S.add(a, 'کار ۲');
assert.strictEqual(JSON.stringify(a), snapshot, 'add() must not mutate its input');

// toggle / update / remove / clearDone / countActive
b = S.toggle(b, b[0].id);
assert.strictEqual(S.countActive(b), 1);
assert.strictEqual(S.update(b, b[1].id, '').length, 2);
assert.strictEqual(S.update(b, b[1].id, '').find((x) => x.id === b[1].id).title, 'کار ۲');
assert.strictEqual(S.update(b, b[1].id, 'جدید')[1].title, 'جدید');
assert.strictEqual(S.clearDone(b).length, 1);
assert.strictEqual(S.remove(b, b[0].id).length, 1);

// save() / load() round trip
assert.strictEqual(S.save(b), true);
assert.deepStrictEqual(S.load(), b);

console.log('storage tests: OK');
