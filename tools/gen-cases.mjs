#!/usr/bin/env node
/**
 * gen-cases.mjs — offline data pipeline for the DSH "CMLL 训练场" trainer.
 *
 * Reads (read-only):
 *   sources/algset/roux-algset.json        42 CMLL cases (id, name, set, alg, auf, fullAlg)
 *   sources/validation/signatures.json     v2 reference signatures (caseState + groupConsensus)
 *
 * Writes:
 *   src/cases.generated.js   (deterministic ESM module)
 *
 * The embedded 3x3 cube engine is a deliberate port of validation/validate_algs.py
 * (sections "基础几何/线性代数", CORNER_HOMES, CORNER_FACE_ORDER, MOVES, apply_move,
 * corner_twist, u_corner_signature, parse_alg, apply_alg). Matrix conventions must
 * not be "improved": the case state is C = inverse(pure alg) applied to solved, and
 * C's U-layer corner signature is compared verbatim with validation/signatures.json.
 *
 * Usage (from repo root, no npm install / no network):
 *   node tools/gen-cases.mjs           # regenerate
 *   node tools/gen-cases.mjs --check   # verify + staleness
 *
 * No dependencies beyond Node built-ins.
 */

import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// ============================================================================
// 0. Paths / reference constants
// ============================================================================

const HERE = dirname(fileURLToPath(import.meta.url));

/** Repo root. All source paths are resolved from the script location, not cwd. */
export const ROOT = resolve(HERE, '..');
export const ALGSET_PATH = join(ROOT, 'sources', 'algset', 'roux-algset.json');
export const SIGNATURES_PATH = join(ROOT, 'sources', 'validation', 'signatures.json');
export const OUT_PATH = resolve(HERE, '..', 'src', 'cases.generated.js');

export const GROUP_ORDER = ['O', 'T', 'U', 'L', 'S', 'aS', 'H', 'Pi'];
export const EXPECTED_GROUP_COUNTS = { O: 2, T: 6, U: 6, L: 6, S: 6, aS: 6, H: 4, Pi: 6 };
export const TOTAL_CASES = 42;
export const U_POS = ['URF', 'UFL', 'ULB', 'UBR'];

// ============================================================================
// 1. Basic geometry / linear algebra  (port of validate_algs.py §1)
// ============================================================================

export const I3 = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];

/** 3x3 integer matrix product A·B. */
export function matMul(A, B) {
  const out = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ];
  for (let i = 0; i < 3; i += 1) {
    for (let j = 0; j < 3; j += 1) {
      out[i][j] = A[i][0] * B[0][j] + A[i][1] * B[1][j] + A[i][2] * B[2][j];
    }
  }
  return out;
}

/** 3x3 integer matrix times 3-vector. */
export function matVec(A, v) {
  return [
    A[0][0] * v[0] + A[0][1] * v[1] + A[0][2] * v[2],
    A[1][0] * v[0] + A[1][1] * v[1] + A[1][2] * v[2],
    A[2][0] * v[0] + A[2][1] * v[1] + A[2][2] * v[2],
  ];
}

/** Rotation about +x axis by sign*90° (right-hand rule). */
function rx(sign) {
  return sign > 0
    ? [
        [1, 0, 0],
        [0, 0, -1],
        [0, 1, 0],
      ] // (x,y,z)->(x,-z,y)
    : [
        [1, 0, 0],
        [0, 0, 1],
        [0, -1, 0],
      ]; // (x,y,z)->(x,z,-y)
}

/** Rotation about +y axis by sign*90°. */
function ry(sign) {
  return sign > 0
    ? [
        [0, 0, 1],
        [0, 1, 0],
        [-1, 0, 0],
      ] // (x,y,z)->(z,y,-x)
    : [
        [0, 0, -1],
        [0, 1, 0],
        [1, 0, 0],
      ]; // (x,y,z)->(-z,y,x)
}

/** Rotation about +z axis by sign*90°. */
function rz(sign) {
  return sign > 0
    ? [
        [0, -1, 0],
        [1, 0, 0],
        [0, 0, 1],
      ] // (x,y,z)->(-y,x,z)
    : [
        [0, 1, 0],
        [-1, 0, 0],
        [0, 0, 1],
      ]; // (x,y,z)->(y,-x,z)
}

// ---- pieces and home positions -------------------------------------------
// x in {-1,0,1} (L / slice / R), y (D / slice / U), z (B / slice / F).

export const CORNER_HOMES = {
  URF: [1, 1, 1],
  UFL: [-1, 1, 1],
  ULB: [-1, 1, -1],
  UBR: [1, 1, -1],
  DFR: [1, -1, 1],
  DLF: [-1, -1, 1],
  DBL: [-1, -1, -1],
  DRB: [1, -1, -1],
};

export const EDGE_HOMES = {
  UR: [1, 1, 0],
  UF: [0, 1, 1],
  UL: [-1, 1, 0],
  UB: [0, 1, -1],
  DR: [1, -1, 0],
  DF: [0, -1, 1],
  DL: [-1, -1, 0],
  DB: [0, -1, -1],
  FR: [1, 0, 1],
  FL: [-1, 0, 1],
  BL: [-1, 0, -1],
  BR: [1, 0, -1],
};

export const CENTER_HOMES = {
  U: [0, 1, 0],
  D: [0, -1, 0],
  F: [0, 0, 1],
  B: [0, 0, -1],
  R: [1, 0, 0],
  L: [-1, 0, 0],
};

export const CORNER_NAMES = Object.keys(CORNER_HOMES);
export const EDGE_NAMES = Object.keys(EDGE_HOMES);
export const CENTER_NAMES = Object.keys(CENTER_HOMES);
export const D_CORNERS = ['DFR', 'DLF', 'DBL', 'DRB'];
export const D_EDGES = ['DR', 'DL', 'DF', 'DB'];
export const F2L_EDGES = ['FR', 'FL', 'BR', 'BL'];
export const ROUX_FIXED_CORNERS = D_CORNERS.slice();
export const ROUX_FIXED_EDGES = ['DR', 'DL', 'FR', 'FL', 'BR', 'BL'];

/** Face -> outward normal. */
export const FACE_DIRS = {
  U: [0, 1, 0],
  D: [0, -1, 0],
  R: [1, 0, 0],
  L: [-1, 0, 0],
  F: [0, 0, 1],
  B: [0, 0, -1],
};

/**
 * Per-corner face ordering (Kociemba corner-orientation convention):
 * twist = index of the face currently pointed at by that corner's U/D sticker.
 * Key property: a U-layer turn only cyclically shifts the twist tuple, it never
 * swaps 1/2, which is what makes cross-AUF comparison valid.
 */
export const CORNER_FACE_ORDER = {
  URF: ['U', 'R', 'F'],
  UFL: ['U', 'F', 'L'],
  ULB: ['U', 'L', 'B'],
  UBR: ['U', 'B', 'R'],
  DFR: ['D', 'F', 'R'],
  DLF: ['D', 'L', 'F'],
  DBL: ['D', 'B', 'L'],
  DRB: ['D', 'R', 'B'],
};

const posKey = (p) => `${p[0]},${p[1]},${p[2]}`;
export const CORNER_POS_NAME = Object.fromEntries(
  Object.entries(CORNER_HOMES).map(([name, pos]) => [posKey(pos), name]),
);
export const EDGE_POS_NAME = Object.fromEntries(
  Object.entries(EDGE_HOMES).map(([name, pos]) => [posKey(pos), name]),
);

export function posEq(a, b) {
  return a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
}

export function matEq(A, B) {
  for (let i = 0; i < 3; i += 1) {
    for (let j = 0; j < 3; j += 1) {
      if (A[i][j] !== B[i][j]) return false;
    }
  }
  return true;
}

const all = () => true;

/**
 * Move table, ported 1:1 from validate_algs.py MOVES.
 * layer predicate is evaluated on the piece position tuple (x, y, z).
 */
