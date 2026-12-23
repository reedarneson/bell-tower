const test = require('node:test');
const assert = require('node:assert/strict');
const B = require('../bells.js');
const piece = (id) => B.PIECES.find((p) => p.id === id);

test('notation: a comma mirrors, x swaps everyone', () => {
  assert.deepEqual(B.parse('x14x14,12'), [[], [1, 4], [], [1, 4], [], [1, 4], [], [1, 2]]);
  assert.deepEqual(B.step([1, 2, 3, 4], []), [2, 1, 4, 3]);
  assert.deepEqual(B.step([2, 1, 4, 3], [1, 4]), [2, 4, 1, 3]);
  assert.throws(() => B.step([1, 2, 3, 4], [2]));
});

test('Plain Bob Minimus matches the textbook', () => {
  const rows = B.compose(piece('minimus')).rows.map((r) => r.join(''));
  assert.deepEqual(rows.slice(0, 8), ['2143', '2413', '4231', '4321', '3412', '3142', '1324', '1342']);
});

const LENGTH = { hunt: 20, minimus: 24, grandsire: 120, minor: 720, cambridge: 120, major: 112 };
for (const p of B.PIECES) test(`${p.name}: legal, ends in rounds, never repeats`, () => {
  const { rows } = B.compose(p);
  assert.equal(rows.length, LENGTH[p.id]);
  assert.deepEqual(rows.at(-1), B.rounds(p.bells));
  let last = B.rounds(p.bells);
  for (const row of rows) {
    for (const bell of last) assert.ok(Math.abs(row.indexOf(bell) - last.indexOf(bell)) <= 1);
    last = row;
  }
  // Plain Hunt is only ten rows long and is rung twice through.
  assert.equal(new Set(rows.map(String)).size, p.id === 'hunt' ? 10 : rows.length);
});

test('three pieces ring every possible order', () => {
  for (const id of ['minimus', 'grandsire', 'minor']) {
    const seen = new Set(B.compose(piece(id)).rows.map(B.rank));
    assert.equal(seen.size, B.factorial(piece(id).bells));
  }
});

test('rank numbers every order once, in sorted order', () => {
  assert.equal(B.rank([1, 2, 3, 4]), 0);
  assert.equal(B.rank([4, 3, 2, 1]), 23);
  assert.equal(B.rank([8, 7, 6, 5, 4, 3, 2, 1]), 40319);
});

test('blows are one beat apart, with a rest after every second row', () => {
  const n = 6, beats = [];
  for (let r = 0; r < 6; r++) for (let p = 0; p < n; p++) beats.push(B.beatOf(r, p, n));
  beats.slice(1).forEach((b, i) => assert.equal(b - beats[i], (i + 1) % 12 === 0 ? 2 : 1));
});

test('a performance adds rounds, a covering bell, and the conductor', () => {
  const show = B.perform(piece('grandsire'));
  assert.equal(show.n, 6);
  assert.ok(show.rows.every((r) => r.at(-1) === 6 && new Set(r).size === 6));
  assert.equal(show.rows.length, 128);
  assert.equal(show.said[2], 'Go, Grandsire Doubles!');
  assert.equal(Object.values(show.said).filter((s) => s === 'Bob!').length, 4);
  assert.equal(Object.values(show.said).filter((s) => s === 'Single!').length, 2);
});
