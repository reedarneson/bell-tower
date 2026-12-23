/* bells.js: the rules of change ringing.
 *
 * A row is an order of the bells. Between one row and the next, each bell may
 * stay put or swap with a neighbour, because a swinging bell is too heavy to
 * move further. "Place notation" lists the places that stay put: "14" means
 * the bells in 1st and 4th place stay and the rest swap in pairs; "x" means
 * everybody swaps.
 *
 * Works as a plain <script> (window.Bells) and as a CommonJS module.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Bells = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /** "x16x16,12" -> list of changes. A comma means: play it, then mirror it. */
  function parse(notation) {
    const split = (s) => s.replace(/x/g, '.x.').split('.').filter(Boolean)
      .map((c) => (c === 'x' ? [] : [...c].map(Number)));
    return notation.split(',').flatMap((part) => {
      const block = split(part);
      return notation.includes(',') ? [...block, ...block.slice(0, -1).reverse()] : block;
    });
  }

  function step(row, places) {
    const next = row.slice();
    for (let i = 0; i < row.length; i++) {
      if (places.includes(i + 1)) continue;
      if (i + 1 >= row.length || places.includes(i + 2)) throw new Error(`bell in place ${i + 1} has no partner`);
      next[i] = row[i + 1]; next[i + 1] = row[i];
      i++;
    }
    return next;
  }

  const rounds = (n) => Array.from({ length: n }, (_, i) => i + 1);

  // `calls` has one letter per lead: p plain, b bob, s single. A bob or single
  // swaps out the last few changes of the lead. Odd-bell methods are rung with
  // a heavier bell "covering": always last, never changing.
  const PIECES = [
    { id: 'hunt', name: 'Plain Hunt', bells: 5, cover: true, lead: '5.1.5.1.5.1.5.1.5.1', calls: 'pp',
      about: 'Where every ringer starts. Walk to the back, walk to the front, again.' },
    { id: 'minimus', name: 'Plain Bob Minimus', bells: 4, lead: 'x14x14,12', calls: 'ppp',
      about: 'Four bells, all 24 orders, no repeats. The smallest complete piece.' },
    { id: 'grandsire', name: 'Grandsire Doubles', bells: 5, cover: true, lead: '3.1.5.1.5.1.5.1.5.1', calls: 'pbpbps'.repeat(2),
      bob: '3.1', single: '3.123', about: 'Five bells, all 120 orders. Ringers have used this method since the 1600s.' },
    { id: 'minor', name: 'Plain Bob Minor', bells: 6, lead: 'x16x16x16,12', calls: ('ppppbpppbb'.repeat(3).slice(0, -1) + 's').repeat(2),
      bob: '14', single: '1234', about: 'Six bells, all 720 orders. About 25 minutes at a normal pace, from memory.' },
    { id: 'cambridge', name: 'Cambridge Surprise Minor', bells: 6, lead: 'x36x14x12x36x14x56,12', calls: 'ppppp',
      about: 'Six bells, 120 orders. The same rules, but everybody dodges constantly.' },
    { id: 'major', name: 'Plain Bob Major', bells: 8, lead: 'x18x18x18x18,12', calls: 'ppppppp',
      about: 'Eight bells, 112 of 40,320 orders. Eight people rang them all in 1963. It took just under 18 hours.' },
  ];

  /** Every row of a piece after the opening rounds, with any calls. */
  function compose(piece) {
    let row = rounds(piece.bells);
    const rows = [], calls = {};
    const plain = parse(piece.lead);
    for (const c of piece.calls) {
      let lead = plain;
      if (c !== 'p') {
        const swap = parse(c === 'b' ? piece.bob : piece.single);
        lead = [...plain.slice(0, -swap.length), ...swap];
        // Ringers are warned a whole pull (two rows) before it happens.
        calls[rows.length + plain.length - swap.length - 2] = c === 'b' ? 'Bob!' : 'Single!';
      }
      for (const places of lead) rows.push(row = step(row, places));
    }
    return { rows, calls };
  }

  /** Position of an order among all n! orders, sorted. */
  function rank(row) {
    let r = 0;
    for (let i = 0; i < row.length; i++) {
      let smaller = 0;
      for (let j = i + 1; j < row.length; j++) if (row[j] < row[i]) smaller++;
      r = r * (row.length - i) + smaller;
    }
    return r;
  }
  const factorial = (n) => (n < 2 ? 1 : n * factorial(n - 1));

  // ---- Rhythm ---------------------------------------------------------------

  /** Beats from the start to a blow. After every second row, one beat of rest. */
  const beatOf = (r, place, n) => r * n + place + (r >> 1);

  /** A whole performance: rounds, the piece, rounds. */
  function perform(piece, lead = 4, tail = 4) {
    const { rows, calls } = compose(piece);
    const n = piece.bells + (piece.cover ? 1 : 0);
    const full = (row) => (piece.cover ? [...row, n] : row);
    const home = rounds(piece.bells);
    const all = [...Array(lead).fill(home), ...rows, ...Array(tail).fill(home)].map(full);
    const said = { [lead - 2]: `Go, ${piece.name}!`, [lead + rows.length]: 'That\u2019s all!', [all.length - 2]: 'Stand!' };
    for (const r in calls) said[+r + lead] = calls[r];
    return { n, rows: all, said, lead, count: rows.length };
  }

  return { parse, step, rounds, PIECES, compose, rank, factorial, beatOf, perform };
});
