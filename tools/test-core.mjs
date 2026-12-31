#!/usr/bin/env node
/**
 * Logic tests for the CMLL trainer core (no DOM, no React).
 * Run: node tools/test-core.mjs
 */

import assert from 'node:assert/strict';

// Minimal localStorage stub so persistence helpers can be exercised.
const memory = new Map();
globalThis.localStorage = {
  getItem: (key) => (memory.has(key) ? memory.get(key) : null),
  setItem: (key, value) => { memory.set(key, String(value)); },
  removeItem: (key) => { memory.delete(key); },
};

await import('../src/core.js');
const Core = globalThis.CMLLCore;
const { CASES, CASE_BY_ID, ALG_SET_VERSION } = await import('../src/cases.generated.js');

let checks = 0;
let assertions = 0;
const failures = [];
function check(name, fn) {
  checks += 1;
  try {
    fn();
    console.log(`  ok  ${name}`);
  } catch (error) {
    failures.push({ name, error });
    console.log(`  FAIL ${name}: ${error.message}`);
  }
}
const ok = (value, message) => { assertions += 1; assert.ok(value, message); };
const eq = (a, b, message) => { assertions += 1; assert.deepEqual(a, b, message); };

// ---------------------------------------------------------------------------
console.log('case data');
check('42 cases with expected groups and unique ids', () => {
  eq(CASES.length, 42, 'case count');
  const counts = {};
  const ids = new Set();
  CASES.forEach((c) => {
    counts[c.group] = (counts[c.group] || 0) + 1;
    ok(!ids.has(c.id), `duplicate id ${c.id}`);
    ids.add(c.id);
    ok(typeof c.alg === 'string' && c.alg.trim().length > 0, `${c.id} alg`);
    eq(c.cornerPerm.length, 4, `${c.id} perm length`);
    eq(c.cornerTwist.length, 4, `${c.id} twist length`);
    eq(Core.groupFromTwist(c.cornerTwist), c.group, `${c.id} twist class`);
  });
  eq(counts, { O: 2, T: 6, U: 6, L: 6, S: 6, aS: 6, H: 4, Pi: 6 }, 'group counts');
  ok(ALG_SET_VERSION.length > 0, 'algset version');
  ok(CASE_BY_ID['CMLL-S1'].alg === "R U R' U R U2 R'", 'S1 alg intact');
});

check('sticker colours: every corner keeps its 12 stickers under AUF', () => {
  const palette = Core.PALETTES.anki;
  const faceColor = { U: palette.U, D: palette.D, F: palette.F, B: palette.B, R: palette.R, L: palette.L };
  CASES.forEach((c) => {
    const corner = { perm: c.cornerPerm, twist: c.cornerTwist };
    for (let auf = 0; auf < 4; auf += 1) {
      const rotated = Core.aufCorner(corner, auf);
      const cells = Core.caseCells(rotated, 'anki');
      ok(Object.keys(cells.u).length === 4, 'u cells');
      let sideCount = 0;
      ['F', 'R', 'B', 'L'].forEach((face) => { sideCount += Object.keys(cells.sides[face]).length; });
      eq(sideCount, 8, 'side cells');
      for (let i = 0; i < 4; i += 1) {
        const pos = Core.POS_ORDER[i];
        const piece = rotated.perm[i];
        const home = Core.FACE_ORDER[piece].map((face) => faceColor[face]).sort().join('|');
        const sideValues = Core.FACE_ORDER[pos].slice(1).map((face) => cells.sides[face][pos]).sort().join('|');
        eq([cells.u[pos], ...sideValues.split('|')].sort().join('|'), home, 'corner sticker set');
      }
    }
  });
});

check('net + iso layouts are geometrically complete', () => {
  CASES.forEach((c) => {
    const corner = { perm: c.cornerPerm, twist: c.cornerTwist };
    const net = Core.netCells(corner, 'anki');
    eq(net.cells.length, 9 + 4 * 3, 'net cells');
    eq(net.cells.filter((cell) => cell.kind === 'corner').length, 12, 'net corner stickers');
    net.cells.forEach((cell) => {
      ok(cell.x >= 0 && cell.x + cell.w <= 320, 'net x bounds');
      ok(cell.y >= 0 && cell.y + cell.h <= 320, 'net y bounds');
    });
    const iso = Core.isoCells(corner, 'anki');
    eq(iso.polys.length, 27, 'iso polys');
    eq(iso.polys.filter((poly) => poly.kind === 'corner').length, 8, 'iso corner stickers');
    ok(iso.outline.split(' ').length >= 6, 'iso outline');
  });
});

check('random AUF labels and rotation algebra', () => {
  eq([0, 1, 2, 3].map(Core.aufLabel), ['', "U'", 'U2', 'U'], 'auf labels');
  const corner = { perm: ['URF', 'UFL', 'ULB', 'UBR'], twist: [0, 1, 2, 0] };
  const once = Core.aufCorner(corner, 1);
  eq(once.perm, ['UBR', 'URF', 'UFL', 'ULB'], 'U rotation order');
  eq(once.twist, [0, 0, 1, 2], 'twist rotates with positions');
  eq(Core.aufCorner(corner, 4), { perm: corner.perm, twist: corner.twist }, 'U^4 identity');
  eq(Core.aufCorner(Core.aufCorner(corner, 3), 1), corner, 'U^3 then U = id');
});

// ---------------------------------------------------------------------------
console.log('questions + scheduler');
check('multiple-choice questions are well formed', () => {
  const store = Core.emptyStore();
  CASES.forEach((c) => { store.stats[c.id] = Object.assign(Core.emptyCaseStats(), { bucket: 'learning' }); });
  const rng = Core.seededRng(7);
  for (let i = 0; i < 500; i += 1) {
    const q = Core.makeQuestion(store, CASES, { rng, aufEnabled: true });
    ok(q, 'question');
    eq(q.options.length, 4, 'option count');
    eq(new Set(q.options).size, 4, 'unique options');
    ok(q.options.includes(q.caseId), 'includes correct');
    eq(q.options[q.correctIndex], q.caseId, 'correct index');
    ok(q.auf >= 0 && q.auf < 4, 'auf range');
  }
  const noAuf = Core.makeQuestion(store, CASES, { rng, aufEnabled: false });
  eq(noAuf.auf, 0, 'auf disabled');
  // distractors should prefer the same group when the group has >= 3 cases
  const tQuestion = Core.makeQuestion(store, CASES, { rng, caseId: 'CMLL-T1', aufEnabled: true });
  const sameGroup = tQuestion.options.filter((id) => CASE_BY_ID[id].group === 'T').length;
  ok(sameGroup >= 2, 'same-group distractor present');
});

check('scheduler weights wrong/slow cases higher and skips unseen', () => {
  const store = Core.emptyStore();
  store.stats['CMLL-T1'] = Object.assign(Core.emptyCaseStats(), { bucket: 'learning', attempts: 5, correct: 5, avgRecogMs: 900 });
  store.stats['CMLL-T2'] = Object.assign(Core.emptyCaseStats(), { bucket: 'learning', attempts: 5, correct: 1, avgRecogMs: 3200 });
  store.stats['CMLL-T3'] = Object.assign(Core.emptyCaseStats(), { bucket: 'mastered', attempts: 9, correct: 9, avgRecogMs: 700 });
  store.wrongPool['CMLL-T2'] = { count: 3, lastAt: Date.now() };
  ok(Core.caseWeight('CMLL-T2', store) > Core.caseWeight('CMLL-T1', store), 'wrong+slow heavier than normal');
  ok(Core.caseWeight('CMLL-T1', store) > Core.caseWeight('CMLL-T3', store), 'learning heavier than mastered');
  eq(Core.caseWeight('CMLL-T4', store), 0, 'unseen has zero weight');
  const picked = new Set();
  const rng = Core.seededRng(11);
  for (let i = 0; i < 400; i += 1) picked.add(Core.pickTrainCase(store, CASES, { rng }));
  ok(picked.size >= 2, 'picks vary');
  ok(!picked.has('CMLL-T4'), 'unseen never picked');
  ok(!Core.pickTrainCase(store, CASES, { rng, recent: ['CMLL-T1', 'CMLL-T2', 'CMLL-T3'] }), 'recent exclusion');
});

