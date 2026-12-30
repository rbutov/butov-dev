import assert from 'node:assert/strict';
import test from 'node:test';

import {
  addTurn,
  applyTurn,
  isSolved,
  opposite,
  solvedCube,
} from './cube-turns.ts';
import { board, isFree } from './mahjong-rules.ts';
import { splitBill, totalCents } from './split-bill-math.ts';
import { bestTrade, cash, prices, trade } from './trade-math.ts';

test('split bill: every possible choice adds up to the total', () => {
  for (let bits = 0; bits < 2 ** 16; bits++) {
    const picks = [0, 1, 2, 3].map((row) =>
      [0, 1, 2, 3].map((person) => Boolean((bits >> (row * 4 + person)) & 1))
    );
    const shares = splitBill(picks, 4);
    const sum = shares.reduce((a, b) => a + b, 0);
    if (sum !== totalCents || shares.some((share) => share < 0)) {
      assert.fail(`${bits}: ${shares}`);
    }
  }
});

test('split bill: matches the app’s own example before tips', () => {
  const picks = [
    [true, true, false, false],
    [false, false, true, false],
    [false, false, false, true],
    [true, true, true, true],
  ];
  assert.deepEqual(splitBill(picks, 4), [1836, 1836, 2916, 2268, 0]);
});

test('split bill: dishes nobody picked stay unclaimed', () => {
  const nobody = Array.from({ length: 4 }, () => [false, false, false, false]);
  assert.deepEqual(splitBill(nobody, 4), [0, 0, 0, 0, totalCents]);
});

test('mahjong: every order of matches clears the board', () => {
  const seen = new Set();
  /** @param {number[]} left */
  const play = (left) => {
    const key = left.join();
    if (left.length === 0 || seen.has(key)) return;
    seen.add(key);
    const free = left.filter((index) => isFree(index, new Set(left)));
    let moves = 0;
    for (const a of free) {
      for (const b of free) {
        if (a >= b || board[a]?.face !== board[b]?.face) continue;
        moves++;
        play(left.filter((index) => index !== a && index !== b));
      }
    }
    assert.ok(moves > 0, `stuck with ${key}`);
  };
  play(board.map((_, index) => index));
});

test('trade: best trade is the best of all of them', () => {
  let top = -Infinity;
  prices.forEach((_, buy) =>
    prices.forEach((_, sell) => {
      if (sell > buy) top = Math.max(top, trade(buy, sell).percent);
    })
  );
  assert.equal(bestTrade().percent, top);
  assert.equal(trade(3, 3).result, cash);
});

test('cube: turns behave like a real cube', () => {
  /** @type {import('./cube-turns.ts').Side[]} */
  const sides = ['top', 'right', 'front'];
  for (const side of sides) {
    const turn = { side, back: false };
    let cube = solvedCube();
    for (let count = 1; count <= 4; count++) {
      cube = applyTurn(cube, turn);
      assert.equal(isSolved(cube), count === 4);
    }
    assert.ok(isSolved(applyTurn(applyTurn(cube, turn), opposite(turn))));
  }
  // Right then top, six times over, is the shortest well-known loop back: 105.
  let cube = solvedCube();
  let rounds = 0;
  do {
    cube = applyTurn(cube, { side: 'right', back: false });
    cube = applyTurn(cube, { side: 'top', back: false });
    rounds++;
  } while (!isSolved(cube) && rounds < 200);
  assert.equal(rounds, 105);
});

test('cube: undoing the history always solves it', () => {
  /** @type {import('./cube-turns.ts').Side[]} */
  const sides = ['top', 'right', 'front'];
  let cube = solvedCube();
  /** @type {import('./cube-turns.ts').Turn[]} */
  let history = [];
  let seed = 7;
  for (let i = 0; i < 300; i++) {
    seed = (seed * 48271) % 2147483647;
    const turn = { side: sides[seed % 3] ?? 'top', back: seed % 2 === 0 };
    cube = applyTurn(cube, turn);
    history = addTurn(history, turn);
  }
  for (const turn of history.toReversed()) {
    cube = applyTurn(cube, opposite(turn));
  }
  assert.ok(isSolved(cube));
});