export const MOVES = {
  // R = clockwise looking at the R face => rotate about +x by -90° (F->U)
  R: { matrix: rx(-1), inLayer: (p) => p[0] === 1 },
  L: { matrix: rx(+1), inLayer: (p) => p[0] === -1 },
  U: { matrix: ry(-1), inLayer: (p) => p[1] === 1 },
  D: { matrix: ry(+1), inLayer: (p) => p[1] === -1 },
  F: { matrix: rz(-1), inLayer: (p) => p[2] === 1 },
  B: { matrix: rz(+1), inLayer: (p) => p[2] === -1 },
  // wide moves = outer layer + adjacent slice, same direction as outer layer
  r: { matrix: rx(-1), inLayer: (p) => p[0] >= 0 },
  l: { matrix: rx(+1), inLayer: (p) => p[0] <= 0 },
  u: { matrix: ry(-1), inLayer: (p) => p[1] >= 0 },
  d: { matrix: ry(+1), inLayer: (p) => p[1] <= 0 },
  f: { matrix: rz(-1), inLayer: (p) => p[2] >= 0 },
  b: { matrix: rz(+1), inLayer: (p) => p[2] <= 0 },
  // slice moves: M follows L, E follows D, S follows F
  M: { matrix: rx(+1), inLayer: (p) => p[0] === 0 },
  E: { matrix: ry(+1), inLayer: (p) => p[1] === 0 },
  S: { matrix: rz(-1), inLayer: (p) => p[2] === 0 },
  // whole-cube rotations follow the corresponding outer layer
  x: { matrix: rx(-1), inLayer: all },
  y: { matrix: ry(-1), inLayer: all },
  z: { matrix: rz(-1), inLayer: all },
};

export const MOVE_BASES = Object.keys(MOVES); // R L U D F B r l u d f b M E S x y z

/** Sanity: exact same base-move vocabulary as validate_algs.py MOVE_BASES. */
const PYTHON_MOVE_BASES = 'RLUDFBrludfbMESxyz';

// ============================================================================
// 2. Cube state and moves  (port of validate_algs.py §2)
// ============================================================================

/** Solved cube: every piece at home with identity orientation; centers record position only. */
export function freshCube() {
  const corners = {};
  for (const [name, home] of Object.entries(CORNER_HOMES)) {
    corners[name] = { pos: home.slice(), m: I3.map((row) => row.slice()) };
  }
  const edges = {};
  for (const [name, home] of Object.entries(EDGE_HOMES)) {
    edges[name] = { pos: home.slice(), m: I3.map((row) => row.slice()) };
  }
  const centers = {};
  for (const [name, home] of Object.entries(CENTER_HOMES)) centers[name] = home.slice();
  return { corners, edges, centers };
}

export function copyCube(cube) {
  const corners = {};
  for (const [name, slot] of Object.entries(cube.corners)) {
    corners[name] = { pos: slot.pos.slice(), m: slot.m.map((row) => row.slice()) };
  }
  const edges = {};
  for (const [name, slot] of Object.entries(cube.edges)) {
    edges[name] = { pos: slot.pos.slice(), m: slot.m.map((row) => row.slice()) };
  }
  const centers = {};
  for (const [name, pos] of Object.entries(cube.centers)) centers[name] = pos.slice();
  return { corners, edges, centers };
}

/**
 * Apply `move` `times` quarter turns (times may be 1/2/3; four turns cycle).
 * Mutates and returns the cube.
 */
export function applyMove(cube, move, times = 1) {
  const def = MOVES[move];
  if (!def) throw new Error(`unknown move ${JSON.stringify(move)}`);
  for (let t = 0; t < times; t += 1) {
    for (const group of [cube.corners, cube.edges]) {
      for (const piece of Object.keys(group)) {
        const slot = group[piece];
        if (def.inLayer(slot.pos)) {
          slot.pos = matVec(def.matrix, slot.pos);
          slot.m = matMul(def.matrix, slot.m);
        }
      }
    }
    for (const name of Object.keys(cube.centers)) {
      if (def.inLayer(cube.centers[name])) {
        cube.centers[name] = matVec(def.matrix, cube.centers[name]);
      }
    }
  }
  return cube;
}

// ---- parsing (port of parse_alg) -----------------------------------------