// ---------------------------------------------------------------------------
console.log('plan + sessions');
check('14 plan days cover all 42 cases exactly once', () => {
  eq(Core.PLAN_DAYS.length, 14, 'day count');
  const seen = new Set();
  Core.PLAN_DAYS.forEach((day) => {
    ok(day.learn.length >= 1 && day.learn.length <= 9, `day ${day.day} learn count`);
    day.learn.forEach((id) => {
      ok(CASE_BY_ID[id], `unknown case ${id}`);
      ok(!seen.has(id), `duplicate plan case ${id}`);
      seen.add(id);
    });
    ok(typeof day.titleKey === 'string' && day.titleKey.startsWith('plan.d'), 'title key');
  });
  eq(seen.size, 42, 'all cases scheduled');
  eq(Core.PLAN_DAYS[0].learn.length, 9, 'day 1 base set');
});

function simulatedStore(upToDay) {
  const store = Core.emptyStore();
  store.plan.startDate = '2026-11-01';
  for (let day = 1; day < upToDay; day += 1) {
    store.plan.completed.push(day);
    Core.PLAN_DAY_BY_NUM[day].learn.forEach((id) => {
      store.stats[id] = Object.assign(Core.emptyCaseStats(), { bucket: 'learning', attempts: 3, correct: 3 });
    });
  }
  return store;
}

check('session skeletons fit the budget and use valid blocks', () => {
  const validKinds = new Set(['warmup', 'learn', 'recognize', 'drill', 'test', 'solve', 'wrap']);
  [15, 20, 30].forEach((budget) => {
    for (let day = 1; day <= 14; day += 1) {
      const store = simulatedStore(day);
      const spec = Core.buildSession(store, { budgetMin: budget, quick: budget === 15 });
      eq(spec.dayNum, day, 'session day');
      const total = spec.blocks.reduce((acc, block) => acc + block.budgetMs, 0);
      eq(total, budget * 60000, `budget ${budget} day ${day}`);
      ok(spec.blocks[spec.blocks.length - 1].kind === 'wrap', 'wrap last');
      spec.blocks.forEach((block) => {
        ok(validKinds.has(block.kind), 'block kind');
        ok(block.budgetMs > 0, 'block budget');
        ok(!Number.isNaN(block.budgetMs), 'numeric budget');
      });
      if (spec.learnIds.length) ok(spec.blocks.some((block) => block.kind === 'learn'), 'learn block present');
    }
  });
});

check('session skeleton uses an execution drill and no legacy warm-up', () => {
  const store = Core.emptyStore();
  const spec = Core.buildSession(store, { budgetMin: 30 });
  ok(!spec.blocks.some((block) => block.kind === 'warmup'), 'no warm-up block');
  ok(spec.blocks.some((block) => block.kind === 'drill'), 'execution drill block present');
  eq(spec.blocks.reduce((acc, block) => acc + block.budgetMs, 0), 1800000, 'budget preserved');
});

// ---------------------------------------------------------------------------
console.log('statistics');
check('recordAttempt updates buckets, wrong pool, XP, history, today', () => {
  let store = Core.emptyStore();
  const now = Date.now();
  store = Core.recordAttempt(store, { caseId: 'CMLL-T1', correct: false, recogMs: 3000, auf: 1, mode: 'train', now });
  eq(store.stats['CMLL-T1'].bucket, 'learning', 'first attempt learning');
  eq(store.stats['CMLL-T1'].streak, 0, 'streak zero after wrong');
  eq(store.stats['CMLL-T1'].attempts, 1, 'attempts');
  ok(store.wrongPool['CMLL-T1'].count === 1, 'wrong pool entry');
  eq(store.history.length, 1, 'history');
  eq(store.days[Core.localDate(now)].questions, 1, 'today questions');
  eq(store.xp, 2, 'wrong xp');
  for (let i = 0; i < 3; i += 1) {
    store = Core.recordAttempt(store, { caseId: 'CMLL-T1', correct: true, recogMs: 900, auf: 0, mode: 'train', now });
  }
  eq(store.stats['CMLL-T1'].streak, 3, 'streak');
  ok(store.stats['CMLL-T1'].avgRecogMs < 3000, 'ema recog');
  eq(store.stats['CMLL-T1'].bucket, 'learning', 'same-day corrects do not reach mastered (needs two days)');
  eq(store.stats['CMLL-T1'].successDays.length, 1, 'one success day so far');
  eq(store.wrongPool['CMLL-T1'], undefined, 'wrong pool cleared');
  eq(store.agg.attempts, 4, 'aggregate attempts');
  ok(store.xp > 2, 'xp grows');
  let fast = Core.emptyStore();
  for (let i = 0; i < 3; i += 1) {
    fast = Core.recordAttempt(fast, { caseId: 'CMLL-T5', correct: true, recogMs: 900, auf: 0, mode: 'train', now });
  }
  eq(fast.stats['CMLL-T5'].bucket, 'learning', '3 fast corrects in one session are not mastery yet');
  fast = Core.recordAttempt(fast, { caseId: 'CMLL-T5', correct: true, recogMs: 850, auf: 0, mode: 'train', now: now + 86400000 });
  eq(fast.stats['CMLL-T5'].successDays.length, 2, 'two success days');
  eq(fast.stats['CMLL-T5'].bucket, 'mastered', 'mastered after fast corrects on two different days');

  // A slow correct answer keeps the case correct but resets the mastery streak.
  let slow = Core.emptyStore();
  for (let i = 0; i < 3; i += 1) {
    slow = Core.recordAttempt(slow, { caseId: 'CMLL-T6', correct: true, recogMs: 900, auf: 0, mode: 'train', now });
  }
  slow = Core.recordAttempt(slow, { caseId: 'CMLL-T6', correct: true, recogMs: 2600, auf: 0, mode: 'train', now });
  eq(slow.stats['CMLL-T6'].streak, 0, 'slow correct resets streak');
  eq(slow.stats['CMLL-T6'].lastSlow, true, 'slow flag recorded');
  eq(slow.stats['CMLL-T6'].correct, 4, 'slow answer still counts as correct');
  eq(slow.stats['CMLL-T6'].bucket, 'learning', 'slow correct cannot master');

  // Untimed Anki practice builds streak and records the day, but same-day reps alone cannot master.
  let untimed = Core.emptyStore();
  for (let i = 0; i < 3; i += 1) {
    untimed = Core.recordAttempt(untimed, { caseId: 'CMLL-T7', correct: true, recogMs: null, auf: 0, mode: 'anki', now });
  }
  eq(untimed.stats['CMLL-T7'].streak, 3, 'untimed correct adds streak');
  eq(untimed.stats['CMLL-T7'].lastSlow, false, 'untimed is not marked slow');
  eq(untimed.stats['CMLL-T7'].successDays.length, 1, 'untimed adds one success day on same day');
  eq(untimed.stats['CMLL-T7'].bucket, 'learning', 'same-day untimed practice alone does not reach mastered');
  untimed = Core.recordAttempt(untimed, { caseId: 'CMLL-T7', correct: true, recogMs: null, auf: 0, mode: 'anki', now: now + 86400000 });
  eq(untimed.stats['CMLL-T7'].bucket, 'mastered', 'untimed Anki practice reaches mastered on a second day');
});

check('recordLearn / recordExec / recordSolve', () => {
  let store = Core.emptyStore();
  store = Core.recordLearn(store, 'CMLL-T2', Date.now());
  eq(store.stats['CMLL-T2'].bucket, 'learning', 'learned bucket');
  ok(store.stats['CMLL-T2'].learnedAt, 'learnedAt');
  eq(store.xp, 40, 'learn xp');
  const xpAfter = store.xp;
  store = Core.recordLearn(store, 'CMLL-T2', Date.now());
  eq(store.xp, xpAfter, 'learning again is free');
  store = Core.recordExec(store, 'CMLL-T2', 1500, Date.now());
  store = Core.recordExec(store, 'CMLL-T2', 1000, Date.now());
  eq(store.stats['CMLL-T2'].bestExecMs, 1000, 'best exec');
  ok(store.stats['CMLL-T2'].avgExecMs < 1500, 'exec ema');
  store = Core.recordSolve(store, { totalMs: 62000, cmllMs: 14000, stuck: 'CMLL-L2' }, Date.now());
  eq(store.solves.length, 1, 'solve appended');
  eq(store.solves[0].totalMs, 62000, 'solve total');
  ok(Core.solveAverage(store, 5) === 62000, 'ao5');
});

