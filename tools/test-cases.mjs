#!/usr/bin/env node
/**
 * test-cases.mjs — assertions over the generated CMLL module.
 *
 * Verifies src/cases.generated.js against the two
 * read-only snapshots (sources/algset/roux-algset.json, sources/validation/signatures.json) and
 * independently recomputes every case state with the cube engine in gen-cases.mjs.
 *
 * Usage (from repo root, plain Node, no npm install / no network):
 *   node tools/test-cases.mjs
 *
 * Prints one PASS/FAIL line per check group and a final summary; exits non-zero
 * if any assertion fails.
 */

import { readFileSync } from 'node:fs';

import {
  ALG_SET_VERSION,
  CASES,
  CASE_BY_ID,
} from '../src/cases.generated.js';

import {
  ALGSET_PATH,
  CORNER_HOMES,
  EXPECTED_GROUP_COUNTS,
  GROUP_ORDER,
  OUT_PATH,
  SIGNATURES_PATH,
  TOTAL_CASES,
  U_POS,
  algStr,
  analyzeBlocks,
  applyMove,
  compactCanon16,
  computeAlgSetVersion,
  enumerateCmllOrbits,
  freshCube,
  invertTokens,
  isSolved,
  loadSources,
  parseAlg,
  patternClass,
  runEngineSelfTest,
  stripLeadingAuf,
  uCornerSignature,
} from './gen-cases.mjs';

const arrEq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const fmt = (v) => JSON.stringify(v);

// ---------------------------------------------------------------------------
// Tiny assertion harness: each check() prints one [PASS]/[FAIL] line.
// ---------------------------------------------------------------------------

const results = [];

function check(label, fn) {
  const fails = [];
  let total = 0;
  const expect = (ok, message) => {
    total += 1;
    if (!ok) fails.push(message ?? 'assertion failed');
  };
  try {
    fn(expect);
  } catch (err) {
    total += 1;
    fails.push(`threw: ${err && err.message ? err.message : err}`);
  }
  if (total === 0) {
    total = 1;
    fails.push('check produced no assertions');
  }
  results.push({ label, total, fails });
}