const TOKEN_RE = /^([RLUDFBrludfbMESxyz])(2?)('?)$/;

/**
 * Parse an alg string into tokens [{base, turns, prime}].
 * - parentheses are only grouping and are dropped;
 * - ASCII and Unicode apostrophes accepted;
 * - "R2'" / "U2'" normalized to R2 / U2 (180° direction is irrelevant);
 * - unsupported 4x4 notation (2R2', 2U2 …) is collected in `bad`.
 */
export function parseAlg(text) {
  const cleaned = String(text ?? '')
    .replace(/\u2019/g, "'")
    .replace(/\u2018/g, "'")
    .replace(/\(/g, ' ')
    .replace(/\)/g, ' ');
  const tokens = [];
  const bad = [];
  for (const raw of cleaned.split(/\s+/)) {
    if (!raw) continue;
    const tok = raw.trim().replace(/^[,;]+/, '').replace(/[,;]+$/, '');
    if (!tok) continue;
    const m = TOKEN_RE.exec(tok);
    if (!m) {
      bad.push(raw);
      continue;
    }
    const [, base, two, prime] = m;
    if (two) tokens.push({ base, turns: 2, prime: false });
    else tokens.push({ base, turns: 1, prime: Boolean(prime) });
  }
  return { tokens, bad };
}

export function tokStr(tok) {
  if (tok.turns === 2) return `${tok.base}2`;
  return tok.base + (tok.prime ? "'" : '');
}

export function algStr(tokens) {
  return tokens.map(tokStr).join(' ');
}

export function applyAlg(cube, tokens) {
  for (const tok of tokens) {
    if (!MOVES[tok.base]) throw new Error(`unknown move ${JSON.stringify(tok.base)}`);
    if (tok.turns === 2) applyMove(cube, tok.base, 2);
    else if (tok.prime) applyMove(cube, tok.base, 3);
    else applyMove(cube, tok.base, 1);
  }
  return cube;
}

/** Reverse order and flip primes (180° turns stay 180°). */
export function invertTokens(tokens) {
  const out = [];
  for (let i = tokens.length - 1; i >= 0; i -= 1) {
    const { base, turns, prime } = tokens[i];
    if (turns === 2) out.push({ base, turns: 2, prime: false });
    else out.push({ base, turns: 1, prime: !prime });
  }
  return out;
}

/** Strip leading U turns (AUF). Returns {tokens, count}. */
export function stripLeadingAuf(tokens) {
  let i = 0;
  while (i < tokens.length && tokens[i].base === 'U') i += 1;
  return { tokens: tokens.slice(i), count: i };
}

// ---- state predicates -----------------------------------------------------

export function isSolved(cube) {
  for (const name of CORNER_NAMES) {
    if (!posEq(cube.corners[name].pos, CORNER_HOMES[name])) return false;
    if (!matEq(cube.corners[name].m, I3)) return false;
  }
  for (const name of EDGE_NAMES) {
    if (!posEq(cube.edges[name].pos, EDGE_HOMES[name])) return false;
    if (!matEq(cube.edges[name].m, I3)) return false;
  }
  for (const name of CENTER_NAMES) {
    if (!posEq(cube.centers[name], CENTER_HOMES[name])) return false;
  }
  return true;
}

/** Name of the corner currently occupying `targetPos` (or null). */
export function cornerAtPosition(cube, targetPos) {
  for (const name of CORNER_NAMES) {
    if (posEq(cube.corners[name].pos, targetPos)) return name;
  }
  return null;
}

/**
 * Corner twist (Kociemba convention): index in CORNER_FACE_ORDER[pos] of the
 * face currently pointed at by that corner's U/D-colour sticker.
 * 0 = oriented; 1/2 = the two adjacent side faces.
 */
export function cornerTwist(cube, piece) {
  const home = CORNER_HOMES[piece];
  const { pos, m } = cube.corners[piece];
  const ref = [0, home[1] > 0 ? 1 : -1, 0]; // home direction of this piece's U/D sticker
  const d = matVec(m, ref);
  const posName = CORNER_POS_NAME[posKey(pos)];
  if (!posName) return null;
  const dirs = CORNER_FACE_ORDER[posName].map((face) => FACE_DIRS[face]);
  const idx = dirs.findIndex((dir) => posEq(dir, d));
  return idx === -1 ? null : idx;
}

/** Corner permutation/twist signature of the U layer, position order U_POS. */
export function uCornerSignature(cube) {
  const pieces = [];
  const twists = [];
  for (const posName of U_POS) {
    const pos = CORNER_HOMES[posName];
    const piece = cornerAtPosition(cube, pos);
    pieces.push(piece);
    twists.push(piece === null ? null : cornerTwist(cube, piece));
  }
  return { pieces, twists };
}

/** Serializable key of all corner states (name, pos, orientation). */
export function cornerStateKey(cube) {
  return JSON.stringify(
    CORNER_NAMES.map((name) => [name, cube.corners[name].pos, cube.corners[name].m]),
  );
}

/** Serializable key of the whole cube state. */
export function fullStateKey(cube) {
  return JSON.stringify([
    CORNER_NAMES.map((name) => [name, cube.corners[name].pos, cube.corners[name].m]),
    EDGE_NAMES.map((name) => [name, cube.edges[name].pos, cube.edges[name].m]),
    CENTER_NAMES.map((name) => [name, cube.centers[name]]),
  ]);
}

/**
 * Roux block analysis (port of analyze_blocks):
 * - Roux fixed pieces = 4 D corners + DR/DL/FR/FL/BR/BL edges (+ all centers).
 * - DF/DB edges are LSE pieces; CMLL is allowed to disturb them (strict-D-layer口径 only).
 */
export function analyzeBlocks(cube) {
  const p2c = {};
  for (const name of CORNER_NAMES) p2c[posKey(cube.corners[name].pos)] = name;
  const p2e = {};
  for (const name of EDGE_NAMES) p2e[posKey(cube.edges[name].pos)] = name;

  const badCorners = [];
  for (const name of D_CORNERS) {
    const piece = p2c[posKey(CORNER_HOMES[name])] ?? null;
    if (piece !== name) badCorners.push([name, piece]);
  }
  const badEdges = [];
  for (const name of [...D_EDGES, ...F2L_EDGES]) {
    const piece = p2e[posKey(EDGE_HOMES[name])] ?? null;
    if (piece !== name) badEdges.push([name, piece]);
  }
  const badCenters = [];
  for (const name of CENTER_NAMES) {
    if (!posEq(cube.centers[name], CENTER_HOMES[name])) badCenters.push([name, cube.centers[name]]);
  }

  // Even with the right piece in place, orientation must be identity to be "solved".
  for (const name of D_CORNERS) {
    const piece = p2c[posKey(CORNER_HOMES[name])] ?? null;
    if (piece === name && !matEq(cube.corners[name].m, I3)) badCorners.push([name, 'twisted']);
  }
  for (const name of [...D_EDGES, ...F2L_EDGES]) {
    const piece = p2e[posKey(EDGE_HOMES[name])] ?? null;
    if (piece === name && !matEq(cube.edges[name].m, I3)) badEdges.push([name, 'flipped']);
  }

  const rouxBadCorners = badCorners.filter(([name]) => ROUX_FIXED_CORNERS.includes(name));
  const rouxBadEdges = badEdges.filter(([name]) => ROUX_FIXED_EDGES.includes(name));
  const dfDbMoved = badEdges.filter(([name]) => name === 'DF' || name === 'DB');
  return {
    badCorners,
    badEdges,
    badCenters,
    rouxBadCorners,
    rouxBadEdges,
    dfDbMoved,
    rouxOk: rouxBadCorners.length === 0 && rouxBadEdges.length === 0 && badCenters.length === 0,
  };
}

// ============================================================================
// 3. Compact corner state / U-conjugation / CMLL orbit enumeration
//     (port of validate_algs.py §4.5)
// ============================================================================

/** U-layer compact representation: {perm: [piece at U_POS[i]], twist: [twist there]}. */
export function compactFromCube(cube) {
  const { pieces, twists } = uCornerSignature(cube);
  return { perm: pieces.slice(), twist: twists.slice() };
}

// Floor-mod rotation index (JS % keeps the sign of the dividend, Python's does not).
const rotIdx = (i, k) => (((i + k) % 4) + 4) % 4;

/** C -> U^k · C  (left/front AUF applied after the case): positions shift, twists follow pieces. */
export function compactLeftU(compact, k) {
  const kk = ((k % 4) + 4) % 4;
  if (kk === 0) return { perm: compact.perm.slice(), twist: compact.twist.slice() };
  const perm = new Array(4);
  const twist = new Array(4);
  for (let j = 0; j < 4; j += 1) {
    const i = rotIdx(j, -kk);
    perm[j] = compact.perm[i];
    twist[j] = compact.twist[i];
  }
  return { perm, twist };
}

/** C -> C · U^k  (right/trailing AUF applied before the case): piece labels are relabelled. */
export function compactRightU(compact, k) {
  const kk = ((k % 4) + 4) % 4;
  if (kk === 0) return { perm: compact.perm.slice(), twist: compact.twist.slice() };
  const posIndex = {};
  U_POS.forEach((p, i) => {
    posIndex[p] = i;
  });
  const perm = new Array(4);
  for (let j = 0; j < 4; j += 1) {
    const idx = posIndex[compact.perm[j]];
    if (idx === undefined) throw new Error(`non-U corner in compact state: ${compact.perm[j]}`);
    perm[j] = U_POS[rotIdx(idx, -kk)];
  }
  return { perm, twist: compact.twist.slice() };
}

/** Canonical ordering key: twist tuple first, then perm tuple (matches Python compact_key). */
export function compactKey(compact) {
  return [compact.twist.slice(), compact.perm.slice()];
}

function compareKeys(a, b) {
  for (let i = 0; i < 4; i += 1) {
    if (a[0][i] !== b[0][i]) return a[0][i] - b[0][i];
  }
  for (let i = 0; i < 4; i += 1) {
    if (a[1][i] !== b[1][i]) return a[1][i] < b[1][i] ? -1 : 1;
  }
  return 0;
}

/**
 * Minimum over U^a · C · U^b (a,b in 0..3, 16 combinations) of (twist, perm).
 * Loop order matches validate_algs.py compact_canon16 exactly, so a/b are comparable.
 */
export function compactCanon16(compact) {
  let best = null;
  for (let a = 0; a < 4; a += 1) {
    for (let b = 0; b < 4; b += 1) {
      let c = b ? compactRightU(compact, b) : compact;
      if (a) c = compactLeftU(c, a);
      const key = compactKey(c);
      if (best === null || compareKeys(key, best.key) < 0) best = { key, a, b };
    }
  }
  return best;
}

/** Canonical signature string used by the generated module: "twist=<...>|perm=<...>". */
export function canonKeyToString(key) {
  return `twist=<${key[0].join(',')}>|perm=<${key[1].join(',')}>`;
}

function rotClass(twists) {
  const t = twists.slice();
  const variants = [];
  for (let i = 0; i < 4; i += 1) {
    variants.push(t.slice(i).concat(t.slice(0, i)).join(','));
  }
  return new Set(variants);
}

/** Twist-tuple rotation classes -> CMLL orientation group (port of PATTERN_CLASSES). */
export const PATTERN_CLASSES = {
  O: rotClass([0, 0, 0, 0]),
  S: rotClass([0, 2, 2, 2]),
  aS: rotClass([0, 1, 1, 1]),
  T: rotClass([0, 0, 1, 2]),
  U: rotClass([0, 0, 2, 1]),
  L: rotClass([0, 1, 0, 2]),
  H: rotClass([1, 2, 1, 2]),
  Pi: rotClass([1, 1, 2, 2]),
};

function setsEqual(a, b) {
  if (a.size !== b.size) return false;
  for (const v of a) if (!b.has(v)) return false;
  return true;
}

/** Orientation group of a twist tuple (cyclic rotation class), or null / "UNKNOWN:...". */
export function patternClass(twists) {
  if (!twists || twists.some((t) => t === null || t === undefined)) return null;
  const rc = rotClass(twists);
  for (const name of Object.keys(PATTERN_CLASSES)) {
    if (setsEqual(rc, PATTERN_CLASSES[name])) return name;
  }
  return `UNKNOWN:${JSON.stringify(twists)}`;
}

function* permutations(items) {
  if (items.length <= 1) {
    yield items.slice();
    return;
  }
  for (let i = 0; i < items.length; i += 1) {
    const rest = items.slice(0, i).concat(items.slice(i + 1));
    for (const p of permutations(rest)) yield [items[i], ...p];
  }
}

/**
 * Enumerate all 648 legal "only U-layer corners disturbed" corner states
 * (24 permutations x 27 sum-zero twist tuples) and merge them under the 16
 * U-conjugation combinations. Theory: 43 orbits = 42 real CMLL cases + 1 solved.
 *
 * Returns { catalog: Map<canonicalString, {states}>, solvedKey, realKeys: Set }.
 */
export function enumerateCmllOrbits() {
  const catalog = new Map();
  for (const perm of permutations(U_POS)) {
    for (let t0 = 0; t0 < 3; t0 += 1) {
      for (let t1 = 0; t1 < 3; t1 += 1) {
        for (let t2 = 0; t2 < 3; t2 += 1) {
          const t3 = (3 - ((t0 + t1 + t2) % 3)) % 3;
          const twists = [t0, t1, t2, t3];
          const key = canonKeyToString(compactCanon16({ perm, twist: twists }).key);
          const entry = catalog.get(key) ?? { states: 0 };
          entry.states += 1;
          catalog.set(key, entry);
        }
      }
    }
  }
  const solvedKey = canonKeyToString(
    compactCanon16({ perm: U_POS.slice(), twist: [0, 0, 0, 0] }).key,
  );
  const realKeys = new Set([...catalog.keys()].filter((k) => k !== solvedKey));
  return { catalog, solvedKey, realKeys };
}

// ============================================================================
// 4. Source loading + deterministic version
// ============================================================================

export function loadSources() {
  const algsetRaw = readFileSync(ALGSET_PATH);
  const algset = JSON.parse(algsetRaw.toString('utf8'));
  const signatures = JSON.parse(readFileSync(SIGNATURES_PATH, 'utf8'));
  return { algsetRaw, algset, signatures };
}

export function getCmllCases(algset) {
  const set = (algset.sets || []).find((s) => s.id === 'cmll');
  if (!set || !Array.isArray(set.cases)) {
    throw new Error('algset: missing sets[id="cmll"].cases');
  }
  return set.cases;
}

/**
 * ALG_SET_VERSION = sha256(LF-normalized algset file bytes)[0..12] + "-" + algset.generatedAt date.
 * Uses only source-file content, so regeneration is deterministic across days
 * and across Windows/Linux checkouts (CRLF and LF hash identically).
 */
export function computeAlgSetVersion(algsetRaw, algset) {
  const normalized = Buffer.from(String(algsetRaw).replace(/\r\n/g, '\n'), 'utf8');
  const hash = createHash('sha256').update(normalized).digest('hex').slice(0, 12);
  const generatedAt = typeof algset.generatedAt === 'string' ? algset.generatedAt : '';
  const m = /^(\d{4}-\d{2}-\d{2})/.exec(generatedAt);
  const date = m ? m[1] : 'unknown-date';
  return { version: `${hash}-${date}`, hash, date };
}

// ============================================================================
// 5. Case computation (authoritative: what gets written into the module)
// ============================================================================

function compareRecords(a, b) {
  const ga = GROUP_ORDER.indexOf(a.group);
  const gb = GROUP_ORDER.indexOf(b.group);
  if (ga !== gb) return ga - gb;
  return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
}

/**
 * Build the CASES records from the two sources.
 * case state C = inverse(pure alg) on solved cube; cornerPerm/cornerTwist are the
 * U-layer signature exactly as in validation/signatures.json caseState.
 * Throws only on structurally missing input; data mismatches are reported by verifySources.
 */
export function buildCaseRecords(algset, signatures) {
  const sigById = new Map((signatures.cases || []).map((c) => [c.id, c]));
  const records = [];
  for (const src of getCmllCases(algset)) {
    const sig = sigById.get(src.id);
    if (!sig) throw new Error(`case ${src.id}: missing from validation/signatures.json`);
    const full = parseAlg(src.fullAlg ?? src.alg ?? '');
    if (full.bad.length) throw new Error(`case ${src.id}: unparsable tokens ${full.bad.join(' ')}`);
    const pure = stripLeadingAuf(full.tokens).tokens;
    const cube = freshCube();
    applyAlg(cube, invertTokens(pure));
    const { pieces, twists } = uCornerSignature(cube);
    const canon = compactCanon16({ perm: pieces, twist: twists });
    records.push({
      id: src.id,
      name: src.name,
      group: src.set,
      alg: src.alg,
      auf: src.auf ?? null,
      fullAlg: src.fullAlg ?? src.alg,
      steps: full.tokens.length,
      cornerPerm: pieces,
      cornerTwist: twists,
      signature: canonKeyToString(canon.key),
    });
  }
  records.sort(compareRecords);
  return records;
}

// ============================================================================
// 6. Verification (every check is also re-run by test-cases.mjs)
// ============================================================================

class CheckCollector {
  constructor() {
    this.byLabel = new Map();
    this.order = [];
  }

  _get(label) {
    if (!this.byLabel.has(label)) {
      this.byLabel.set(label, { label, total: 0, fails: [] });
      this.order.push(label);
    }
    return this.byLabel.get(label);
  }

  pass(label) {
    this._get(label).total += 1;
  }

  fail(label, message) {
    const c = this._get(label);
    c.total += 1;
    c.fails.push(message);
  }

  expect(label, ok, message) {
    if (ok) this.pass(label);
    else this.fail(label, message ?? 'assertion failed');
  }

  list() {
    return this.order.map((label) => this.byLabel.get(label));
  }

  get ok() {
    return this.list().every((c) => c.fails.length === 0);
  }
}

const arrEq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const fmtArr = (a) => JSON.stringify(a);

/** Full data verification; returns {records, checks, version, date, hash}. */
export function verifySources(algsetRaw, algset, signatures) {
  const checks = new CheckCollector();
  const { version, hash, date } = computeAlgSetVersion(algsetRaw, algset);
  const cmllCases = getCmllCases(algset);
  const sigCases = Array.isArray(signatures.cases) ? signatures.cases : [];
  const sigById = new Map(sigCases.map((c) => [c.id, c]));
  const groupConsensus = signatures.groupConsensus || {};

  // ---- 6.0 source shape ---------------------------------------------------
  checks.expect(
    'source shape: algset cmll = 42 cases, signatures schemaVersion 2 with 42 cases',
    Number(algset.schemaVersion) >= 1 &&
      cmllCases.length === TOTAL_CASES &&
      Number(signatures.schemaVersion) === 2 &&
      sigCases.length === TOTAL_CASES,
    `algset cases=${cmllCases.length}, signatures cases=${sigCases.length}, signature schema=${signatures.schemaVersion}`,
  );
  const algsetIds = new Set(cmllCases.map((c) => c.id));
  const sigIds = new Set(sigCases.map((c) => c.id));
  checks.expect(
    'source shape: case id sets agree between algset and signatures.json',
    algsetIds.size === TOTAL_CASES &&
      sigIds.size === TOTAL_CASES &&
      [...algsetIds].every((id) => sigIds.has(id)),
    `algset-only=${[...algsetIds].filter((id) => !sigIds.has(id))}, sig-only=${[...sigIds].filter((id) => !algsetIds.has(id))}`,
  );
  const cov = signatures.coverage || {};
  checks.expect(
    'source shape: signatures.json coverage ok (42 real orbits, no missing/extra/dup)',
    cov.ok === true &&
      cov.realCaseOrbits === TOTAL_CASES &&
      cov.deckDistinctOrbits === TOTAL_CASES &&
      (cov.missingOrbits || []).length === 0 &&
      (cov.extraOrbits || []).length === 0 &&
      (cov.duplicateOrbits || []).length === 0,
    `coverage.ok=${cov.ok}, distinct=${cov.deckDistinctOrbits}, missing=${(cov.missingOrbits || []).length}, extra=${(cov.extraOrbits || []).length}, dup=${(cov.duplicateOrbits || []).length}`,
  );

  // ---- 6.1 per-case checks ------------------------------------------------
  const records = [];
  const L = {
    parse: 'parse: all alg tokens recognized',
    pure: 'pure alg: algset.alg equals fullAlg minus leading AUF',
    auf: 'AUF: auf field equals the leading fullAlg tokens',
    vsSigMeta: 'steps / leadingAufSteps / pureAlg vs signatures.json',
    vsSigState: 'case state cornerPerm/cornerTwist vs signatures.json caseState',
    vsSigCanon: 'canonical U-conjugation signature vs signatures.json canonical',
    caseShape: 'case state: U-layer holds a permutation of the 4 U corners, twists in 0..2',
    forwardCorners: 'forward self-check: pure alg applied to case state solves all 8 corners',
    forwardRoux: 'forward self-check: Roux fixed pieces + centers solved after forward alg',
    blocks: 'Roux fixed blocks + centers preserved in the case state',
    group: 'group: letter == twist cyclic class == groupConsensus',
  };
  for (const src of cmllCases) {
    const sig = sigById.get(src.id);
    const id = src.id;

    // parse
    const full = parseAlg(src.fullAlg ?? src.alg ?? '');
    const algParsed = parseAlg(src.alg ?? '');
    const parsedOk = full.bad.length === 0 && algParsed.bad.length === 0;
    if (!parsedOk) {
      checks.fail(L.parse, `${id}: bad tokens ${[...full.bad, ...algParsed.bad].join(' ')}`);
      for (const label of [L.pure, L.auf, L.vsSigMeta, L.vsSigState, L.vsSigCanon, L.caseShape,
        L.forwardCorners, L.forwardRoux, L.blocks, L.group]) {
        checks.fail(label, `${id}: skipped (parse failure)`);
      }
      continue;
    }
    checks.pass(L.parse);

    const stripped = stripLeadingAuf(full.tokens);
    const pureTokens = stripped.tokens;
    const pureStr = algStr(pureTokens);

    // alg (pure) == strip(fullAlg)
    const pureFromAlg = algStr(algParsed.tokens);
    if (pureFromAlg === pureStr) checks.pass(L.pure);
    else checks.fail(L.pure, `${id}: alg=${JSON.stringify(pureFromAlg)} vs fullAlg-minus-AUF=${JSON.stringify(pureStr)}`);

    // auf prefix
    let aufOk = true;
    if (src.auf === null || src.auf === undefined) {
      aufOk = stripped.count === 0;
      if (!aufOk) checks.fail(L.auf, `${id}: auf=null but fullAlg starts with ${stripped.count} U token(s)`);
    } else {
      const aufParsed = parseAlg(src.auf);
      aufOk =
        aufParsed.bad.length === 0 &&
        algStr(aufParsed.tokens) === algStr(full.tokens.slice(0, stripped.count)) &&
        aufParsed.tokens.length === stripped.count;
      if (!aufOk) {
        checks.fail(
          L.auf,
          `${id}: auf=${JSON.stringify(src.auf)} does not match fullAlg prefix ${fmtArr(
            full.tokens.slice(0, stripped.count).map(tokStr),
          )}`,
        );
      }
    }
    if (aufOk) checks.pass(L.auf);

    // steps / leading AUF / pureAlg against reference
    if (!sig) {
      checks.fail(L.vsSigMeta, `${id}: missing in signatures.json`);
      for (const label of [L.vsSigState, L.vsSigCanon, L.caseShape, L.forwardCorners, L.forwardRoux,
        L.blocks, L.group]) checks.fail(label, `${id}: skipped (missing in signatures.json)`);
      continue;
    }
    const metaFails = [];
    if (full.tokens.length !== sig.steps) metaFails.push(`steps ${full.tokens.length} != ${sig.steps}`);
    if (stripped.count !== sig.leadingAufSteps) metaFails.push(`leadingAufSteps ${stripped.count} != ${sig.leadingAufSteps}`);
    if (pureStr !== sig.pureAlg) metaFails.push(`pureAlg ${JSON.stringify(pureStr)} != ${JSON.stringify(sig.pureAlg)}`);
    if (sig.set !== src.set) metaFails.push(`set ${JSON.stringify(src.set)} != ${JSON.stringify(sig.set)}`);
    if (sig.name !== src.name) metaFails.push(`name ${JSON.stringify(src.name)} != ${JSON.stringify(sig.name)}`);
    if (metaFails.length) checks.fail(L.vsSigMeta, `${id}: ${metaFails.join('; ')}`);
    else checks.pass(L.vsSigMeta);

    // case state
    const cube = freshCube();
    applyAlg(cube, invertTokens(pureTokens));
    const { pieces, twists } = uCornerSignature(cube);
    const caseState = sig.caseState || {};
    const stateFails = [];
    if (!arrEq(pieces, caseState.cornerPerm)) {
      stateFails.push(`cornerPerm ${fmtArr(pieces)} != ${fmtArr(caseState.cornerPerm)}`);
    }
    if (!arrEq(twists, caseState.cornerTwist)) {
      stateFails.push(`cornerTwist ${fmtArr(twists)} != ${fmtArr(caseState.cornerTwist)}`);
    }
    if (stateFails.length) checks.fail(L.vsSigState, `${id}: ${stateFails.join('; ')}`);
    else checks.pass(L.vsSigState);

    // canonical
    const canon = compactCanon16({ perm: pieces, twist: twists });
    const canonSig = sig.canonical || {};
    const canonFails = [];
    if (!arrEq(canon.key[0], canonSig.cornerTwist)) {
      canonFails.push(`canonicalTwist ${fmtArr(canon.key[0])} != ${fmtArr(canonSig.cornerTwist)}`);
    }
    if (!arrEq(canon.key[1], canonSig.cornerPerm)) {
      canonFails.push(`canonicalPerm ${fmtArr(canon.key[1])} != ${fmtArr(canonSig.cornerPerm)}`);
    }
    if (canon.a !== canonSig.uAfter) canonFails.push(`uAfter ${canon.a} != ${canonSig.uAfter}`);
    if (canon.b !== canonSig.uBefore) canonFails.push(`uBefore ${canon.b} != ${canonSig.uBefore}`);
    if (canonFails.length) checks.fail(L.vsSigCanon, `${id}: ${canonFails.join('; ')}`);
    else checks.pass(L.vsSigCanon);

    // case-state shape
    const shapeFails = [];
    if (pieces.some((p) => p === null)) shapeFails.push('some U position is empty');
    if (new Set(pieces.filter(Boolean)).size !== 4) shapeFails.push('not a permutation of U corners');
    if (twists.some((t) => t === null || t < 0 || t > 2)) shapeFails.push(`bad twist tuple ${fmtArr(twists)}`);
    if (shapeFails.length) checks.fail(L.caseShape, `${id}: ${shapeFails.join('; ')}`);
    else checks.pass(L.caseShape);

    // forward self-check: pure alg on C
    const forwardCube = copyCube(cube);
    applyAlg(forwardCube, pureTokens);
    const cornersSolved = CORNER_NAMES.every(
      (name) => posEq(forwardCube.corners[name].pos, CORNER_HOMES[name]) && matEq(forwardCube.corners[name].m, I3),
    );
    if (cornersSolved) checks.pass(L.forwardCorners);
    else {
      const bad = CORNER_NAMES.filter(
        (name) => !posEq(forwardCube.corners[name].pos, CORNER_HOMES[name]) || !matEq(forwardCube.corners[name].m, I3),
      );
      checks.fail(L.forwardCorners, `${id}: corners not solved: ${fmtArr(bad)}`);
    }
    const forwardBlocks = analyzeBlocks(forwardCube);
    const forwardRouxOk = forwardBlocks.rouxOk && isSolved(forwardCube);
    checks.expect(
      L.forwardRoux,
      forwardRouxOk,
      `${id}: rouxOk=${forwardBlocks.rouxOk}, fullySolved=${isSolved(forwardCube)}, badCorners=${fmtArr(
        forwardBlocks.rouxBadCorners,
      )}, badEdges=${fmtArr(forwardBlocks.rouxBadEdges)}, badCenters=${fmtArr(forwardBlocks.badCenters)}`,
    );

    // Roux blocks preserved in the case state itself
    const blocks = analyzeBlocks(cube);
    checks.expect(
      L.blocks,
      blocks.rouxOk,
      `${id}: bad D corners=${fmtArr(blocks.rouxBadCorners)}, bad bridge edges=${fmtArr(
        blocks.rouxBadEdges,
      )}, bad centers=${fmtArr(blocks.badCenters)}`,
    );

    // group / orientation class / group consensus
    const expectedGroup = groupConsensus[src.set];
    const cls = patternClass(twists);
    const groupFails = [];
    if (!expectedGroup) groupFails.push(`no groupConsensus entry for group ${JSON.stringify(src.set)}`);
    else {
      if (!(expectedGroup.cases || []).includes(id)) groupFails.push(`id not listed under groupConsensus[${src.set}].cases`);
      if (expectedGroup.patternClass !== src.set) {
        groupFails.push(`groupConsensus[${src.set}].patternClass=${JSON.stringify(expectedGroup.patternClass)} != ${JSON.stringify(src.set)}`);
      }
      if (!arrEq(expectedGroup.cornerTwist, canon.key[0])) {
        groupFails.push(`canonical twist ${fmtArr(canon.key[0])} != groupConsensus[${src.set}].cornerTwist ${fmtArr(expectedGroup.cornerTwist)}`);
      }
    }
    if (cls !== src.set) groupFails.push(`derived twist class ${JSON.stringify(cls)} != group letter ${JSON.stringify(src.set)}`);
    if (groupFails.length) checks.fail(L.group, `${id}: ${groupFails.join('; ')}`);
    else checks.pass(L.group);

    records.push({
      id,
      name: src.name,
      group: src.set,
      alg: src.alg,
      auf: src.auf ?? null,
      fullAlg: src.fullAlg ?? src.alg,
      steps: full.tokens.length,
      cornerPerm: pieces,
      cornerTwist: twists,
      signature: canonKeyToString(canon.key),
    });
  }
  records.sort(compareRecords);

  // ---- 6.2 global checks --------------------------------------------------
  checks.expect(
    'record count: exactly 42 cases',
    records.length === TOTAL_CASES,
    `got ${records.length}`,
  );

  // distinct modulo U conjugation (one assertion per record => "42/42 unique")
  const seen = new Set();
  for (const r of records) {
    checks.expect(
      'case states distinct modulo U-layer conjugation (unique canonical signature)',
      !seen.has(r.signature),
      `${r.id}: duplicate canonical signature ${r.signature}`,
    );
    seen.add(r.signature);
  }

  // group counts + pattern class counts
  const groupCounts = {};
  for (const r of records) groupCounts[r.group] = (groupCounts[r.group] || 0) + 1;
  const classCounts = {};
  for (const r of records) {
    const cls = patternClass(r.cornerTwist);
    classCounts[cls] = (classCounts[cls] || 0) + 1;
  }
  for (const g of GROUP_ORDER) {
    checks.expect(
      'group counts',
      groupCounts[g] === EXPECTED_GROUP_COUNTS[g],
      `group ${g}: expected ${EXPECTED_GROUP_COUNTS[g]}, got ${groupCounts[g] ?? 0}`,
    );
    checks.expect(
      'orientation class counts',
      classCounts[g] === EXPECTED_GROUP_COUNTS[g],
      `class ${g}: expected ${EXPECTED_GROUP_COUNTS[g]}, got ${classCounts[g] ?? 0}`,
    );
  }
  checks.expect(
    'group counts',
    records.length === TOTAL_CASES &&
      Object.keys(groupCounts).every((g) => GROUP_ORDER.includes(g)),
    `total=${records.length}, groups=${fmtArr(Object.keys(groupCounts))}`,
  );
  checks.expect(
    'orientation class counts',
    records.length === TOTAL_CASES,
    `total=${records.length}`,
  );

  // 8 group letters <-> 8 orientation classes, one-to-one
  const letterClasses = new Map();
  for (const g of GROUP_ORDER) {
    const cons = groupConsensus[g];
    if (!cons) {
      checks.fail('group letters map 1:1 to orientation classes', `missing groupConsensus[${g}]`);
      continue;
    }
    letterClasses.set(g, cons.patternClass);
  }
  const mapped = [...letterClasses.values()];
  const oneToOne =
    letterClasses.size === 8 && new Set(mapped).size === 8 && mapped.every((c) => GROUP_ORDER.includes(c));
  checks.expect(
    'group letters map 1:1 to orientation classes',
    oneToOne,
    `mapping=${fmtArr([...letterClasses.entries()])}`,
  );

  // orbit enumeration / complete coverage
  const { catalog, solvedKey, realKeys } = enumerateCmllOrbits();
  const deckKeys = new Set(records.map((r) => r.signature));
  const missing = [...realKeys].filter((k) => !deckKeys.has(k));
  const extra = [...deckKeys].filter((k) => !realKeys.has(k));
  checks.expect(
    'CMLL orbit enumeration',
    catalog.size === 43 && realKeys.size === 42,
    `total orbits=${catalog.size}, real=${realKeys.size} (expected 43 = 42 + 1 solved)`,
  );
  checks.expect(
    'CMLL orbit enumeration',
    solvedKey !== null && records.every((r) => r.signature !== solvedKey),
    `solved orbit ${solvedKey} must not appear as a case`,
  );
  checks.expect(
    'CMLL orbit coverage: deck covers exactly 42/42 real orbits',
    deckKeys.size === TOTAL_CASES && missing.length === 0 && extra.length === 0,
    `distinct=${deckKeys.size}, missing=${fmtArr(missing)}, extra=${fmtArr(extra)}`,
  );

  // case order: group order then name
  const expectedOrder = records.slice().sort(compareRecords);
  const orderOk = records.every((r, i) => r.id === expectedOrder[i].id);
  checks.expect(
    'case order: group O,T,U,L,S,aS,H,Pi then name',
    orderOk,
    `actual=${fmtArr(records.map((r) => r.name))}`,
  );

  // version string
  checks.expect(
    'ALG_SET_VERSION: <sha256[0..12]>-<algset date>',
    /^[0-9a-f]{12}-\d{4}-\d{2}-\d{2}$/.test(version) &&
      version === `${hash}-${date}` &&
      /^\d{4}-\d{2}-\d{2}$/.test(date),
    `version=${version}, hash=${hash}, date=${date}`,
  );

  return { records, checks: checks.list(), version, hash, date };
}

// ============================================================================
// 7. Cube-engine self-test (ported reference invariants)
// ============================================================================

/** Deterministic PRNG (mulberry32) so the self-test never depends on Math.random. */
function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function algOrder(tokens, cap = 2000) {
  const cube = freshCube();
  for (let n = 1; n <= cap; n += 1) {
    applyAlg(cube, tokens);
    if (isSolved(cube)) return n;
  }
  return null;
}

function sameAfter(textA, textB) {
  const pa = parseAlg(textA);
  const pb = parseAlg(textB);
  if (pa.bad.length || pb.bad.length) return false;
  const ca = freshCube();
  applyAlg(ca, pa.tokens);
  const cb = freshCube();
  applyAlg(cb, pb.tokens);
  return fullStateKey(ca) === fullStateKey(cb);
}

/**
 * Engine self-test: move orders, known element orders, wide/slice/rotation
 * decomposition identities, commuting layers, 180° direction independence,
 * U-turn twist invariance, 2' normalization, parser behavior.
 */
export function runEngineSelfTest() {
  const failures = [];
  let total = 0;
  const chk = (name, ok) => {
    total += 1;
    if (!ok) failures.push(name);
  };

  // 3.1 basic move orders + vocabulary parity with the reference implementation
  chk('move vocabulary matches validate_algs.py MOVE_BASES', MOVE_BASES.join('') === PYTHON_MOVE_BASES);
  for (const mv of MOVE_BASES) {
    const cube = freshCube();
    applyMove(cube, mv, 4);
    chk(`${mv}^4 == identity`, isSolved(cube));
  }
  // 3.2 sexy move order 6
  const sexy = parseAlg("R U R' U'").tokens;
  chk("(R U R' U')^6 == identity", algOrder(sexy) === 6);
  // 3.3 known element orders
  chk('order(R U) == 105', algOrder(parseAlg('R U').tokens) === 105);
  chk("order(R U') == 63", algOrder(parseAlg("R U'").tokens) === 63);
  // 3.4 wide/slice/rotation definitions
  const wideDefs = [
    ['r', "R M'"],
    ['l', 'L M'],
    ['u', "U E'"],
    ['d', 'D E'],
    ['f', 'F S'],
    ['b', "B S'"],
    ['x', "R M' L'"],
    ['y', "U E' D'"],
    ['z', "F S B'"],
  ];
  for (const [a, b] of wideDefs) chk(`${a} == ${b}`, sameAfter(a, b));
  // commuting (same axis, disjoint layers)
  const commute = [
    ['M', 'R'], ['M', 'L'], ['E', 'U'], ['E', 'D'], ['S', 'F'], ['S', 'B'],
    ['R', 'L'], ['U', 'D'], ['F', 'B'],
  ];
  for (const [a, b] of commute) chk(`${a} commutes with ${b}`, sameAfter(`${a} ${b}`, `${b} ${a}`));
  // non-commuting (adjacent/intersecting layers)
  const noCommute = [
    ['M', 'U'], ['M', 'D'], ['M', 'F'], ['M', 'B'],
    ['E', 'R'], ['E', 'L'], ['E', 'F'], ['E', 'B'],
    ['S', 'U'], ['S', 'D'], ['S', 'R'], ['S', 'L'],
    ['R', 'U'], ['R', 'F'], ['U', 'F'],
  ];
  for (const [a, b] of noCommute) chk(`${a} does not commute with ${b}`, !sameAfter(`${a} ${b}`, `${b} ${a}`));
  // 180° direction independence
  for (const mv of 'RLUDFBMES') chk(`${mv}2 == ${mv}2'`, sameAfter(`${mv}2`, `${mv}2'`));
  // U turn must not change any piece's own twist value
  {
    const rng = mulberry32(20260101);
    let ok = true;
    for (let i = 0; i < 20 && ok; i += 1) {
      const cube = freshCube();
      const n = 3 + Math.floor(rng() * 22);
      for (let j = 0; j < n; j += 1) {
        applyMove(cube, MOVE_BASES[Math.floor(rng() * MOVE_BASES.length)], 1 + Math.floor(rng() * 3));
      }
      const before = CORNER_NAMES.map((p) => cornerTwist(cube, p));
      applyMove(cube, 'U', 1);
      const after = CORNER_NAMES.map((p) => cornerTwist(cube, p));
      if (!arrEq(before, after)) ok = false;
    }
    chk('U turn does not change per-piece twist values (AUF only cyclically shifts tuple)', ok);
  }
  // twist sum ≡ 0 (mod 3) for face-turn sequences
  {
    const rng = mulberry32(777001);
    const facePool = 'RLUDFB';
    let ok = true;
    for (let i = 0; i < 40 && ok; i += 1) {
      const cube = freshCube();
      const n = 3 + Math.floor(rng() * 28);
      for (let j = 0; j < n; j += 1) {
        applyMove(cube, facePool[Math.floor(rng() * facePool.length)], 1 + Math.floor(rng() * 3));
      }
      const twists = CORNER_NAMES.map((p) => cornerTwist(cube, p));
      if (twists.some((t) => t === null) || twists.reduce((s, t) => s + t, 0) % 3 !== 0) ok = false;
    }
    chk('random face turns: corner twist sum ≡ 0 (mod 3)', ok);
  }
  // parser checks
  {
    const p = parseAlg("(U) r' U2' R2' F (R U R' U')");
    chk("parser: parentheses / r' / U2' / R2' -> 9 tokens", p.bad.length === 0 && p.tokens.length === 9);
    chk("parser: U2' normalizes to U2", algStr([p.tokens[2]]) === 'U2');
    const bad = parseAlg("2R2' U2 2R2");
    chk('parser: 4x4 notation is collected as bad tokens', bad.bad.length === 2 && bad.bad[0] === "2R2'");
  }

  return { total, failures, ok: failures.length === 0, label: 'cube engine selftest (port of validate_algs.py invariants)' };
}

// ============================================================================
// 8. Deterministic ESM rendering
// ============================================================================

function jsValue(value) {
  return JSON.stringify(value);
}

/**
 * Render the cases module. Deterministic: same inputs => byte-identical output.
 * Field order below is the documented contract consumed by the build script.
 */
export function renderGeneratedModule(records, { version, date }) {
  const lines = [];
  lines.push('// =============================================================================');
  lines.push('// AUTO-GENERATED FILE — DO NOT EDIT BY HAND.');
  lines.push('//');
  lines.push('// Generator : tools/gen-cases.mjs');
  lines.push('// Source    : algset/roux-algset.json  (sets[id="cmll"].cases, 42 CMLL cases)');
  lines.push('// Reference : validation/signatures.json (schemaVersion 2; 42/42 PASS)');
  lines.push(`// Date      : ${date}`);
  lines.push('//');
  lines.push('// case state  : C = inverse(pure alg) applied to a solved cube.');
  lines.push('// cornerPerm  : piece on each U-layer position [URF, UFL, ULB, UBR] (home-position name).');
  lines.push('// cornerTwist : Kociemba corner orientation at those positions (0 = oriented; 1/2 = side).');
  lines.push('// signature   : canonical U-conjugation form of the case state (minimum over');
  lines.push('//               U^a·C·U^b, a,b in 0..3), formatted "twist=<t0,t1,t2,t3>|perm=<p0,p1,p2,p3>".');
  lines.push('//');
  lines.push('// ALG_SET_VERSION = sha256(LF-normalized algset/roux-algset.json)[0..12] + "-" + algset date.');
  lines.push('//');
  lines.push('// Regenerate: node tools/gen-cases.mjs');
  lines.push('// Verify    : node tools/gen-cases.mjs --check');
  lines.push('// =============================================================================');
  lines.push('');
  lines.push(`export const ALG_SET_VERSION = ${jsValue(version)};`);
  lines.push('');
  lines.push('export const CASES = [');
  for (const c of records) {
    lines.push('  {');
    lines.push(`    id: ${jsValue(c.id)},`);
    lines.push(`    name: ${jsValue(c.name)},`);
    lines.push(`    group: ${jsValue(c.group)},`);
    lines.push(`    alg: ${jsValue(c.alg)},`);
    lines.push(`    auf: ${jsValue(c.auf)},`);
    lines.push(`    fullAlg: ${jsValue(c.fullAlg)},`);
    lines.push(`    steps: ${jsValue(c.steps)},`);
    lines.push(`    cornerPerm: ${jsValue(c.cornerPerm)},`);
    lines.push(`    cornerTwist: ${jsValue(c.cornerTwist)},`);
    lines.push(`    signature: ${jsValue(c.signature)},`);
    lines.push('  },');
  }
  lines.push('];');
  lines.push('');
  lines.push('export const CASE_BY_ID = Object.fromEntries(CASES.map((c) => [c.id, c]));');
  lines.push('');
  return lines.join('\n');
}

// ============================================================================
// 9. Output verification helpers
// ============================================================================

function checkFreshness(records, version, date) {
  const { label } = { label: 'generated module freshness (byte-identical to a fresh regeneration)' };
  const expected = renderGeneratedModule(records, { version, date });
  if (!existsSync(OUT_PATH)) {
    return { label, total: 1, fails: [`${OUT_PATH} does not exist — run without --check first`] };
  }
  const actual = readFileSync(OUT_PATH, 'utf8');
  if (actual === expected) return { label, total: 1, fails: [] };
  let detail = 'content differs from a fresh regeneration';
  const aLines = actual.split('\n');
  const eLines = expected.split('\n');
  for (let i = 0; i < Math.max(aLines.length, eLines.length); i += 1) {
    if (aLines[i] !== eLines[i]) {
      detail += ` (first difference at line ${i + 1}: expected ${JSON.stringify(
        eLines[i] ?? '<EOF>',
      )}, got ${JSON.stringify(aLines[i] ?? '<EOF>')})`;
      break;
    }
  }
  return { label, total: 1, fails: [detail] };
}

/** Dynamically import the generated module and check the export contract. */
async function checkImportable(records, version) {
  const label = 'generated module: valid ESM and expected exports';
  try {
    const mod = await import(`${pathToFileURL(OUT_PATH).href}?check=${Date.now()}`);
    const fails = [];
    if (mod.ALG_SET_VERSION !== version) fails.push(`ALG_SET_VERSION ${JSON.stringify(mod.ALG_SET_VERSION)} != ${JSON.stringify(version)}`);
    if (!Array.isArray(mod.CASES) || mod.CASES.length !== records.length) fails.push(`CASES length ${mod.CASES ? mod.CASES.length : 'n/a'} != ${records.length}`);
    const idsOk = Array.isArray(mod.CASES) && mod.CASES.every((c, i) => records[i] && c.id === records[i].id && c.cornerPerm.join(',') === records[i].cornerPerm.join(',') && c.cornerTwist.join(',') === records[i].cornerTwist.join(','));
    if (!idsOk) fails.push('CASES content does not match freshly computed records');
    if (!mod.CASE_BY_ID || records.some((r) => !mod.CASE_BY_ID[r.id])) fails.push('CASE_BY_ID missing ids');
    if (mod.CASE_BY_ID && Object.keys(mod.CASE_BY_ID).length !== records.length) fails.push('CASE_BY_ID has extra/missing keys');
    return { label, total: 1, fails };
  } catch (err) {
    return { label, total: 1, fails: [`import failed: ${err && err.message ? err.message : err}`] };
  }
}

// ============================================================================
// 10. CLI
// ============================================================================

function printCheck(check) {
  const ok = check.fails.length === 0;
  const counted = check.total > 0 ? `${check.total - check.fails.length}/${check.total}` : ok ? 'ok' : 'FAIL';
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${check.label}: ${counted}`);
  const shown = check.fails.slice(0, 10);
  for (const f of shown) console.log(`         - ${f}`);
  if (check.fails.length > shown.length) {
    console.log(`         ... and ${check.fails.length - shown.length} more`);
  }
}

function usage() {
  console.log('usage: node tools/gen-cases.mjs [--check]');
  console.log('  (no flag)  verify sources and regenerate src/cases.generated.js');
  console.log('  --check    verify sources, verify the checked-in module is fresh, exit non-zero on failure');
}

async function main(argv) {
  const args = argv.slice(2);
  const known = new Set(['--check', '--help', '-h']);
  const unknown = args.filter((a) => !known.has(a));
  if (unknown.length || args.includes('--help') || args.includes('-h')) {
    usage();
    return unknown.length ? 2 : 0;
  }
  const checkMode = args.includes('--check');

  console.log(`[gen-cases] ${checkMode ? 'CHECK' : 'GENERATE'} mode`);
  console.log(`[gen-cases] repo root      : ${ROOT}`);
  console.log(`[gen-cases] algset source  : ${ALGSET_PATH}`);
  console.log(`[gen-cases] signature ref  : ${SIGNATURES_PATH}`);
  console.log(`[gen-cases] output module  : ${OUT_PATH}`);

  const { algsetRaw, algset, signatures } = loadSources();
  const { version } = computeAlgSetVersion(algsetRaw, algset);
  console.log(`[gen-cases] ALG_SET_VERSION : ${version}`);

  const engine = runEngineSelfTest();
  const result = verifySources(algsetRaw, algset, signatures);
  const checks = [{ label: engine.label, total: engine.total, fails: engine.failures }, ...result.checks];

  if (checkMode) {
    checks.push(checkFreshness(result.records, result.version, result.date));
    checks.push(await checkImportable(result.records, result.version));
  }

  console.log('');
  console.log('== verification ==');
  for (const c of checks) printCheck(c);

  const allOk = checks.every((c) => c.fails.length === 0);
  if (!allOk) {
    const failed = checks.filter((c) => c.fails.length > 0).length;
    console.log('');
    console.log(`FAIL: ${failed}/${checks.length} checks failed (${checks.reduce((n, c) => n + c.fails.length, 0)} issues)`);
    if (!checkMode) console.log('FAIL: refusing to write src/cases.generated.js from unverified data');
    return 1;
  }

  if (!checkMode) {
    const rendered = renderGeneratedModule(result.records, { version: result.version, date: result.date });
    writeFileSync(OUT_PATH, rendered, 'utf8');
    const readBack = readFileSync(OUT_PATH, 'utf8');
    const writeCheck = {
      label: 'generated module written',
      total: 1,
      fails: readBack === rendered ? [] : ['read-back content differs after write'],
    };
    checks.push(writeCheck);
    printCheck(writeCheck);
    const importCheck = await checkImportable(result.records, result.version);
    checks.push(importCheck);
    printCheck(importCheck);
    if (!importCheck.fails.length && !writeCheck.fails.length) {
      console.log('');
      console.log(
        `PASS: wrote ${OUT_PATH} (${result.records.length} cases, ALG_SET_VERSION=${version}) — all checks passed`,
      );
      return 0;
    }
    console.log('');
    console.log('FAIL: generated module did not verify after write');
    return 1;
  }

  console.log('');
  console.log(
    `PASS: ${checks.length} checks passed; generated module is up to date (${result.records.length} cases, ALG_SET_VERSION=${result.version})`,
  );
  return 0;
}

const invokedDirectly =
  process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (invokedDirectly) {
  main(process.argv)
    .then((code) => {
      process.exitCode = code;
    })
    .catch((err) => {
      console.error(`FAIL: ${err && err.stack ? err.stack : err}`);
      process.exitCode = 1;
    });
}

/** Expected exported names (also referenced by test-cases.mjs). */
export const GENERATED_EXPORTS = ['ALG_SET_VERSION', 'CASES', 'CASE_BY_ID'];