check('finishSession marks days, partial sessions, xp and streak', () => {
  let store = Core.emptyStore();
  const day = new Date(2026, 10, 1, 10, 0).getTime();
  store = Core.recordAttempt(store, { caseId: 'CMLL-S1', correct: true, recogMs: 900, auf: 0, mode: 'session', now: day });
  let result = Core.finishSession(store, { dayNum: 1, budgetMs: 1800000, elapsedMs: 1600000 });
  eq(result.partial, false, 'full completion');
  eq(result.store.plan.completed, [1], 'day completed');
  eq(result.store.plan.current, 2, 'next plan day');
  ok(result.store.xp >= 100 + 8, 'completion xp');
  const streak = Core.computeStreak(result.store, day);
  eq(streak.current, 1, 'streak 1');
  let partialStore = Core.emptyStore();
  const partial = Core.finishSession(partialStore, { dayNum: 2, budgetMs: 1800000, elapsedMs: 300000 });
  eq(partial.partial, true, 'partial flagged');
  eq(partial.store.plan.partial, [2], 'partial day recorded');
  eq(partial.store.plan.completed, [], 'not completed');
});

check('streak counts consecutive days only', () => {
  let store = Core.emptyStore();
  const today = new Date(2026, 10, 10, 12, 0).getTime();
  for (let i = 0; i < 3; i += 1) {
    const ts = today - i * 86400000;
    store = Core.recordAttempt(store, { caseId: 'CMLL-S1', correct: true, recogMs: 1000, auf: 0, mode: 'train', now: ts });
  }
  const streak = Core.computeStreak(store, today);
  eq(streak.current, 3, '3-day streak');
  const afterGap = Core.computeStreak(store, today + 10 * 86400000);
  eq(afterGap.current, 0, 'gap breaks streak');
});

// ---------------------------------------------------------------------------
console.log('views, palettes, scramble setup');
check('preset and custom colour palettes derive from top + front colours', () => {
  eq(Core.paletteFromSettings({ palette: 'anki' }), Core.PALETTES.anki, 'anki preset');
  eq(Core.paletteFromSettings({ palette: 'standard' }), Core.PALETTES.standard, 'standard preset');
  const custom = Core.paletteFromSettings({ palette: 'custom', topColor: 'yellow', frontColor: 'blue' });
  eq(custom, Core.PALETTES.anki, 'custom yellow/blue equals the Anki deck palette');
  const whiteRed = Core.paletteFromSettings({ palette: 'custom', topColor: 'white', frontColor: 'red' });
  eq(whiteRed.U, Core.COLOR_HEX.white, 'custom top colour');
  eq(whiteRed.F, Core.COLOR_HEX.red, 'custom front colour');
  eq(whiteRed.D, Core.COLOR_HEX.yellow, 'opposite of top');
  eq(whiteRed.B, Core.COLOR_HEX.orange, 'opposite of front');
  eq(new Set([whiteRed.U, whiteRed.D, whiteRed.F, whiteRed.B, whiteRed.R, whiteRed.L]).size, 6, 'six distinct faces');
  eq(Core.customPalette('yellow', 'yellow'), null, 'same colour rejected');
  eq(Core.customPalette('yellow', 'white'), null, 'opposite colour rejected');
  ok(Core.paletteKey(Core.PALETTES.anki) !== Core.paletteKey(Core.PALETTES.standard), 'palette keys differ');
});

check('3D cube view: visible faces, stickers inside the viewBox', () => {
  CASES.slice(0, 12).forEach((c) => {
    const corner = { perm: c.cornerPerm, twist: c.cornerTwist };
    const layout = Core.cube3dLayout(corner, Core.PALETTES.anki, { yaw: -0.55, pitch: 0.5 });
    eq(layout.kind, 'cube3d', 'layout kind');
    eq(layout.baseFaces.length, 3, 'three visible faces from the default angle');
    eq(layout.stickers.length, 27, '9 stickers per visible face');
    eq(layout.stickers.filter((sticker) => sticker.unknown).length, 7, 'unknown stickers at CMLL stage');
    layout.stickers.forEach((sticker) => {
      sticker.points.split(' ').forEach((pair) => {
        const [x, y] = pair.split(',').map(Number);
        ok(x >= 0 && x <= 320 && y >= 0 && y <= 320, `sticker bounds ${c.id}`);
      });
    });
    for (const angle of [{ yaw: 0.9, pitch: 0.3 }, { yaw: 2.4, pitch: -0.4 }, { yaw: 0, pitch: 0 }, { yaw: -2.9, pitch: 1.1 }]) {
      const other = Core.cube3dLayout(corner, Core.PALETTES.anki, angle);
      ok(other.baseFaces.length >= 1 && other.baseFaces.length <= 3, 'culling keeps 1..3 faces');
      eq(other.stickers.length, other.baseFaces.length * 9, 'stickers match visible faces');
    }
  });
});

check('scramble setup: inverse algorithm reaches the case state', () => {
  const simplifyText = (text) => Core.tokensToString(Core.simplifyTokens(Core.parseAlg(text)));
  CASES.forEach((c) => {
    const inverse = Core.inverseAlg(c.alg);
    ok(inverse.length > 0, `${c.id} inverse`);
    eq(Core.inverseAlg(inverse), Core.tokensToString(Core.parseAlg(c.alg)), `${c.id} inverse round trip`);
    const scramble = Core.scrambleFor(c, 0);
    eq(scramble, simplifyText(inverse), `${c.id} plain scramble (simplified)`);
    // AUF suffix recreates the displayed state: U, U2, U' for k=1,2,3
    eq(Core.scrambleFor(c, 1), simplifyText(`${inverse} U`), `${c.id} auf 1`);
    eq(Core.scrambleFor(c, 2), simplifyText(`${inverse} U2`), `${c.id} auf 2`);
    eq(Core.scrambleFor(c, 3), simplifyText(`${inverse} U'`), `${c.id} auf 3`);
  });
  eq(Core.tokensToString(Core.parseAlg("R U2' R'")), "R U2 R'", '2-prime normalised');
  eq(Core.parseAlg('(R U R\' U\')').length, 4, 'parentheses ignored');
  eq(Core.parseAlg('r U M2 x y\' S').length, 6, 'wide, slice and rotation tokens');
});

check('scramble tokens are simplified (adjacent same-layer turns merged)', () => {
  const text = (input) => Core.tokensToString(Core.simplifyTokens(Core.parseAlg(input)));
  eq(text("M' M2"), 'M', 'M-prime + M2 = M');
  eq(text('U U2'), "U'", 'U + U2 = U-prime');
  eq(text("U U'"), '', 'U + U-prime cancels');
  eq(text('U2 U2'), '', 'U2 + U2 cancels');
  eq(text("R R' F"), 'F', 'R R-prime cancels');
  eq(text("M' M2 U2 M U U2 U U'"), "M U2 M U'", 'mixed slice sequence simplifies');
  eq(text('R U R\' U\''), "R U R' U'", 'unrelated moves stay untouched');
  eq(Core.simplifyAlgText("U U' M' M2"), 'M', 'simplifyAlgText cleans cached scramble strings');
});