function printResult(res) {
  const ok = res.fails.length === 0;
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${res.label}: ${res.total - res.fails.length}/${res.total}`);
  for (const f of res.fails.slice(0, 10)) console.log(`         - ${f}`);
  if (res.fails.length > 10) console.log(`         ... and ${res.fails.length - 10} more`);
}

// ---------------------------------------------------------------------------
// Local cube helpers (thin wrappers over the imported engine primitives)
// ---------------------------------------------------------------------------

function applyAlgTokens(cube, tokens) {
  for (const tok of tokens) {
    if (tok.turns === 2) applyMove(cube, tok.base, 2);
    else if (tok.prime) applyMove(cube, tok.base, 3);
    else applyMove(cube, tok.base, 1);
  }
  return cube;
}

const posEqual = (a, b) => a[0] === b[0] && a[1] === b[1] && a[2] === b[2];

function matrixIsIdentity(m) {
  return (
    m[0][0] === 1 && m[0][1] === 0 && m[0][2] === 0 &&
    m[1][0] === 0 && m[1][1] === 1 && m[1][2] === 0 &&
    m[2][0] === 0 && m[2][1] === 0 && m[2][2] === 1
  );
}

/** Case state C = inverse(pure alg) applied to a solved cube. */
function caseStateForCase(c) {
  const pure = stripLeadingAuf(parseAlg(c.alg).tokens).tokens;
  const cube = freshCube();
  applyAlgTokens(cube, invertTokens(pure));
  return cube;
}

const canonicalSignature = (compact) => {
  const key = compactCanon16(compact).key;
  return `twist=<${key[0].join(',')}>|perm=<${key[1].join(',')}>`;
};

// ---------------------------------------------------------------------------
// Load read-only sources
// ---------------------------------------------------------------------------

let sources;
try {
  sources = loadSources();
} catch (err) {
  console.error(`FAIL: cannot load sources: ${err && err.message ? err.message : err}`);
  process.exit(1);
}
const { algsetRaw, algset, signatures } = sources;
const { version: expectedVersion, hash: expectedHash, date: expectedDate } = computeAlgSetVersion(
  algsetRaw,
  algset,
);
const cmllSet = (algset.sets || []).find((s) => s.id === 'cmll');
const sourceCases = (cmllSet && cmllSet.cases) || [];
const sourceById = new Map(sourceCases.map((c) => [c.id, c]));
const sigById = new Map((signatures.cases || []).map((c) => [c.id, c]));
const groupConsensus = signatures.groupConsensus || {};

console.log('== CMLL 训练场 — case data tests ==');
console.log(`module    : ${OUT_PATH}`);
console.log(`algset    : ${ALGSET_PATH}`);
console.log(`signatures: ${SIGNATURES_PATH}`);
console.log(`ALG_SET_VERSION: ${ALG_SET_VERSION}`);
console.log('');

// ---------------------------------------------------------------------------
// 1. Module contract
// ---------------------------------------------------------------------------

check('module exports: CASES (42) / CASE_BY_ID / ALG_SET_VERSION', (expect) => {
  expect(Array.isArray(CASES), `CASES is not an array: ${typeof CASES}`);
  expect(CASES.length === TOTAL_CASES, `CASES length ${CASES.length} != ${TOTAL_CASES}`);
  expect(CASE_BY_ID !== null && typeof CASE_BY_ID === 'object', 'CASE_BY_ID missing/not an object');
  expect(Object.keys(CASE_BY_ID).length === TOTAL_CASES, `CASE_BY_ID has ${Object.keys(CASE_BY_ID).length} keys`);
  expect(
    CASES.every((c) => CASE_BY_ID[c.id] === c),
    'CASE_BY_ID entries are not the same objects as CASES entries',
  );
  expect(typeof ALG_SET_VERSION === 'string' && ALG_SET_VERSION.length > 0, 'ALG_SET_VERSION empty');
});

// ---------------------------------------------------------------------------
// 2. Field schema (documented contract)
// ---------------------------------------------------------------------------

check('case fields: id/name/group/alg/auf/fullAlg/steps/cornerPerm/cornerTwist/signature', (expect) => {
  const groupLetters = new Set(GROUP_ORDER);
  const uCornerNames = new Set(U_POS);
  const signatureRe =
    /^twist=<[0-2],[0-2],[0-2],[0-2]>\|perm=<(URF|UFL|ULB|UBR)(,(URF|UFL|ULB|UBR)){3}>$/;
  for (const c of CASES) {
    const where = c && c.id ? c.id : '<no id>';
    expect(typeof c.id === 'string' && /^CMLL-[A-Za-z]+[0-9]+$/.test(c.id), `${where}: bad id ${fmt(c.id)}`);
    expect(typeof c.name === 'string' && c.id === `CMLL-${c.name}`, `${where}: name ${fmt(c.name)} != id`);
    expect(groupLetters.has(c.group), `${where}: unknown group ${fmt(c.group)}`);
    expect(typeof c.alg === 'string' && c.alg.length > 0, `${where}: bad alg`);
    expect(c.auf === null || ['U', "U'", 'U2'].includes(c.auf), `${where}: bad auf ${fmt(c.auf)}`);
    expect(typeof c.fullAlg === 'string' && c.fullAlg.length > 0, `${where}: bad fullAlg`);
    expect(Number.isInteger(c.steps) && c.steps > 0, `${where}: bad steps ${fmt(c.steps)}`);
    expect(
      Array.isArray(c.cornerPerm) &&
        c.cornerPerm.length === 4 &&
        c.cornerPerm.every((p) => uCornerNames.has(p)) &&
        new Set(c.cornerPerm).size === 4,
      `${where}: bad cornerPerm ${fmt(c.cornerPerm)}`,
    );
    expect(
      Array.isArray(c.cornerTwist) &&
        c.cornerTwist.length === 4 &&
        c.cornerTwist.every((t) => Number.isInteger(t) && t >= 0 && t <= 2),
      `${where}: bad cornerTwist ${fmt(c.cornerTwist)}`,
    );
    expect(typeof c.signature === 'string' && signatureRe.test(c.signature), `${where}: bad signature ${fmt(c.signature)}`);
  }
});

// ---------------------------------------------------------------------------
// 3. Exact agreement with algset source
// ---------------------------------------------------------------------------

check('matches algset/roux-algset.json: id/name/set/alg/auf/fullAlg', (expect) => {
  expect(sourceCases.length === TOTAL_CASES, `algset cmll case count ${sourceCases.length} != ${TOTAL_CASES}`);
  expect(
    CASES.length === sourceCases.length && CASES.every((c) => sourceById.has(c.id)),
    'generated ids and algset ids differ',
  );
  for (const c of CASES) {
    const src = sourceById.get(c.id);
    if (!src) {
      expect(false, `${c.id}: missing from algset`);
      continue;
    }
    expect(c.name === src.name, `${c.id}: name ${fmt(c.name)} != ${fmt(src.name)}`);
    expect(c.group === src.set, `${c.id}: group ${fmt(c.group)} != ${fmt(src.set)}`);
    expect(c.alg === src.alg, `${c.id}: alg ${fmt(c.alg)} != ${fmt(src.alg)}`);
    expect(c.auf === (src.auf ?? null), `${c.id}: auf ${fmt(c.auf)} != ${fmt(src.auf ?? null)}`);
    expect(c.fullAlg === src.fullAlg, `${c.id}: fullAlg ${fmt(c.fullAlg)} != ${fmt(src.fullAlg)}`);
  }
});

// ---------------------------------------------------------------------------
// 4. Exact agreement with validation/signatures.json (v2 reference)
// ---------------------------------------------------------------------------

check('matches validation/signatures.json: caseState + steps/auf/pureAlg/canonical', (expect) => {
  expect(signatures.schemaVersion === 2, `signatures schemaVersion ${fmt(signatures.schemaVersion)} != 2`);
  expect((signatures.cases || []).length === TOTAL_CASES, 'signatures.json does not contain 42 cases');
  for (const c of CASES) {
    const sig = sigById.get(c.id);
    if (!sig) {
      expect(false, `${c.id}: missing from signatures.json`);
      continue;
    }
    expect(c.name === sig.name, `${c.id}: name != signatures.json`);
    expect(c.group === sig.set, `${c.id}: set != signatures.json`);
    expect(
      arrEq(c.cornerPerm, sig.caseState.cornerPerm),
      `${c.id}: cornerPerm ${fmt(c.cornerPerm)} != ${fmt(sig.caseState.cornerPerm)}`,
    );
    expect(
      arrEq(c.cornerTwist, sig.caseState.cornerTwist),
      `${c.id}: cornerTwist ${fmt(c.cornerTwist)} != ${fmt(sig.caseState.cornerTwist)}`,
    );
    expect(c.steps === sig.steps, `${c.id}: steps ${c.steps} != ${sig.steps}`);
    const full = parseAlg(c.fullAlg);
    const stripped = stripLeadingAuf(full.tokens);
    expect(
      stripped.count === sig.leadingAufSteps,
      `${c.id}: leadingAufSteps ${stripped.count} != ${sig.leadingAufSteps}`,
    );
    expect(
      algStr(stripped.tokens) === sig.pureAlg,
      `${c.id}: pureAlg ${fmt(algStr(stripped.tokens))} != ${fmt(sig.pureAlg)}`,
    );
    const canon = compactCanon16({ perm: c.cornerPerm, twist: c.cornerTwist });
    expect(arrEq(canon.key[0], sig.canonical.cornerTwist), `${c.id}: canonical twist != signatures.json`);
    expect(arrEq(canon.key[1], sig.canonical.cornerPerm), `${c.id}: canonical perm != signatures.json`);
  }
});

// ---------------------------------------------------------------------------
// 5. Independent engine recompute from the generated alg strings
// ---------------------------------------------------------------------------

check('engine recompute: inverse(pure alg) yields cornerPerm/cornerTwist/signature', (expect) => {
  for (const c of CASES) {
    const parsed = parseAlg(c.alg);
    expect(parsed.bad.length === 0, `${c.id}: unparsable tokens ${parsed.bad.join(' ')}`);
    const cube = caseStateForCase(c);
    const { pieces, twists } = uCornerSignature(cube);
    expect(arrEq(pieces, c.cornerPerm), `${c.id}: recomputed cornerPerm ${fmt(pieces)} != ${fmt(c.cornerPerm)}`);
    expect(
      arrEq(twists, c.cornerTwist),
      `${c.id}: recomputed cornerTwist ${fmt(twists)} != ${fmt(c.cornerTwist)}`,
    );
    expect(
      canonicalSignature({ perm: pieces, twist: twists }) === c.signature,
      `${c.id}: recomputed signature != ${fmt(c.signature)}`,
    );
  }
});

// ---------------------------------------------------------------------------
// 6. Forward self-check: pure alg on the case state solves the cube
// ---------------------------------------------------------------------------

check('forward self-check: case state + forward pure alg = solved (all 8 corners)', (expect) => {
  for (const c of CASES) {
    const pure = stripLeadingAuf(parseAlg(c.alg).tokens).tokens;
    const cube = caseStateForCase(c);
    applyAlgTokens(cube, pure);
    const cornerBad = [];
    for (const [name, home] of Object.entries(CORNER_HOMES)) {
      const slot = cube.corners[name];
      if (!posEqual(slot.pos, home) || !matrixIsIdentity(slot.m)) cornerBad.push(name);
    }
    expect(cornerBad.length === 0, `${c.id}: corners not solved after forward alg: ${fmt(cornerBad)}`);
    expect(isSolved(cube), `${c.id}: cube not fully solved after forward alg`);
  }
});

// ---------------------------------------------------------------------------
// 7. Roux fixed blocks + centers preserved in the case state
// ---------------------------------------------------------------------------

check('execution drill setup: solved -> inverse(alg) + U^k -> AUF + alg = solved', (expect) => {
  const uToken = (n) => {
    if (n === 0) return null;
    if (n === 2) return { base: 'U', turns: 2, prime: false };
    return { base: 'U', turns: 1, prime: n === 3 };
  };
  CASES.forEach((c) => {
    const pure = stripLeadingAuf(parseAlg(c.alg).tokens).tokens;
    for (let k = 0; k < 4; k += 1) {
      const cube = freshCube();
      // Drill setup exactly as core.scrambleFor builds it: inverse alg, then U^k.
      applyAlgTokens(cube, invertTokens(pure));
      const suffix = uToken(k);
      if (suffix) applyAlgTokens(cube, [suffix]);
      expect(!isSolved(cube), `${c.id} k=${k}: setup position is not solved`);
      // Then the athlete applies the AUF shown by the trainer, followed by the alg.
      const undo = uToken((4 - k) % 4);
      if (undo) applyAlgTokens(cube, [undo]);
      applyAlgTokens(cube, pure);
      expect(isSolved(cube), `${c.id} k=${k}: AUF + alg returns the whole cube to solved`);
    }
  });
});

check('Roux fixed blocks: D corners + DR/DL/FR/FL/BR/BL + centers solved in case state', (expect) => {
  for (const c of CASES) {
    const blocks = analyzeBlocks(caseStateForCase(c));
    expect(
      blocks.rouxOk,
      `${c.id}: broken blocks (D corners=${fmt(blocks.rouxBadCorners)}, bridge edges=${fmt(
        blocks.rouxBadEdges,
      )}, centers=${fmt(blocks.badCenters)})`,
    );
  }
});

// ---------------------------------------------------------------------------
// 8. Group / orientation class / counts
// ---------------------------------------------------------------------------

check('group letter == twist cyclic class == groupConsensus; counts O2 T6 U6 L6 S6 aS6 H4 Pi6', (expect) => {
  for (const c of CASES) {
    const cls = patternClass(c.cornerTwist);
    expect(cls === c.group, `${c.id}: twist class ${fmt(cls)} != group ${fmt(c.group)}`);
    const cons = groupConsensus[c.group];
    expect(Boolean(cons), `${c.id}: no groupConsensus for ${fmt(c.group)}`);
    if (cons) {
      expect((cons.cases || []).includes(c.id), `${c.id}: not listed in groupConsensus[${c.group}].cases`);
      expect(cons.patternClass === c.group, `${c.id}: groupConsensus class ${fmt(cons.patternClass)} != ${fmt(c.group)}`);
      const canon = compactCanon16({ perm: c.cornerPerm, twist: c.cornerTwist });
      expect(
        arrEq(canon.key[0], cons.cornerTwist),
        `${c.id}: canonical twist ${fmt(canon.key[0])} != groupConsensus ${fmt(cons.cornerTwist)}`,
      );
    }
  }
  for (const g of GROUP_ORDER) {
    const n = CASES.filter((c) => c.group === g).length;
    expect(n === EXPECTED_GROUP_COUNTS[g], `group ${g}: count ${n} != ${EXPECTED_GROUP_COUNTS[g]}`);
  }
  expect(CASES.length === TOTAL_CASES, `total ${CASES.length} != ${TOTAL_CASES}`);
});

// ---------------------------------------------------------------------------
// 9. Distinctness modulo U-layer conjugation
// ---------------------------------------------------------------------------

check('case states distinct modulo U-layer conjugation', (expect) => {
  const seen = new Map();
  for (const c of CASES) {
    expect(!seen.has(c.signature), `${c.id}: duplicate of ${seen.get(c.signature)} (${c.signature})`);
    seen.set(c.signature, c.id);
  }
});

// ---------------------------------------------------------------------------
// 10. Full orbit enumeration / coverage
// ---------------------------------------------------------------------------

check('CMLL orbit enumeration: 43 = 42 real + 1 solved; deck covers 42/42', (expect) => {
  const { catalog, solvedKey, realKeys } = enumerateCmllOrbits();
  const deckKeys = new Set(CASES.map((c) => c.signature));
  expect(catalog.size === 43, `total orbits ${catalog.size} != 43`);
  expect(realKeys.size === TOTAL_CASES, `real case orbits ${realKeys.size} != 42`);
  expect(deckKeys.size === TOTAL_CASES, `distinct deck orbits ${deckKeys.size} != 42`);
  expect(!deckKeys.has(solvedKey), 'deck contains the solved/AUF-only orbit');
  const missing = [...realKeys].filter((k) => !deckKeys.has(k));
  const extra = [...deckKeys].filter((k) => !realKeys.has(k));
  expect(missing.length === 0, `missing orbits: ${fmt(missing)}`);
  expect(extra.length === 0, `extra orbits: ${fmt(extra)}`);
});

// ---------------------------------------------------------------------------
// 11. Deterministic order: group O,T,U,L,S,aS,H,Pi then name
// ---------------------------------------------------------------------------

check('case order: group order O,T,U,L,S,aS,H,Pi then name', (expect) => {
  const expected = CASES.slice().sort((a, b) => {
    const ga = GROUP_ORDER.indexOf(a.group);
    const gb = GROUP_ORDER.indexOf(b.group);
    if (ga !== gb) return ga - gb;
    return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
  });
  for (let i = 0; i < CASES.length; i += 1) {
    expect(CASES[i].id === expected[i].id, `index ${i}: ${CASES[i].id} != expected ${expected[i].id}`);
  }
});

// ---------------------------------------------------------------------------
// 12. ALG_SET_VERSION provenance
// ---------------------------------------------------------------------------

check('ALG_SET_VERSION = sha256(algset)[0..12] + algset date', (expect) => {
  expect(/^[0-9a-f]{12}-\d{4}-\d{2}-\d{2}$/.test(ALG_SET_VERSION), `bad format: ${fmt(ALG_SET_VERSION)}`);
  expect(ALG_SET_VERSION === expectedVersion, `${fmt(ALG_SET_VERSION)} != recomputed ${fmt(expectedVersion)}`);
  expect(ALG_SET_VERSION.startsWith(expectedHash), `hash part != ${expectedHash}`);
  expect(ALG_SET_VERSION.endsWith(expectedDate), `date part != ${expectedDate}`);
});

// ---------------------------------------------------------------------------
// 13. Generated-file header contract (do-not-edit, sources, --check command)
// ---------------------------------------------------------------------------

check('generated file header: do-not-edit notice, sources, --check command', (expect) => {
  const text = readFileSync(OUT_PATH, 'utf8');
  expect(/DO NOT EDIT BY HAND/.test(text), 'missing "DO NOT EDIT BY HAND" notice');
  expect(/algset\/roux-algset\.json/.test(text), 'missing algset source path');
  expect(/validation\/signatures\.json/.test(text), 'missing signatures reference');
  expect(/gen-cases\.mjs --check/.test(text), 'missing --check command');
  expect(/gen-cases\.mjs/.test(text), 'missing generator path');
});

// ---------------------------------------------------------------------------
// 14. Cube engine self-test (invariants of the ported model)
// ---------------------------------------------------------------------------

check('cube engine selftest (ported validate_algs.py invariants)', (expect) => {
  const engine = runEngineSelfTest();
  expect(
    engine.ok,
    `${engine.failures.length}/${engine.total} engine checks failed: ${fmt(engine.failures.slice(0, 8))}`,
  );
});

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------

console.log('');
let totalAssertions = 0;
let failedChecks = 0;
let totalChecks = 0;
for (const res of results) {
  printResult(res);
  totalChecks += 1;
  totalAssertions += res.total;
  if (res.fails.length) failedChecks += 1;
}
console.log('');
if (failedChecks === 0) {
  console.log(`PASS: ${totalChecks}/${totalChecks} checks passed (${totalAssertions} assertions, ${CASES.length} cases)`);
  process.exitCode = 0;
} else {
  console.log(`FAIL: ${failedChecks}/${totalChecks} checks failed (${totalAssertions} assertions)`);
  process.exitCode = 1;
}
