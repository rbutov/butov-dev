import assert from 'node:assert/strict';
import test from 'node:test';

import { leadTiles, listNames, shorten } from './product-wall.ts';

test('the wall fills every row for 1 to 60 products', () => {
  for (let count = 1; count <= 60; count++) {
    const lead = leadTiles(count);
    if (count === 1) assert.equal(lead, 1);
    else {
      assert.equal(lead % 2, 0, `${count}`);
      assert.ok(lead <= count);
      assert.equal((count - lead) % 3, 0, `${count}`);
    }
  }
});

test('long lists are cut, but never to hide a single entry', () => {
  assert.deepEqual(shorten([1, 2, 3], 2), { shown: [1, 2, 3], more: 0 });
  assert.deepEqual(shorten([1, 2, 3, 4], 2), { shown: [1, 2], more: 2 });
});

test('names read as a sentence', () => {
  assert.equal(listNames(['A']), 'A');
  assert.equal(listNames(['A', 'B', 'C']), 'A, B and C');
  assert.equal(listNames(['A', 'B', 'C'], 2), 'A, B and more');
});