check('scenario setup randomises the six LSE edges, not the corner case', () => {
  CASES.forEach((caseObj, caseIndex) => {
    const inverse = Core.inverseAlg(caseObj.alg);
    for (let auf = 0; auf < 4; auf += 1) {
      const result = Core.scrambleScenario(caseObj, auf, { rng: Core.seededRng(1000 + caseIndex * 7 + auf) });
      const bases = result.tokens.map((token) => token.base);
      const hasAdjacentSameBase = bases.some((base, index) => index > 0 && base === bases[index - 1]);
      ok(!hasAdjacentSameBase, `${caseObj.id} scramble is simplified (no adjacent same layer)`);
      eq(result.scramble, Core.tokensToString(result.tokens), `${caseObj.id} scramble matches its token list`);
      ok(result.suffix.length >= 5, `${caseObj.id} LSE suffix length`);
      ok(result.suffix.every((token) => token.base === 'U' || token.base === 'M'), `${caseObj.id} suffix only uses U/M`);
      eq(Core.uExponent(result.suffix), auf, `${caseObj.id} AUF ${auf} net U exponent matches the displayed state`);
      ok(result.tokens.length > result.suffix.length, `${caseObj.id} tokens include the inverse alg`);
    }
  });
  // deterministic per RNG seed, different across seeds
  const a = Core.scrambleScenario(CASES[0], 1, { rng: Core.seededRng(42) });
  const b = Core.scrambleScenario(CASES[0], 1, { rng: Core.seededRng(42) });
  const c = Core.scrambleScenario(CASES[0], 1, { rng: Core.seededRng(43) });
  eq(a.scramble, b.scramble, 'seeded scenarios are deterministic');
  ok(a.scramble !== c.scramble, 'different seeds give different scenarios');
  // fixed mode keeps the old canonical representative
  const fixed = Core.setupScramble(CASES[0], 2, { randomEdges: false });
  eq(fixed.scramble, Core.scrambleFor(CASES[0], 2), 'fixed setup representative (simplified)');
  eq(fixed.randomEdges, false, 'fixed mode flag');
  const random = Core.setupScramble(CASES[0], 2, { randomEdges: true, rng: Core.seededRng(7) });
  eq(random.randomEdges, true, 'random mode flag');
  eq(random.auf, 2, 'scenario keeps the requested AUF');
});

// ---------------------------------------------------------------------------
console.log('progress + persistence');
check('level thresholds grow monotonically', () => {
  let xp = 0;
  let previous = 0;
  for (let level = 1; level < 12; level += 1) {
    ok(Core.levelNeed(level) > previous, 'need grows');
    previous = Core.levelNeed(level);
    xp += Core.levelNeed(level);
    eq(Core.levelInfo(xp).level, level + 1, 'level reaches');
  }
  eq(Core.levelInfo(0).level, 1, 'zero xp');
  eq(Core.levelInfo(0).pct, 0, 'zero pct');
});

check('store sanitize repairs missing fields and rejects bad schema', () => {
  eq(Core.emptyStore().settings.auf, false, 'random AUF defaults to false');
  eq(Core.solveAlgWithAuf("R U R'", 0), "R U R'", 'solveAlgWithAuf k=0 keeps alg');
  eq(Core.solveAlgWithAuf("R U R'", 1), "U' R U R'", 'solveAlgWithAuf k=1 prepends pre-AUF');
  for (const c of CASES) {
    const chunks = Core.algChunks(c.alg);
    const flattened = chunks.reduce((acc, ch) => acc.concat(ch.tokens), []).join(' ');
    eq(flattened, c.alg.trim().replace(/\s+/g, ' '), `${c.id} algChunks preserves exact moves`);
  }
  const s4Chunks = Core.algChunks("R U R' U' R' F R F' R U R' U R U2 R'");
  eq(s4Chunks.map((ch) => ch.label), ['Sexy', 'Sledge', 'Sune'], 'S4 breaks into Sexy + Sledge + Sune');
  const legacyAuf = Core.sanitizeStore({ schema: 1, settings: { auf: true } });
  eq(legacyAuf.settings.auf, false, 'legacy pre-migration AUF resets to default false once');
  ok(legacyAuf.migrations && legacyAuf.migrations.aufDefaultOff, 'migration flag stamped');
  const explicitAuf = Core.sanitizeStore({ schema: 1, migrations: { aufDefaultOff: true }, settings: { auf: true } });
  eq(explicitAuf.settings.auf, true, 'explicit AUF true after migration is preserved');
  const repaired = Core.sanitizeStore({ schema: 1, stats: { 'CMLL-T1': { attempts: 2, correct: 1 } } });
  eq(repaired.stats['CMLL-T1'].bucket, 'unseen', 'fills defaults');
  eq(repaired.settings.budgetMin, 30, 'default settings');
  const rejected = Core.sanitizeStore({ schema: 99, xp: 1000 });
  eq(rejected.xp, 0, 'bad schema resets');
  const junk = Core.sanitizeStore('not-an-object');
  eq(junk.schema, Core.SCHEMA, 'junk resets');
});

check('export -> import round trip and active session persistence', () => {
  let store = Core.emptyStore();
  store = Core.recordAttempt(store, { caseId: 'CMLL-T1', correct: true, recogMs: 1200, auf: 2, mode: 'train', now: Date.now() });
  store.settings.palette = 'standard';
  const text = Core.exportStoreData(store);
  const result = Core.importStoreData(text);
  ok(result.ok, 'import ok');
  eq(result.store.stats['CMLL-T1'].attempts, 1, 'stats survive');
  eq(result.store.settings.palette, 'standard', 'settings survive');
  eq(Core.importStoreData('{broken').ok, false, 'bad json rejected');
  eq(Core.importStoreData(JSON.stringify({ schema: 3 })).ok, false, 'bad schema rejected');
  eq(Core.loadActive(), null, 'no active session');
  Core.saveActive({ v: 1, blocks: [{ kind: 'wrap' }], phase: 'running', elapsedMs: 1000 });
  const active = Core.loadActive();
  eq(active.phase, 'paused', 'running sessions load paused');
  Core.clearActive();
  eq(Core.loadActive(), null, 'cleared');
});

check('overview / groups / activity / plan progress shapes', () => {
  let store = Core.emptyStore();
  const now = new Date(2026, 10, 10, 12, 0).getTime();
  store.plan.startDate = '2026-11-01';
  store = Core.recordAttempt(store, { caseId: 'CMLL-S1', correct: true, recogMs: 900, auf: 0, mode: 'train', now });
  const ov = Core.overview(store, CASES, now);
  eq(ov.total, 42, 'total cases');
  eq(ov.attempts, 1, 'attempts');
  eq(ov.accuracy, 100, 'accuracy');
  eq(ov.learned, 1, 'learned');
  eq(ov.today.questions, 1, 'today questions');
  ok(ov.plan.calendar >= 10, 'calendar day');
  ok(ov.plan.behind >= 0, 'behind');
  const groups = Core.groupStats(store, CASES);
  eq(groups.length, 8, 'group stats count');
  eq(groups.find((group) => group.key === 'S').learned, 1, 'group learned');
  const activity = Core.activitySeries(store, now, 14);
  eq(activity.length, 14, 'activity days');
  eq(activity[13].questions, 1, 'today activity');
  eq(Core.activitySeries(store, now, 14).at(-1).date, Core.localDate(now), 'ends today');
});

check('planProgress advances with completed days', () => {
  const store = Core.emptyStore();
  store.plan.startDate = '2026-11-01';
  store.plan.completed = [1, 2, 3];
  const progress = Core.planProgress(store, new Date(2026, 10, 5, 12).getTime());
  eq(progress.day, 4, 'current day');
  eq(progress.completedCount, 3, 'completed count');
  eq(progress.calendar, 5, 'calendar day');
  eq(progress.behind, 1, 'behind one day');
});

check('recentWrong / recentAttempts / caseGrid helpers', () => {
  let store = Core.emptyStore();
  store = Core.recordAttempt(store, { caseId: 'CMLL-L2', correct: false, recogMs: 2600, auf: 1, mode: 'train', now: Date.now() });
  const wrong = Core.recentWrong(store, CASES, 5);
  eq(wrong.length, 1, 'wrong list');
  eq(wrong[0].id, 'CMLL-L2', 'wrong case');
  const recent = Core.recentAttempts(store, CASES, 5);
  eq(recent[0].attempt.correct, false, 'recent attempt');
  const grid = Core.caseGrid(store, CASES);
  eq(grid.length, 42, 'grid size');
  eq(grid.find((entry) => entry.case.id === 'CMLL-L2').status.bucket, 'learning', 'grid status');
});

check('smart spacing priority: overdue and weak cases outrank fresh ones', () => {
  const now = Date.now();
  let store = Core.emptyStore();
  store = Core.recordAttempt(store, { caseId: 'CMLL-T1', correct: true, recogMs: 800, mode: 'drill', now: now - 3600000 });
  store = Core.recordAttempt(store, { caseId: 'CMLL-T2', correct: true, recogMs: 800, mode: 'drill', now: now - 10 * 86400000 });
  store = Core.recordAttempt(store, { caseId: 'CMLL-T3', correct: false, recogMs: 2600, mode: 'drill', now: now - 86400000 });

  const fresh = Core.caseMemory(store, 'CMLL-T1', now);
  const overdue = Core.caseMemory(store, 'CMLL-T2', now);
  const weak = Core.caseMemory(store, 'CMLL-T3', now);
  ok(overdue.retrievability < fresh.retrievability, 'overdue case has lower retrievability');
  ok(overdue.priority > fresh.priority, 'overdue case outranks a just-practised case');
  ok(weak.priority > fresh.priority, 'wrong-pool case outranks a just-practised case');
  ok(overdue.due, 'overdue case is due');
  const unseen = Core.caseMemory(store, 'CMLL-S1', now);
  eq(unseen.bucket, 'unseen', 'unknown case is unseen');
  ok(unseen.priority > 0.3, 'new cases keep a meaningful priority');

  const picked = Core.pickSmartCase(store, CASES, { now, recent: [], rng: Core.seededRng(11) });
  ok(!!CASE_BY_ID[picked], 'smart pick returns a real case');
  store.settings.groups = ['H'];
  const pickedH = Core.pickSmartCase(store, CASES, { now, recent: [], rng: Core.seededRng(12) });
  eq(CASE_BY_ID[pickedH].group, 'H', 'smart pick respects the enabled group filter');
  store.settings.groups = ['O'];
  const oIds = CASES.filter((c) => c.group === 'O').map((c) => c.id);
  const pickedO = Core.pickSmartCase(store, CASES, { now, recent: [oIds[0]], rng: Core.seededRng(13) });
  eq(pickedO, oIds[1], 'smart pick skips recently seen cases when alternatives exist');
});

check('anki observe-and-solve mode reaches mastered across two days, tracks active time, and previews intervals', () => {
  const day1 = new Date(2026, 10, 1, 10, 0).getTime();
  const day2 = day1 + 86400000;
  let store = Core.emptyStore();
  // First encounter with formula shown (usedHint: true on unseen) schedules short consolidation
  store = Core.recordAttempt(store, {
    caseId: 'CMLL-S1', grade: 'good', usedHint: true, recogMs: null, execMs: null, activeMs: 12000, mode: 'anki', now: day1,
  });
  eq(store.stats['CMLL-S1'].bucket, 'learning', 'new learned moves to learning');
  eq(store.stats['CMLL-S1'].streak, 0, 'hinted new pass needs blind recall to build streak');
  eq(store.wrongPool['CMLL-S1'], undefined, 'new pass with formula is not marked wrong');
  ok(store.stats['CMLL-S1'].dueAt > day1 && store.stats['CMLL-S1'].dueAt <= day1 + 5 * 60000, 'short-term recheck scheduled');

  // Two blind Anki passes on day 1
  store = Core.recordAttempt(store, {
    caseId: 'CMLL-S1', grade: 'good', usedHint: false, recogMs: null, execMs: null, activeMs: 8000, mode: 'anki', now: day1 + 4 * 60000,
  });
  store = Core.recordAttempt(store, {
    caseId: 'CMLL-S1', grade: 'good', usedHint: false, recogMs: null, execMs: null, activeMs: 7000, mode: 'anki', now: day1 + 8 * 60000,
  });
  eq(store.stats['CMLL-S1'].streak, 2, 'blind Anki pass builds streak');
  eq(store.stats['CMLL-S1'].bucket, 'learning', 'same-day blind pass is not mastered yet');
  ok(store.days[Core.localDate(day1)].activeMs >= 27000, 'activeMs accumulated in Free Training');

  const previews = Core.previewGrades(store, 'CMLL-S1', day2);
  ok(previews.good > previews.hard && previews.hard > previews.wrong, 'preview intervals follow good > hard > wrong');

  // Third blind pass on day 2 masters it
  store = Core.recordAttempt(store, {
    caseId: 'CMLL-S1', grade: 'good', usedHint: false, recogMs: null, execMs: null, activeMs: 6000, mode: 'anki', now: day2,
  });
  eq(store.stats['CMLL-S1'].streak, 3, 'streak 3 across days');
  eq(store.stats['CMLL-S1'].successDays.length, 2, 'two distinct success days');
  eq(store.stats['CMLL-S1'].bucket, 'mastered', 'Anki mode promotes to mastered across two days');

  // Hard ('卡住') demotes from mastered without entering wrongPool; wrong enters wrongPool
  store = Core.recordAttempt(store, {
    caseId: 'CMLL-S1', grade: 'hard', usedHint: false, recogMs: null, execMs: null, activeMs: 9000, mode: 'anki', now: day2 + 60000,
  });
  eq(store.stats['CMLL-S1'].bucket, 'learning', 'hard demotes back to learning');
  eq(store.stats['CMLL-S1'].streak, 0, 'hard resets streak');
  eq(store.wrongPool['CMLL-S1'], undefined, 'hard alone does not pollute wrongPool');

  store = Core.recordAttempt(store, {
    caseId: 'CMLL-S1', grade: 'wrong', usedHint: false, recogMs: null, execMs: null, activeMs: 9000, mode: 'anki', now: day2 + 120000,
  });
  ok(store.wrongPool['CMLL-S1'] && store.wrongPool['CMLL-S1'].count === 1, 'wrong enters wrongPool');
});

check('adaptive scheduler auto-introduces new cases, respects cap, and prioritises reviews', () => {
  eq(Core.CURRICULUM_ORDER.length, 42, 'curriculum covers 42 cases');
  eq(new Set(Core.CURRICULUM_ORDER).size, 42, 'curriculum has no duplicates');

  const now = new Date(2026, 10, 5, 10, 0).getTime();
  let store = Core.emptyStore();
  store.settings.maxActiveLearn = 2;

  // Brand new user starts at CURRICULUM_ORDER[0] (CMLL-S1)
  const first = Core.pickAdaptiveCase(store, CASES, { now, recent: [], rng: Core.seededRng(1) });
  eq(first.caseId, 'CMLL-S1', 'starts with first 2-look base case');
  eq(first.reason, 'new', 'reason is new');

  // Learn S1 (fragile #1) -> introduces second unseen (aS1)
  store = Core.recordAttempt(store, { caseId: 'CMLL-S1', grade: 'good', usedHint: true, execMs: 1600, mode: 'exec', now });
  const second = Core.pickAdaptiveCase(store, CASES, { now: now + 10000, recent: ['CMLL-S1'], rng: Core.seededRng(2) });
  eq(second.caseId, 'CMLL-aS1', 'unlocks second base case while below cap');
  eq(second.reason, 'new', 'reason is new');

  // Learn aS1 (fragile #2 == cap) -> holds back new cases and consolidates fragile ones!
  store = Core.recordAttempt(store, { caseId: 'CMLL-aS1', grade: 'good', usedHint: true, execMs: 1600, mode: 'exec', now: now + 20000 });
  const third = Core.pickAdaptiveCase(store, CASES, { now: now + 30000, recent: ['CMLL-aS1'], rng: Core.seededRng(3) });
  eq(third.caseId, 'CMLL-S1', 'pauses new unlocks at cap and consolidates existing fragile case');
  ok(third.reason === 'consolidate' || third.reason === 'due', 'reason is consolidation/review');

  // Pass blind recall on S1 -> fragile drops from 2 to 1 (< cap) -> unlocks H1!
  store = Core.recordAttempt(store, { caseId: 'CMLL-S1', grade: 'good', usedHint: false, execMs: 1400, mode: 'exec', now: now + 40000 });
  const fourth = Core.pickAdaptiveCase(store, CASES, { now: now + 50000, recent: ['CMLL-S1'], rng: Core.seededRng(4) });
  eq(fourth.caseId, 'CMLL-H1', 'unlocks next unseen case once fragile load drops below cap');
  eq(fourth.reason, 'new', 'reason is new');

  // Advance clock 2 days -> overdue reviews preempt unseen cases!
  const later = now + 2 * 86400000;
  const reviewPick = Core.pickAdaptiveCase(store, CASES, { now: later, recent: [], rng: Core.seededRng(5) });
  ok(reviewPick.reason === 'due' || reviewPick.reason === 'relearn', 'overdue review takes priority over new cases');
  ok(reviewPick.caseId === 'CMLL-S1' || reviewPick.caseId === 'CMLL-aS1', 'picks overdue learned case');

  // Group filtering works in adaptive queue too
  store.settings.groups = ['Pi'];
  const piPick = Core.pickAdaptiveCase(store, CASES, { now: later, recent: [], rng: Core.seededRng(6) });
  eq(CASE_BY_ID[piPick.caseId].group, 'Pi', 'adaptive picker respects enabled group filter');

  // markCaseKnown & resetCaseProgress & dueInterval
  store.settings.groups = Core.GROUP_ORDER.slice();
  store = Core.markCaseKnown(store, 'CMLL-Pi2', later);
  eq(store.stats['CMLL-Pi2'].bucket, 'learning', 'markCaseKnown promotes unseen to learning');
  ok(store.stats['CMLL-Pi2'].dueAt > later, 'markCaseKnown schedules future review');
  eq(Core.dueInterval(later + 2 * 86400000, later).unit, 'day', 'dueInterval formats days');
  eq(Core.dueInterval(later - 1000, later).unit, 'now', 'dueInterval detects overdue');
  store = Core.resetCaseProgress(store, 'CMLL-Pi2');
  eq(store.stats['CMLL-Pi2'], undefined, 'resetCaseProgress removes case stats');
});

// ---------------------------------------------------------------------------
console.log('custom algorithm sets');

check('facelet simulator: orders, inverse round trips, strict parsing and layouts', () => {
  const solved = Core.solvedFacelets();
  eq(solved.length, 54, '54 stickers');
  eq(solved.slice(0, 9), 'UUUUUUUUU', 'U face solved');
  eq(solved.slice(45), 'BBBBBBBBB', 'B face solved');
  const apply = (alg) => Core.applyAlgToFacelets(solved, alg);
  eq(apply("R R'"), solved, "R R' identity");
  eq(apply('U U U U'), solved, 'U^4 identity');
  eq(apply('M M M M'), solved, 'M^4 identity');
  eq(apply('x x x x'), solved, 'x^4 identity');
  eq(apply(Array(6).fill("R U R' U'").join(' ')), solved, 'sexy move order 6');
  ["R U R' U'", "r U r' U'", "M' U M U'", "Rw Uw' F2 D' L B2", "F R U R' U' F'"].forEach((alg) => {
    const facelets = Core.customFaceletsForAlg(alg);
    ok(typeof facelets === 'string' && facelets.length === 54, 'case facelets: ' + alg);
    ok(!Core.isUniformFacelets(facelets), 'non-trivial case: ' + alg);
    eq(Core.applyAlgToFacelets(facelets, alg), solved, 'alg solves inverse case: ' + alg);
    const parsed = Core.parseAlgStrict(alg);
    ok(parsed.ok, 'strict parse: ' + alg);
    ok(parsed.tokens.length > 0, 'tokens: ' + alg);
  });
  const rw = Core.parseAlgStrict("Rw2 U2' y'");
  ok(rw.ok, 'wide + double-prime + rotation accepted');
  eq(rw.alg, "r2 U2 y'", 'wide normalized to lowercase');
  eq(Core.parseAlgStrict('').error.code, 'empty-alg', 'empty alg rejected');
  const bad = Core.parseAlgStrict('R Q');
  eq(bad.ok, false, 'bad token rejected');
  eq(bad.error.code, 'invalid-token', 'bad token code');
  eq(bad.error.token, 'Q', 'bad token value');
  eq(bad.error.tokenIndex, 1, 'bad token position');
  eq(Core.parseAlgStrict('R3').ok, false, 'R3 rejected');
  eq(Core.parseAlgStrict('Rw2').tokens[0].base, 'r', 'Rw parsed as r');
  eq(Core.parseAlgStrict('Rw2').alg, 'r2', 'Rw2 normalized to r2');
  ok(Core.isUniformFacelets(Core.customFaceletsForAlg('x')), 'whole-cube rotation is trivial');
  ok(Core.isUniformFacelets(Core.customFaceletsForAlg("R R'")), 'cancelling alg is trivial');
  ok(Core.isUniformFacelets(Core.customFaceletsForAlg('x y z')), 'rotation combo is trivial');
  eq(Core.customFaceletsForAlg('R Q'), null, 'invalid alg gives no facelets');

  const facelets = Core.customFaceletsForAlg("R U R' U'");
  const d3 = Core.faceletCaseView(facelets, '3d', 'anki', { yaw: -0.55, pitch: 0.5 });
  eq(d3.kind, 'cube3d', 'facelet 3d layout kind');
  eq(d3.stickers.length, 27, '27 visible stickers in 3D');
  eq(d3.baseFaces.length, 3, '3 base faces in 3D');
  const net = Core.faceletCaseView(facelets, 'net', 'anki', {});
  eq(net.kind, 'facelet-net', 'facelet net layout kind');
  eq(net.cells.length, 54, '54 net cells');
  ok(net.cells.every((cell) => typeof cell.fill === 'string' && cell.fill.indexOf('rgb') === 0 || cell.fill.indexOf('#') === 0), 'every net cell has a colour');
});

check('custom list parser: text + JSON formats, validation, errors and template', () => {
  const text = [
    '# name: CFOP OLL',
    '# description: test set',
    "OLL 21 | R U2 R' U' R U R' U' R U' R' | OLL",
    "OLL 22\tF R U R' U' F'",
    "PLL 1: R U R' F' R U R' U' R' F R2 U' R'",
    'bad | R Q | OLL',
    "OLL 21 | R U R' U' | OLL",
    'not a valid row',
  ].join('\n');
  const res = Core.parseCustomAlgList(text, {});
  eq(res.ok, true, 'text result ok');
  eq(res.format, 'text', 'text format');
  eq(res.name, 'CFOP OLL', 'directive name');
  eq(res.description, 'test set', 'directive description');
  eq(res.validCount, 3, '3 valid cases');
  eq(res.cases.map((c) => c.name), ['OLL 21', 'OLL 22', 'PLL 1'], 'case order');
  eq(res.cases[0].group, 'OLL', 'explicit group');
  eq(res.cases[1].group, 'CFOP OLL', 'default group falls back to set name');
  eq(res.cases[2].group, 'CFOP OLL', 'default group for colon row');
  eq(res.cases[0].alg, "R U2 R' U' R U R' U' R U' R'", 'alg normalized');
  ok(res.errors.some((e) => e.line === 6 && e.code === 'invalid-token' && e.token === 'Q'), 'bad token reported with line');
  ok(res.errors.some((e) => e.line === 7 && e.code === 'duplicate-name'), 'duplicate name reported');
  ok(res.errors.some((e) => e.line === 8 && e.code === 'bad-line'), 'bad line reported');
  eq(res.invalidCount, 3, 'error count');
  eq(res.errors[0].fatal, undefined, 'row errors are not fatal');

  const zh = Core.parseCustomAlgList('# 名称：中文集\n# 描述：说明\n# 分组：OLL\nA | R U\nB | F R', {});
  eq(zh.ok, true, 'Chinese directives ok');
  eq(zh.name, '中文集', 'Chinese directive name');
  eq(zh.description, '说明', 'Chinese directive description');
  eq(zh.cases[0].group, 'OLL', 'Chinese directive group');
  eq(zh.cases[1].group, 'OLL', 'Chinese directive default group');

  const override = Core.parseCustomAlgList('# name: Original\nA | R U', { name: 'Override' });
  eq(override.name, 'Override', 'explicit name overrides content');
  eq(override.cases[0].group, 'Override', 'override name is default group');
  const byFile = Core.parseCustomAlgList('A | R U', { fileName: 'my-algs.txt' });
  eq(byFile.ok, true, 'filename fallback ok');
  eq(byFile.name, 'my-algs', 'filename fallback name');
  eq(byFile.cases[0].group, 'my-algs', 'filename fallback group');
  const noName = Core.parseCustomAlgList('A | R U', {});
  eq(noName.ok, false, 'missing name blocked');
  ok(noName.fatal, 'missing name is fatal');
  ok(noName.errors.some((e) => e.code === 'missing-set-name'), 'missing-set-name reported');
  eq(Core.parseCustomAlgList('   ', {}).errors[0].code, 'empty-input', 'empty input error');
  eq(Core.parseCustomAlgList('# name: Only comments\n# description: none', {}).errors[0].code, 'no-cases', 'no-cases reported');
  const trivial = Core.parseCustomAlgList("# name: Triv\nX | R R'", {});
  eq(trivial.ok, false, 'trivial alg blocked');
  ok(trivial.errors.some((e) => e.code === 'trivial-alg'), 'trivial-alg error');
  const dupAlg = Core.parseCustomAlgList('# name: D\nA | R U\nB | R U', {});
  eq(dupAlg.ok, true, 'duplicate alg is only a warning');
  ok(dupAlg.warnings.some((w) => w.code === 'duplicate-alg' && w.other === 'A'), 'duplicate-alg warning');

  const json = JSON.stringify({
    name: 'My PLL',
    description: 'json set',
    cases: [
      { name: 'Aa', alg: "R U R' F' R U R' U' R' F R2 U' R'", group: 'PLL' },
      ['Ab', "F R U R' U' F'"],
      { title: 'T', formula: "R U2 R' U' R U' R'", category: 'OLL' },
      { name: 'Bad', algorithm: 'R Q' },
      { name: 'Aa', alg: 'R U' },
    ],
  });
  const jr = Core.parseCustomAlgList(json, {});
  eq(jr.ok, true, 'JSON result ok');
  eq(jr.format, 'json', 'JSON format');
  eq(jr.name, 'My PLL', 'JSON name');
  eq(jr.description, 'json set', 'JSON description');
  eq(jr.validCount, 3, 'JSON valid count');
  eq(jr.cases.map((c) => c.name), ['Aa', 'Ab', 'T'], 'JSON names and aliases');
  eq(jr.cases[0].group, 'PLL', 'JSON explicit group');
  eq(jr.cases[1].group, 'My PLL', 'JSON default group');
  eq(jr.cases[2].group, 'OLL', 'JSON category alias');
  ok(jr.errors.some((e) => e.index === 4 && e.code === 'invalid-token'), 'JSON bad alg index');
  ok(jr.errors.some((e) => e.index === 5 && e.code === 'duplicate-name'), 'JSON duplicate name index');

  eq(Core.parseCustomAlgList('{ bad', {}).errors[0].code, 'bad-json', 'bad JSON error');
  eq(Core.parseCustomAlgList('{"name":"x"}', {}).errors[0].code, 'missing-cases', 'missing cases error');
  const arr = Core.parseCustomAlgList(JSON.stringify([{ name: 'X', alg: 'R U' }]), { fileName: 'arr.json' });
  eq(arr.ok, true, 'top-level array accepted');
  eq(arr.name, 'arr', 'array fallback name from filename');

  const tpl = Core.parseCustomAlgList(Core.customAlgTemplate(), {});
  eq(tpl.ok, true, 'template parses');
  eq(tpl.name, '我的公式集', 'template set name');
  eq(tpl.validCount, 2, 'template has 2 cases');
});

check('custom sets: import, priority, exact scramble, persistence, replace and remove', () => {
  const parsed = Core.parseCustomAlgList([
    '# name: OLL Set',
    "OLL 21 | R U2 R' U' R U R' U' R U' R' | OLL",
    "OLL 22 | F R U R' U' F' | OLL",
    "PLL 1 | R U R' F' R U R' U' R' F R2 U' R' | PLL",
  ].join('\n'), {});
  const store0 = Core.emptyStore();
  const res = Core.importCustomSet(store0, parsed);
  ok(res.ok, 'import ok');
  eq(res.replaced, false, 'new set');
  eq(res.total, 3, 'imported 3');
  eq(res.set.id, 'oll-set', 'slugged set id');
  eq(res.set.cases.length, 3, 'stored cases');
  ok(res.set.cases.every((c) => c.id.indexOf('custom:oll-set:') === 0 && c.facelets.length === 54), 'case ids and facelets');
  eq(res.store.customSets.length, 1, 'store has custom set');
  eq(store0.customSets.length, 0, 'import does not mutate input store');

  const all = Core.collectCases(res.store, CASES);
  eq(all.length, 45, '42 built-in + 3 custom');
  eq(all.filter((c) => c.custom).length, 3, 'custom case count');
  const first = all.find((c) => c.id === res.set.cases[0].id);
  const second = all.find((c) => c.id === res.set.cases[1].id);
  ok(Core.isCaseEnabled(res.store, first), 'custom case enabled by default');

  const sum = Core.adaptiveQueueSummary(res.store, all, 1000);
  eq(sum.total, 45, 'summary counts custom cases');
  eq(sum.nextLearnId, first.id, 'custom set queued before built-in curriculum');
  eq(sum.unseen, 45, 'all unseen');
  const pick = Core.pickAdaptiveCase(res.store, all, { now: 1000, recent: [], rng: Core.seededRng(1) });
  eq(pick.caseId, first.id, 'adaptive picker prioritises custom new case');
  eq(pick.reason, 'new', 'reason new');
  const q = Core.makeQuestion(res.store, all, { caseId: first.id, choices: true, optionCount: 4, aufEnabled: true, rng: Core.seededRng(2) });
  eq(q.auf, 0, 'custom question ignores random AUF');
  eq(q.options.length, 4, '4 options');
  eq(q.options[q.correctIndex], first.id, 'correct option present');
  const sc = Core.setupScramble(first, 3, { randomEdges: true });
  eq(sc.auf, 0, 'custom scramble ignores AUF');
  eq(sc.randomEdges, false, 'custom scramble has no random edges');
  eq(sc.scramble, Core.inverseAlg(first.alg), 'custom scramble is exact inverse alg');
  const human = Core.setupScramble(CASE_BY_ID['CMLL-S1'], 2, { randomEdges: false });
  eq(human.auf, 2, 'built-in AUF unchanged');
  eq(human.randomEdges, false, 'built-in fixed setup unchanged');

  // A custom group named "T" must not inflate built-in T statistics.
  const collide = Core.parseCustomAlgList('# name: Collide\nX | R U | T', {});
  const withCollide = Core.importCustomSet(res.store, collide).store;
  const tStats = Core.groupStats(withCollide, Core.collectCases(withCollide, CASES)).find((g) => g.key === 'T');
  eq(tStats.total, 6, 'built-in group stats ignore custom cases');

  let toggled = Core.setCustomSetEnabled(res.store, 'oll-set', false);
  eq(Core.isCaseEnabled(toggled, first), false, 'disabled custom case excluded');
  eq(Core.adaptiveQueueSummary(toggled, all, 1000).total, 42, 'disabled set leaves only built-in cases');
  toggled = Core.setCustomSetEnabled(toggled, 'oll-set', true);
  eq(Core.isCaseEnabled(toggled, first), true, 're-enabled custom case included');

  // Attempts on custom cases use the same FSRS / wrong-pool machinery.
  let tried = Core.recordAttempt(toggled, { caseId: first.id, grade: 'good', usedHint: true, recogMs: null, activeMs: 5000, mode: 'exec', now: 2000 });
  tried = Core.recordAttempt(tried, { caseId: first.id, grade: 'wrong', usedHint: false, recogMs: 1200, activeMs: 5000, mode: 'train', now: 3000 });
  tried = Core.recordAttempt(tried, { caseId: second.id, grade: 'good', usedHint: true, recogMs: null, activeMs: 5000, mode: 'exec', now: 4000 });
  let summary = Core.customSetSummaries(tried)[0];
  eq(summary.total, 3, 'summary total');
  eq(summary.learned, 2, 'summary learned');
  eq(summary.attempts, 3, 'summary attempts');
  eq(summary.accuracy, 67, 'summary accuracy');
  eq(summary.wrong, 1, 'summary wrong pool count');
  ok(summary.due >= 1, 'summary due count');

  // Re-import by the same name: deterministic ids keep progress; dropped cases are cleaned.
  const keptBefore = tried.customSets[0];
  let disabled = Core.setCustomSetEnabled(tried, 'oll-set', false);
  const parsed2 = Core.parseCustomAlgList([
    '# name: OLL Set',
    '# description: updated',
    "OLL 21 | R U2 R' U' R U R' U' R U' R' | OLL",
    "PLL 1 | R U R' F' R U R' U' R' F R2 U' R' | PLL",
    "NEW | R U R' U' | NEW",
  ].join('\n'), {});
  const imp2 = Core.importCustomSet(disabled, parsed2);
  ok(imp2.ok, 're-import ok');
  eq(imp2.replaced, true, 'replaced existing set');
  eq(imp2.set.id, 'oll-set', 'set id stable');
  eq(imp2.set.description, 'updated', 'description updated');
  eq(imp2.set.enabled, false, 'disabled state preserved on replace');
  eq(imp2.set.createdAt, keptBefore.createdAt, 'createdAt preserved on replace');
  eq(imp2.set.cases.length, 3, 'new case count');
  ok(imp2.store.stats[first.id], 'kept case stats survive re-import');
  eq(imp2.store.stats[second.id], undefined, 'removed case stats cleaned up');
  eq(imp2.store.wrongPool[first.id] && imp2.store.wrongPool[first.id].count, 1, 'wrong pool survives kept case');
  eq(imp2.store.customSets.length, 1, 'still one custom set');
  eq(disabled.customSets[0].enabled, false, 'setCustomSetEnabled does not mutate source');

  // Export format round-trips through the importer.
  const exported = JSON.parse(Core.exportCustomSetJson(imp2.set));
  eq(exported.name, 'OLL Set', 'export name');
  eq(exported.cases.length, 3, 'export case count');
  ok(!('facelets' in exported.cases[0]), 'export omits internal facelets');
  const reparsed = Core.parseCustomAlgList(JSON.stringify(exported), {});
  ok(reparsed.ok && reparsed.validCount === 3, 'exported JSON parses again');

  // Backup round trip keeps custom sets; older backups without customSets still load.
  const backup = Core.exportStoreData(imp2.store);
  const restored = Core.importStoreData(backup);
  ok(restored.ok, 'backup restores');
  eq(restored.store.customSets.length, 1, 'restored custom set');
  eq(restored.store.customSets[0].cases.length, 3, 'restored cases');
  eq(restored.store.customSets[0].cases[0].facelets.length, 54, 'restored facelets');
  const legacy = JSON.parse(backup);
  delete legacy.data.customSets;
  legacy.data.settings.groups = [];
  const migrated = Core.sanitizeStore(legacy.data);
  eq(migrated.customSets, [], 'legacy store gets empty customSets');
  eq(migrated.settings.groups, [], 'empty built-in group list is preserved');

  const repaired = Core.sanitizeCustomSets([{ id: 'my-set', name: 'Repaired', cases: [{ id: 'custom:my-set:x', name: 'X', alg: 'R U' }] }]);
  eq(repaired.length, 1, 'sanitize custom sets');
  eq(repaired[0].id, 'my-set', 'sanitized set id');
  eq(repaired[0].cases[0].id, 'custom:my-set:x', 'sanitized case id');
  eq(repaired[0].cases[0].facelets.length, 54, 'sanitize recomputes facelets');

  // Removing a set clears its stats but not built-in progress or the source store.
  let withProgress = Core.recordAttempt(imp2.store, { caseId: first.id, grade: 'wrong', usedHint: false, recogMs: 900, activeMs: 5000, mode: 'train', now: 5000 });
  withProgress = Core.recordAttempt(withProgress, { caseId: 'CMLL-S1', grade: 'wrong', usedHint: false, recogMs: 900, activeMs: 5000, mode: 'train', now: 5000 });
  const stopped = Core.removeCustomSet(withProgress, 'oll-set');
  eq(stopped.customSets.length, 0, 'set removed');
  eq(stopped.stats[first.id], undefined, 'custom stats removed');
  eq(stopped.wrongPool[first.id], undefined, 'custom wrong entry removed');
  ok(stopped.stats['CMLL-S1'], 'built-in stats untouched');
  eq(withProgress.customSets.length, 1, 'removeCustomSet does not mutate input');
});

check('storage key rename: legacy store + active session migrate once and old backups import', () => {
  memory.clear();
  const legacy = Core.emptyStore();
  legacy.xp = 123;
  legacy.createdAt = 111;
  legacy.stats['CMLL-S1'] = Object.assign(Core.emptyCaseStats(), { attempts: 2, correct: 1, bucket: 'learning', streak: 0 });
  const parsedCustom = Core.parseCustomAlgList('# name: Legacy Set\nX | R U', {});
  const source = Core.importCustomSet(legacy, parsedCustom).store;
  memory.set(Core.LEGACY_STORE_KEY, JSON.stringify(source));
  ok(!memory.has(Core.STORE_KEY), 'new store key starts empty');
  const loaded = Core.loadStore();
  eq(loaded.xp, 123, 'legacy XP preserved');
  eq(loaded.createdAt, 111, 'legacy createdAt preserved');
  eq(loaded.stats['CMLL-S1'].attempts, 2, 'legacy stats preserved');
  eq(loaded.customSets.length, 1, 'legacy custom sets preserved');
  ok(memory.has(Core.STORE_KEY), 'new store key written');
  ok(!memory.has(Core.LEGACY_STORE_KEY), 'legacy store key removed after copy');
  eq(JSON.parse(memory.get(Core.STORE_KEY)).xp, 123, 'new key carries the data');

  loaded.xp = 456;
  ok(Core.saveStore(loaded), 'saveStore writes the new key');
  eq(Core.loadStore().xp, 456, 'new key takes precedence after save');
  eq(JSON.parse(Core.exportStoreData(loaded)).app, 'dsh-rubiks-cube', 'export uses the new app id');
  const oldBackup = JSON.parse(Core.exportStoreData(loaded));
  oldBackup.app = 'dsh-cmll-trainer';
  ok(Core.importStoreData(JSON.stringify(oldBackup)).ok, 'legacy backup app name still imports');

  memory.set(Core.LEGACY_ACTIVE_KEY, JSON.stringify({ v: 1, blocks: [{ kind: 'wrap' }], phase: 'running', elapsedMs: 42 }));
  const active = Core.loadActive();
  eq(active.phase, 'paused', 'legacy active session migrates and pauses');
  eq(JSON.parse(memory.get(Core.ACTIVE_KEY)).elapsedMs, 42, 'new active key written');
  ok(!memory.has(Core.LEGACY_ACTIVE_KEY), 'legacy active key removed');
  Core.clearActive();
  eq(Core.loadActive(), null, 'active session cleared under new key');

  memory.clear();
  memory.set(Core.LEGACY_STORE_KEY, JSON.stringify(source));
  memory.set(Core.STORE_KEY, '{broken');
  eq(Core.loadStore().xp, 123, 'corrupt new key falls back to the legacy key');
  ok(JSON.parse(memory.get(Core.STORE_KEY)).xp === 123, 'fallback repairs the current key');
  memory.set(Core.STORE_KEY, '{broken');
  memory.set(Core.LEGACY_STORE_KEY, '{broken');
  eq(Core.loadStore().xp, 0, 'corrupt new + legacy keys -> empty store');
  memory.clear();
});

// ---------------------------------------------------------------------------
console.log('');
if (failures.length) {
  console.error(`FAIL: ${failures.length}/${checks} checks failed`);
  failures.forEach((failure) => console.error(`  - ${failure.name}: ${failure.error.stack.split('\n').slice(0, 3).join(' ')}`));
  process.exit(1);
}
console.log(`PASS: ${checks}/${checks} checks passed (${assertions} assertions, ${CASES.length} cases)`);
