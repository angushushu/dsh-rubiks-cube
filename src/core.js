/**
 * CMLL trainer — pure logic core.
 *
 * This file is authored as a plain script fragment: the browser bundle concatenates
 * it inside the ModuleLoader factory, while the Node test harness imports it as an
 * ES module and reads the `CMLLCore` global. It must not touch the DOM.
 *
 * Contents:
 *   1. small utilities / formatting
 *   2. 42-case metadata: groups, palettes, corner-state -> sticker colors, SVG layout data
 *   3. random-AUF question generation and the weighted case scheduler
 *   4. the 14-day / 30-minute plan and session skeletons
 *   5. persistence schema (localStorage store + active session), statistics, XP, streak
 */

const CMLLCore = (() => {
  'use strict';

  // ==========================================================================
  // 1. utilities
  // ==========================================================================

  const SCHEMA = 1;
  const STORE_KEY = 'dsh.rubiks-cube.v1';
  const ACTIVE_KEY = 'dsh.rubiks-cube.active.v1';
  const LEGACY_STORE_KEY = 'dsh.cmll-trainer.v1';
  const LEGACY_ACTIVE_KEY = 'dsh.cmll-trainer.active.v1';
  const CASE_ORDER_HINT = 0;

  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const pad2 = (n) => String(n).padStart(2, '0');
  const sum = (arr) => arr.reduce((a, b) => a + b, 0);

  /** Local calendar date `YYYY-MM-DD`. */
  function localDate(ts) {
    const d = new Date(ts == null ? Date.now() : ts);
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }

  function dateToUtc(s) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
    if (!m) return NaN;
    return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  }

  /** Whole-day distance between two `YYYY-MM-DD` strings (b - a). */
  function dayDiff(a, b) {
    const ua = dateToUtc(a);
    const ub = dateToUtc(b);
    if (!Number.isFinite(ua) || !Number.isFinite(ub)) return 0;
    return Math.round((ub - ua) / 86400000);
  }

  /** Format an epoch-ms instant as a UTC calendar date (for date arithmetic only). */
  function utcDateString(ms) {
    const d = new Date(ms);
    return `${d.getUTCFullYear()}-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}`;
  }

  /** Shift a `YYYY-MM-DD` date by whole days without local-timezone drift. */
  function shiftDate(dateStr, days) {
    return utcDateString(dateToUtc(dateStr) + (days || 0) * 86400000);
  }

  function fmtMs(ms) {
    if (ms == null || !Number.isFinite(ms)) return '\u2014';
    if (ms < 1000) return `${Math.round(ms)}ms`;
    if (ms < 10000) return `${(ms / 1000).toFixed(2)}s`;
    return `${(ms / 1000).toFixed(1)}s`;
  }

  function fmtClock(ms) {
    const total = Math.max(0, Math.round((ms || 0) / 1000));
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${pad2(m)}:${pad2(s)}`;
  }

  function fmtClockTenths(ms) {
    const clamped = Math.max(0, ms || 0);
    const total = Math.floor(clamped / 100);
    const m = Math.floor(total / 600);
    const s = Math.floor((total % 600) / 10);
    const d = total % 10;
    return `${pad2(m)}:${pad2(s)}.${d}`;
  }

  function fmtMinutes(ms) {
    const mins = Math.round((ms || 0) / 60000);
    if (mins < 1) return '1';
    return String(mins);
  }

  /** Structured relative interval until `dueAt` (for localized UI display). */
  function dueInterval(dueAt, now) {
    if (!Number.isFinite(dueAt) || dueAt <= 0) return { unit: 'now', value: 0 };
    const delta = dueAt - (now || Date.now());
    if (delta <= 0) return { unit: 'now', value: 0 };
    if (delta < 90000) return { unit: 'sec', value: Math.max(10, Math.round(delta / 1000)) };
    if (delta < 3600000) return { unit: 'min', value: Math.max(1, Math.round(delta / 60000)) };
    if (delta < DAY_MS) return { unit: 'hour', value: Math.max(1, Math.round(delta / 3600000)) };
    const days = delta / DAY_MS;
    return { unit: 'day', value: days >= 10 ? Math.round(days) : Number(days.toFixed(1)) };
  }

  function pct(part, whole) {
    if (!whole) return 0;
    return Math.round((part / whole) * 100);
  }

  function ratio(part, whole) {
    if (!whole) return 0;
    return part / whole;
  }

  /** Deterministic small PRNG (mulberry32) for tests and seeded shuffles. */
  function seededRng(seed) {
    let a = (seed >>> 0) || 0x9e3779b9;
    return function rng() {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function randInt(n, rng) {
    return Math.floor((rng || Math.random)() * n);
  }

  function shuffle(arr, rng) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i -= 1) {
      const j = randInt(i + 1, rng);
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function pickOne(arr, rng) {
    if (!arr.length) return null;
    return arr[randInt(arr.length, rng)];
  }

  function deepClone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  // ==========================================================================
  // 2. case metadata, palettes and SVG layout data
  // ==========================================================================

  /** Display order (also the natural teaching order of the orientation patterns). */
  const GROUPS = [
    { key: 'O', color: '#ff9500', color2: '#ffb340' },
    { key: 'T', color: '#32ade6', color2: '#64d2ff' },
    { key: 'U', color: '#af52de', color2: '#bf5af2' },
    { key: 'L', color: '#34c759', color2: '#30d158' },
    { key: 'S', color: '#ff3b30', color2: '#ff6961' },
    { key: 'aS', color: '#ff2d55', color2: '#ff6482' },
    { key: 'H', color: '#0071e3', color2: '#0a84ff' },
    { key: 'Pi', color: '#ffcc00', color2: '#ffd60a' },
  ];
  const GROUP_ORDER = GROUPS.map((g) => g.key);
  /** Learning order from the two-week plan; O lands on day 1 as part of the 2-look base. */
  const PLAN_ORDER = ['T', 'U', 'L', 'S', 'aS', 'H', 'Pi', 'O'];
  const GROUP_BY_KEY = Object.fromEntries(GROUPS.map((g) => [g.key, g]));

  /** U-layer corner positions used by validation/signatures.json (caseState order). */
  const POS_ORDER = ['URF', 'UFL', 'ULB', 'UBR'];
  /** Kociemba corner face order: the U/D-colour sticker points at face order[twist]. */
  const FACE_ORDER = {
    URF: ['U', 'R', 'F'],
    UFL: ['U', 'F', 'L'],
    ULB: ['U', 'L', 'B'],
    UBR: ['U', 'B', 'R'],
  };

  /**
   * Sticker colour of every cube face.
   * `anki` reproduces the user's own Anki diagrams (yellow U, white D, blue F,
   * green B, red R, orange L). `standard` is the classic white-top scheme.
   * A custom scheme is derived from the cube's top + front colour (see
   * `paletteFromSettings`), so the diagram always matches the physical cube.
   */
  const PALETTES = {
    anki: { U: '#ffd94a', D: '#f4f4f4', F: '#2f7fe0', B: '#2fbf71', R: '#e8443f', L: '#ff9f2e' },
    standard: { U: '#f4f4f4', D: '#ffd94a', F: '#2fbf71', B: '#2f7fe0', R: '#e8443f', L: '#ff9f2e' },
  };
  const PALETTE_KEYS = ['anki', 'standard'];
  const PRESET_COLORS = { anki: { top: 'yellow', front: 'blue' }, standard: { top: 'white', front: 'green' } };
  const COLOR_HEX = {
    white: '#f4f4f4',
    yellow: '#ffd94a',
    red: '#e8443f',
    orange: '#ff9f2e',
    green: '#2fbf71',
    blue: '#2f7fe0',
  };
  const COLOR_IDS = ['white', 'yellow', 'red', 'orange', 'green', 'blue'];
  const OPPOSITE_COLOR = { white: 'yellow', yellow: 'white', red: 'orange', orange: 'red', green: 'blue', blue: 'green' };
  /** Reference cube orientation: which direction each colour points at on a solved standard cube. */
  const COLOR_DIRS = {
    white: [0, 1, 0], yellow: [0, -1, 0],
    green: [0, 0, 1], blue: [0, 0, -1],
    red: [1, 0, 0], orange: [-1, 0, 0],
  };
  const FACE_DIRS = {
    U: [0, 1, 0], D: [0, -1, 0], F: [0, 0, 1], B: [0, 0, -1], R: [1, 0, 0], L: [-1, 0, 0],
  };
  const DIR_TO_FACE = Object.fromEntries(Object.entries(FACE_DIRS).map(([face, dir]) => [dir.join(','), face]));

  function matMul3(A, B) {
    return [
      [A[0][0] * B[0][0] + A[0][1] * B[1][0] + A[0][2] * B[2][0], A[0][0] * B[0][1] + A[0][1] * B[1][1] + A[0][2] * B[2][1], A[0][0] * B[0][2] + A[0][1] * B[1][2] + A[0][2] * B[2][2]],
      [A[1][0] * B[0][0] + A[1][1] * B[1][0] + A[1][2] * B[2][0], A[1][0] * B[0][1] + A[1][1] * B[1][1] + A[1][2] * B[2][1], A[1][0] * B[0][2] + A[1][1] * B[1][2] + A[1][2] * B[2][2]],
      [A[2][0] * B[0][0] + A[2][1] * B[1][0] + A[2][2] * B[2][0], A[2][0] * B[0][1] + A[2][1] * B[1][1] + A[2][2] * B[2][1], A[2][0] * B[0][2] + A[2][1] * B[1][2] + A[2][2] * B[2][2]],
    ];
  }
  function matVec3(A, v) {
    return [
      A[0][0] * v[0] + A[0][1] * v[1] + A[0][2] * v[2],
      A[1][0] * v[0] + A[1][1] * v[1] + A[1][2] * v[2],
      A[2][0] * v[0] + A[2][1] * v[1] + A[2][2] * v[2],
    ];
  }
  const RX90 = [[1, 0, 0], [0, 0, -1], [0, 1, 0]];
  const RY90 = [[0, 0, 1], [0, 1, 0], [-1, 0, 0]];
  const RZ90 = [[0, -1, 0], [1, 0, 0], [0, 0, 1]];
  /** The 24 orientation-preserving orientations of a cube (integer rotation matrices). */
  const CUBE_ROTATIONS = (() => {
    const identity = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    const key = (m) => m.map((row) => row.join(',')).join(';');
    const queue = [identity];
    const seen = new Set([key(identity)]);
    const out = [];
    while (queue.length) {
      const matrix = queue.shift();
      out.push(matrix);
      [RX90, RY90, RZ90].forEach((turn) => {
        const next = matMul3(turn, matrix);
        const nextKey = key(next);
        if (!seen.has(nextKey)) {
          seen.add(nextKey);
          queue.push(next);
        }
      });
    }
    return out;
  })();

  /**
   * Build a full six-face palette from the cube's top (U) and front (F) colours.
   * The remaining faces follow from the cube's orientation handedness. Returns
   * null when the pair cannot exist on a real cube (same hue or opposite faces).
   */
  function customPalette(topColor, frontColor) {
    if (!COLOR_HEX[topColor] || !COLOR_HEX[frontColor]) return null;
    if (topColor === frontColor || OPPOSITE_COLOR[topColor] === frontColor) return null;
    const rot = CUBE_ROTATIONS.find((matrix) => {
      const top = matVec3(matrix, COLOR_DIRS[topColor]);
      const front = matVec3(matrix, COLOR_DIRS[frontColor]);
      return top.join(',') === '0,1,0' && front.join(',') === '0,0,1';
    });
    if (!rot) return null;
    const palette = {};
    COLOR_IDS.forEach((color) => {
      const dir = matVec3(rot, COLOR_DIRS[color]);
      const face = DIR_TO_FACE[dir.join(',')];
      if (face) palette[face] = COLOR_HEX[color];
    });
    return Object.keys(palette).length === 6 ? palette : null;
  }

  /** Resolve a palette name, palette object or settings object into a face->hex palette. */
  function resolvePalette(palette) {
    if (typeof palette === 'string') return PALETTES[palette] || PALETTES.anki;
    if (palette && typeof palette === 'object') {
      if (palette.settings) return paletteFromSettings(palette.settings);
      if (palette.U && palette.D) return palette;
    }
    return PALETTES.anki;
  }

  /** Palette for the current settings: preset scheme or a custom top/front pair. */
  function paletteFromSettings(settings) {
    const s = settings || {};
    const scheme = s.palette || 'anki';
    if (scheme === 'custom') {
      const custom = customPalette(s.topColor || 'yellow', s.frontColor || 'blue');
      if (custom) return custom;
      const fallback = PRESET_COLORS.anki;
      return customPalette(fallback.top, fallback.front) || PALETTES.anki;
    }
    const preset = PRESET_COLORS[scheme] || PRESET_COLORS.anki;
    return customPalette(preset.top, preset.front) || PALETTES[scheme] || PALETTES.anki;
  }

  /** Face colours currently used, as a stable key for memoisation. */
  function paletteKey(palette) {
    const p = resolvePalette(palette);
    return ['U', 'D', 'F', 'B', 'R', 'L'].map((face) => p[face]).join('|');
  }

  const UNKNOWN_FILL = '#3b4252';
  const STICKER_STROKE = '#0b1220';
  const CUBE_BASE_FILL = '#1c1c1e';

  /** Soft recognition target: slower correct answers do not build mastery streak. */
  const RECOG_TARGET_MS = 2000;
  /** Mastery needs three consecutive fast answers across at least two different days. */
  const MASTERY_MIN_STREAK = 3;
  const MASTERY_MIN_DAYS = 2;

  /** AUF label for a pre-rotation k: the U turn needed before the alg. */
  function aufLabel(k) {
    const n = ((k % 4) + 4) % 4;
    if (n === 0) return '';
    if (n === 1) return "U'";
    if (n === 2) return 'U2';
    return 'U';
  }

  /** Prepend the leading AUF turn (when non-zero) so executing the displayed moves solves the scrambled state directly. */
  function solveAlgWithAuf(alg, auf) {
    const prefix = aufLabel(auf || 0);
    if (!alg) return prefix;
    return prefix ? `${prefix} ${alg}` : alg;
  }

  const ALG_TRIGGERS = [
    { name: 'Sune', seq: ['R', 'U', "R'", 'U', 'R', 'U2', "R'"] },
    { name: 'Anti-Sune', seq: ['R', 'U2', "R'", "U'", 'R', "U'", "R'"] },
    { name: 'Niklas', seq: ['R', "U'", "L'", 'U', "R'", "U'", 'L'] },
    { name: 'Niklas-L', seq: ["L'", 'U', 'R', "U'", 'L', 'U', "R'"] },
    { name: 'Sexy', seq: ['R', 'U', "R'", "U'"] },
    { name: 'Inv-Sexy', seq: ['U', 'R', "U'", "R'"] },
    { name: 'L-Sexy', seq: ["L'", "U'", 'L', 'U'] },
    { name: 'r-Sexy', seq: ['r', 'U', "R'", "U'"] },
    { name: 'r-InvSexy', seq: ['U', 'R', "U'", "r'"] },
    { name: 'Sledge', seq: ["R'", 'F', 'R', "F'"] },
    { name: 'L-Sledge', seq: ['L', "F'", "L'", 'F'] },
    { name: 'Hedge', seq: ['F', "R'", "F'", 'R'] },
    { name: 'r-Hedge', seq: ['F', "R'", "F'", 'r'] },
    { name: null, seq: ["r'", "D'", 'r'] },
    { name: null, seq: ["r'", 'D', 'r'] },
    { name: null, seq: ['r', 'U', "r'"] },
    { name: null, seq: ['r', "U'", "r'"] },
    { name: null, seq: ["r'", 'U', 'r'] },
    { name: null, seq: ["r'", "U'", 'r'] },
    { name: null, seq: ['r2', "D'", 'r'] },
    { name: null, seq: ["r'", 'D', 'r2'] },
    { name: null, seq: ['R2', 'D', "R'"] },
    { name: null, seq: ["R2", "D'", 'R'] },
    { name: null, seq: ['R', "D'", 'R' ] },
    { name: null, seq: ["R'", 'D', 'R'] },
  ];

  /** Split an algorithm string into memorable trigger/commutator chunks while keeping exact move text. */
  function algChunks(alg) {
    const raw = (alg || '').trim().split(/\s+/).filter(Boolean);
    const norm = (tok) => tok.replace("2'", '2');
    const out = [];
    let plain = [];
    const flushPlain = () => {
      while (plain.length > 0) {
        if (plain.length <= 4) {
          out.push({ label: null, tokens: plain });
          plain = [];
        } else {
          out.push({ label: null, tokens: plain.slice(0, 3) });
          plain = plain.slice(3);
        }
      }
    };
    let i = 0;
    while (i < raw.length) {
      let matched = null;
      for (let tIdx = 0; tIdx < ALG_TRIGGERS.length; tIdx += 1) {
        const trig = ALG_TRIGGERS[tIdx];
        if (i + trig.seq.length <= raw.length) {
          let ok = true;
          for (let j = 0; j < trig.seq.length; j += 1) {
            if (norm(raw[i + j]) !== trig.seq[j]) { ok = false; break; }
          }
          if (ok) { matched = trig; break; }
        }
      }
      if (matched) {
        flushPlain();
        out.push({ label: matched.name, tokens: raw.slice(i, i + matched.seq.length) });
        i += matched.seq.length;
      } else {
        plain.push(raw[i]);
        i += 1;
      }
    }
    flushPlain();
    return out;
  }

  /** The U turn that recreates a displayed AUF state from the plain case (scramble suffix). */
  function aufScrambleToken(k) {
    const n = ((k % 4) + 4) % 4;
    if (n === 0) return null;
    return { base: 'U', turns: n === 2 ? 2 : 1, prime: n === 3 };
  }

  // ---- alg parsing: the inverse of a formula sets the case up from solved ------

  const MOVE_BASES = 'RLUDFBrludfbMESxyz';
  function parseAlg(text) {
    const cleaned = String(text || '')
      .replace(/[\u2019\u2018]/g, "'")
      .replace(/[()]/g, ' ');
    const tokens = [];
    cleaned.split(/\s+/).forEach((raw) => {
      const token = raw.replace(/[,;]/g, '');
      if (!token) return;
      const match = /^([RLUDFBrludfbMESxyz])(2?)('?)$/.exec(token);
      if (!match) return;
      tokens.push({ base: match[1], turns: match[2] ? 2 : 1, prime: match[2] ? false : match[3] === "'" });
    });
    return tokens;
  }

  function invertTokens(tokens) {
    return tokens.slice().reverse().map((token) => ({
      base: token.base,
      turns: token.turns === 2 ? 2 : 1,
      prime: token.turns === 2 ? false : !token.prime,
    }));
  }

  function tokenAmount(token) {
    return token.turns === 2 ? 2 : token.prime ? 3 : 1;
  }

  /** Merge adjacent turns of the same layer (U U2 -> U', M' M2 -> M, U U' -> gone). */
  function simplifyTokens(tokens) {
    const stack = [];
    (tokens || []).forEach((token) => {
      const amount = tokenAmount(token);
      if (stack.length && stack[stack.length - 1].base === token.base) {
        const previous = stack.pop();
        const total = (tokenAmount(previous) + amount) % 4;
        if (total === 0) return;
        if (total === 2) stack.push({ base: token.base, turns: 2, prime: false });
        else stack.push({ base: token.base, turns: 1, prime: total === 3 });
      } else {
        stack.push(token);
      }
    });
    return stack;
  }

  function tokensToString(tokens) {
    return tokens.map((token) => (token.turns === 2 ? `${token.base}2` : `${token.base}${token.prime ? "'" : ''}`)).join(' ');
  }

  /** Scramble from a solved cube into a case state (optionally with a random AUF). */
  function scrambleFor(caseObj, auf) {
    if (!caseObj || !caseObj.alg) return '';
    const tokens = invertTokens(parseAlg(caseObj.alg));
    const suffix = aufScrambleToken(auf || 0);
    if (suffix) tokens.push(suffix);
    return tokensToString(simplifyTokens(tokens));
  }

  /** Simplify any scramble/algorithm string (merge adjacent same-layer turns, cancel pairs). */
  function simplifyAlgText(text) {
    return tokensToString(simplifyTokens(parseAlg(text)));
  }

  /** Inverse of a pure alg as a string (used by tests and the learn card). */
  function inverseAlg(text) {
    return tokensToString(invertTokens(parseAlg(text)));
  }

  // ---- full 3x3 facelet model: arbitrary imported algorithms ----------------
  // The built-in CMLL renderer only needs U-layer corners + solved blocks.
  // Imported algorithm sets can touch any layer, so these helpers simulate a
  // complete 54-sticker cube (6 faces x 3x3) using the same geometric
  // conventions as CUBE3D below. Sticker colours are face letters (U/R/F/D/L/B).

  const FACELET_FACES = ['U', 'R', 'F', 'D', 'L', 'B'];
  const FACELET_VECTORS = {
    U: [0, 1, 0], R: [1, 0, 0], F: [0, 0, 1],
    D: [0, -1, 0], L: [-1, 0, 0], B: [0, 0, -1],
  };

  /** Rotate an integer 3D vector around an axis by +90° (dir=1) or -90° (dir=-1). */
  function rotateFaceletVector(v, axis, dir) {
    if (axis === 'x') return dir === 1 ? [v[0], -v[2], v[1]] : [v[0], v[2], -v[1]];
    if (axis === 'y') return dir === 1 ? [v[2], v[1], -v[0]] : [-v[2], v[1], v[0]];
    return dir === 1 ? [-v[1], v[0], v[2]] : [v[1], -v[0], v[2]];
  }

  /** Cubie position + outward normal of one facelet (row/col 0..2, row 0 = top). */
  function faceletCell(face, row, col) {
    const r = row - 1;
    const c = col - 1;
    if (face === 'U') return { pos: [c, 1, r], normal: FACELET_VECTORS.U };
    if (face === 'D') return { pos: [c, -1, -r], normal: FACELET_VECTORS.D };
    if (face === 'F') return { pos: [c, -r, 1], normal: FACELET_VECTORS.F };
    if (face === 'B') return { pos: [-c, -r, -1], normal: FACELET_VECTORS.B };
    if (face === 'R') return { pos: [1, -r, -c], normal: FACELET_VECTORS.R };
    return { pos: [-1, -r, c], normal: FACELET_VECTORS.L };
  }

  const FACELET_TABLE = (() => {
    const coords = [];
    const byKey = new Map();
    FACELET_FACES.forEach((face) => {
      for (let row = 0; row < 3; row += 1) {
        for (let col = 0; col < 3; col += 1) {
          const cell = faceletCell(face, row, col);
          const index = coords.length;
          coords.push({ face, normal: cell.normal, pos: cell.pos });
          byKey.set(`${cell.normal.join(',')}|${cell.pos.join(',')}`, index);
        }
      }
    });
    return { coords, byKey, solved: coords.map((coord) => coord.face) };
  })();

  function solvedFacelets() {
    return FACELET_TABLE.solved.join('');
  }

  /**
   * Move specs use standard Singmaster directions (clockwise looking at that
   * face from outside). Lower-case R/L/U/D/F/B are wide moves; M/E/S slices
   * follow L/D/F; x/y/z are whole-cube rotations following R/U/F.
   */
  const FACE_MOVE_SPEC = {
    R: { axis: 'x', dir: -1, layer: (p) => p[0] === 1 },
    L: { axis: 'x', dir: 1, layer: (p) => p[0] === -1 },
    U: { axis: 'y', dir: -1, layer: (p) => p[1] === 1 },
    D: { axis: 'y', dir: 1, layer: (p) => p[1] === -1 },
    F: { axis: 'z', dir: -1, layer: (p) => p[2] === 1 },
    B: { axis: 'z', dir: 1, layer: (p) => p[2] === -1 },
    r: { axis: 'x', dir: -1, layer: (p) => p[0] >= 0 },
    l: { axis: 'x', dir: 1, layer: (p) => p[0] <= 0 },
    u: { axis: 'y', dir: -1, layer: (p) => p[1] >= 0 },
    d: { axis: 'y', dir: 1, layer: (p) => p[1] <= 0 },
    f: { axis: 'z', dir: -1, layer: (p) => p[2] >= 0 },
    b: { axis: 'z', dir: 1, layer: (p) => p[2] <= 0 },
    M: { axis: 'x', dir: 1, layer: (p) => p[0] === 0 },
    E: { axis: 'y', dir: 1, layer: (p) => p[1] === 0 },
    S: { axis: 'z', dir: -1, layer: (p) => p[2] === 0 },
    x: { axis: 'x', dir: -1, layer: () => true },
    y: { axis: 'y', dir: -1, layer: () => true },
    z: { axis: 'z', dir: -1, layer: () => true },
  };

  /** Apply one parsed move token to a 54-char facelet string (returns a new string). */
  function applyFaceletMove(state, token) {
    const spec = FACE_MOVE_SPEC[token.base];
    if (!spec) return state;
    let cur = String(state).split('');
    if (cur.length !== 54) cur = FACELET_TABLE.solved.slice();
    const amount = tokenAmount(token);
    for (let step = 0; step < amount; step += 1) {
      const next = cur.slice();
      FACELET_TABLE.coords.forEach((coord, index) => {
        if (!spec.layer(coord.pos)) return;
        const pos = rotateFaceletVector(coord.pos, spec.axis, spec.dir);
        const normal = rotateFaceletVector(coord.normal, spec.axis, spec.dir);
        const target = FACELET_TABLE.byKey.get(`${normal.join(',')}|${pos.join(',')}`);
        if (target != null) next[target] = cur[index];
      });
      cur = next;
    }
    return cur.join('');
  }

  /** Apply an alg (text or token list) to a facelet state. */
  function applyAlgToFacelets(facelets, alg) {
    let tokens;
    if (typeof alg === 'string') {
      const parsed = parseAlgStrict(alg);
      if (!parsed.ok) return null;
      tokens = parsed.tokens;
    } else {
      tokens = Array.isArray(alg) ? alg : [];
    }
    let state = typeof facelets === 'string' ? facelets : (facelets || []).join('');
    tokens.forEach((token) => { state = applyFaceletMove(state, token); });
    return state;
  }

  /** True when every face shows a single colour (solved or a whole-cube rotation). */
  function isUniformFacelets(facelets) {
    const state = String(facelets || '');
    if (state.length !== 54) return true;
    for (let face = 0; face < 6; face += 1) {
      const start = face * 9;
      for (let i = 1; i < 9; i += 1) {
        if (state[start + i] !== state[start]) return false;
      }
    }
    return true;
  }

  /**
   * Strict tokenizer for imported algorithms. Accepts standard Singmaster
   * faces, wide moves (r or Rw), slices (M/E/S), rotations (x/y/z), and
   * prime / 2 / 2' suffixes. Grouping brackets are ignored; anything else is
   * rejected with a positional error so the import UI can point at the token.
   */
  function parseAlgStrict(text) {
    const raw = String(text == null ? '' : text);
    if (raw.length > 400) return { ok: false, error: { code: 'alg-too-long', max: 400 } };
    const cleaned = raw
      .replace(/[\u2019\u2018\u0060]/g, "'")
      .replace(/[()\[\]{}]/g, ' ')
      .replace(/[,;]/g, ' ');
    const parts = cleaned.trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return { ok: false, error: { code: 'empty-alg' } };
    const tokens = [];
    for (let i = 0; i < parts.length; i += 1) {
      const rawTok = parts[i];
      const match = /^([RLUDFBrludfbMESxyzXYZ])(w)?(.*)$/.exec(rawTok);
      if (!match) return { ok: false, error: { code: 'invalid-token', token: rawTok, tokenIndex: i } };
      let base = match[1];
      const suffix = match[3];
      if (match[2]) {
        if ('RLUDFB'.indexOf(base) < 0) return { ok: false, error: { code: 'invalid-token', token: rawTok, tokenIndex: i } };
        base = base.toLowerCase();
      }
      if ('XYZ'.indexOf(base) >= 0) base = base.toLowerCase();
      if (suffix === '') tokens.push({ base, turns: 1, prime: false });
      else if (suffix === "'") tokens.push({ base, turns: 1, prime: true });
      else if (suffix === '2' || suffix === "2'") tokens.push({ base, turns: 2, prime: false });
      else return { ok: false, error: { code: 'invalid-token', token: rawTok, tokenIndex: i } };
    }
    return { ok: true, tokens, alg: tokensToString(tokens) };
  }

  /** Facelets of the case solved by `alg`: inverse(alg) applied to a solved cube. */
  function customFaceletsForAlg(alg) {
    const parsed = parseAlgStrict(alg);
    if (!parsed.ok) return null;
    return applyAlgToFacelets(solvedFacelets(), invertTokens(parsed.tokens));
  }

  // ---- scenario setup: randomise the free LSE edges, keep the corner case ----

  /** One random turn of one given LSE layer (U or M), amount 1 / 2 / prime. */
  function randomLseToken(rng, base) {
    const layer = base === 'M' ? 'M' : 'U';
    const roll = Math.floor((rng || Math.random)() * 3);
    if (roll === 0) return { base: layer, turns: 1, prime: false };
    if (roll === 1) return { base: layer, turns: 2, prime: false };
    return { base: layer, turns: 1, prime: true };
  }

  /** Net U-layer quarter-turn exponent of a token list (M moves do not touch corners). */
  function uExponent(tokens) {
    return (tokens || []).reduce((total, token) => {
      if (token.base !== 'U') return total;
      const amount = token.turns === 2 ? 2 : token.prime ? 3 : 1;
      return (total + amount) % 4;
    }, 0);
  }

  function uTokenFor(exponent) {
    if (exponent === 0) return null;
    if (exponent === 1) return { base: 'U', turns: 1, prime: false };
    if (exponent === 2) return { base: 'U', turns: 2, prime: false };
    return { base: 'U', turns: 1, prime: true };
  }

  /**
   * Build a full setup scramble for one CMLL case in a random "application
   * scenario": the two blocks and all fixed pieces stay solved, the corner
   * state is exactly `U^auf · C`, and the six LSE edges are scrambled to a
   * random state (as they are in a real solve, where CMLL does NOT solve the
   * whole cube). Each call produces a different setup for the same case.
   *
   * returns { scramble, tokens, suffix, netU, correction, auf }
   */
  function scrambleScenario(caseObj, auf, opts) {
    const o = opts || {};
    const rng = o.rng || Math.random;
    const base = invertTokens(parseAlg(caseObj.alg));
    const suffix = [];
    const length = 10 + Math.floor(rng() * 5);
    let previousBase = null;
    for (let index = 0; index < length; index += 1) {
      // Alternate the layer so the simplified word keeps its length (no same-layer
      // cancellations inside the LSE part; only the final AUF correction can merge).
      const base = previousBase === 'U' ? 'M' : previousBase === 'M' ? 'U' : (rng() < 0.5 ? 'U' : 'M');
      suffix.push(randomLseToken(rng, base));
      previousBase = base;
    }
    const netU = uExponent(suffix);
    const target = ((Number(auf) || 0) % 4 + 4) % 4;
    const correction = (target - netU + 4) % 4;
    const finalSuffix = suffix.slice();
    const uCorrection = uTokenFor(correction);
    if (uCorrection) finalSuffix.push(uCorrection);
    const tokens = simplifyTokens(base.concat(finalSuffix));
    return {
      scramble: tokensToString(tokens),
      tokens,
      suffix: simplifyTokens(finalSuffix),
      netU,
      correction,
      auf: target,
    };
  }

  /** Setup scramble used by the UI: random LSE edges when enabled, otherwise the fixed representative. */
  function setupScramble(caseObj, auf, opts) {
    const o = opts || {};
    if (caseObj && caseObj.custom) {
      // Imported algorithms are self-contained: inverse(alg) from solved is the
      // exact case. Random AUF / random LSE slices belong to the built-in CMLL
      // model and would change (or break) arbitrary imported algorithms.
      return { scramble: scrambleFor(caseObj, 0), auf: 0, randomEdges: false };
    }
    if (o.randomEdges === false) {
      return { scramble: scrambleFor(caseObj, auf), auf: ((Number(auf) || 0) % 4 + 4) % 4, randomEdges: false };
    }
    const result = scrambleScenario(caseObj, auf, o);
    result.randomEdges = true;
    return result;
  }

  /**
   * Rotate a corner case state by U^k (k quarter turns).
   * U maps position index i -> i+1 (URF -> UFL -> ULB -> UBR); twists are invariant.
   */
  function aufCorner(corner, k) {
    const n = ((k % 4) + 4) % 4;
    const perm = [];
    const twist = [];
    for (let i = 0; i < 4; i += 1) {
      const j = (i - n + 4) % 4;
      perm.push(corner.perm[j]);
      twist.push(corner.twist[j]);
    }
    return { perm, twist };
  }

  /**
   * Color of every corner sticker of a U-layer corner state.
   * Returns { u: {URF..}, sides: { F: {...}, R: {...}, B: {...}, L: {...} } }
   * where side maps only contain the two corner stickers that face that side.
   */
  function caseCells(corner, paletteInput) {
    const palette = resolvePalette(paletteInput);
    const out = { u: {}, sides: { F: {}, R: {}, B: {}, L: {} } };
    for (let i = 0; i < 4; i += 1) {
      const pos = POS_ORDER[i];
      const piece = corner.perm[i];
      const twist = corner.twist[i];
      const posOrder = FACE_ORDER[pos];
      const homeOrder = FACE_ORDER[piece];
      if (!posOrder || !homeOrder) continue;
      const colorAt = (j) => palette[homeOrder[(((j - twist) % 3) + 3) % 3]];
      out.u[pos] = colorAt(0);
      ['F', 'R', 'B', 'L'].forEach((face) => {
        const j = posOrder.indexOf(face);
        if (j >= 0) out.sides[face][pos] = colorAt(j);
      });
    }
    return out;
  }

  /** Orientation-pattern class derived from the twist tuple (cyclic class). */
  const TWIST_CLASS = {
    '0,0,0,0': 'O',
    '0,0,1,2': 'T',
    '0,0,2,1': 'U',
    '0,1,0,2': 'L',
    '0,2,2,2': 'S',
    '0,1,1,1': 'aS',
    '1,2,1,2': 'H',
    '1,1,2,2': 'Pi',
  };

  function groupFromTwist(twist) {
    const n = twist.length;
    for (let r = 0; r < n; r += 1) {
      const rotated = twist.map((_, i) => twist[(i + r) % n]).join(',');
      if (TWIST_CLASS[rotated]) return TWIST_CLASS[rotated];
    }
    return null;
  }

  // ---- 2D folded "net" layout (matches the user's Anki diagrams) -----------

  const NET = { cell: 44, gap: 4, pad: 6, u0: 90, flap: 40, right: 236, lower: 236 };

  function netCells(corner, paletteKey) {
    const cells = caseCells(corner, paletteKey);
    const cell = NET.cell;
    const step = cell + NET.gap;
    const out = [];
    const cornerCols = [0, 2];
    const rowOf = { ULB: 0, UBR: 0, UFL: 2, URF: 2 };
    const colOf = { ULB: 0, UFL: 0, UBR: 2, URF: 2 };
    // U face 3x3: corners coloured, edges + centre unknown.
    for (let r = 0; r < 3; r += 1) {
      for (let c = 0; c < 3; c += 1) {
        const x = NET.u0 + c * step;
        const y = NET.u0 + r * step;
        let color = UNKNOWN_FILL;
        let kind = 'unknown';
        POS_ORDER.forEach((pos) => {
          if (rowOf[pos] === r && colOf[pos] === c) {
            color = cells.u[pos];
            kind = 'corner';
          }
        });
        out.push({ key: `u-${r}-${c}`, x, y, w: cell, h: cell, color, kind });
      }
    }
    // F flap (below): UFL, edge, UFR
    out.push(
      { key: 'f-left', x: NET.u0, y: NET.lower, w: cell, h: cell, color: cells.sides.F.UFL, kind: 'corner' },
      { key: 'f-mid', x: NET.u0 + step, y: NET.lower, w: cell, h: cell, color: UNKNOWN_FILL, kind: 'unknown' },
      { key: 'f-right', x: NET.u0 + 2 * step, y: NET.lower, w: cell, h: cell, color: cells.sides.F.URF, kind: 'corner' },
    );
    // B flap (above): ULB, edge, UBR
    out.push(
      { key: 'b-left', x: NET.u0, y: NET.flap - 8, w: cell, h: cell, color: cells.sides.B.ULB, kind: 'corner' },
      { key: 'b-mid', x: NET.u0 + step, y: NET.flap - 8, w: cell, h: cell, color: UNKNOWN_FILL, kind: 'unknown' },
      { key: 'b-right', x: NET.u0 + 2 * step, y: NET.flap - 8, w: cell, h: cell, color: cells.sides.B.UBR, kind: 'corner' },
    );
    // L flap (left, top -> bottom): ULB, edge, UFL
    out.push(
      { key: 'l-top', x: NET.flap - 8, y: NET.u0, w: cell, h: cell, color: cells.sides.L.ULB, kind: 'corner' },
      { key: 'l-mid', x: NET.flap - 8, y: NET.u0 + step, w: cell, h: cell, color: UNKNOWN_FILL, kind: 'unknown' },
      { key: 'l-bot', x: NET.flap - 8, y: NET.u0 + 2 * step, w: cell, h: cell, color: cells.sides.L.UFL, kind: 'corner' },
    );
    // R flap (right, top -> bottom): UBR, edge, UFR
    out.push(
      { key: 'r-top', x: NET.right, y: NET.u0, w: cell, h: cell, color: cells.sides.R.UBR, kind: 'corner' },
      { key: 'r-mid', x: NET.right, y: NET.u0 + step, w: cell, h: cell, color: UNKNOWN_FILL, kind: 'unknown' },
      { key: 'r-bot', x: NET.right, y: NET.u0 + 2 * step, w: cell, h: cell, color: cells.sides.R.URF, kind: 'corner' },
    );
    return { viewBox: '0 0 320 320', cells: out, cornerCount: out.filter((c) => c.kind === 'corner').length };
  }

  // ---- pseudo-3D isometric cube layout (U + F + R, like looking at a real cube) --

  const ISO = {
    ULB: [160, 48],
    UBR: [268, 102],
    UFL: [52, 102],
    UFR: [160, 156],
    drop: 108,
  };

  function bilinear(p00, p10, p01, p11, u, v) {
    const topX = p00[0] + (p10[0] - p00[0]) * u;
    const topY = p00[1] + (p10[1] - p00[1]) * u;
    const botX = p01[0] + (p11[0] - p01[0]) * u;
    const botY = p01[1] + (p11[1] - p01[1]) * u;
    return [topX + (botX - topX) * v, topY + (botY - topY) * v];
  }

  function isoFaceQuad(p00, p10, p01, p11, row, col) {
    const u1 = col / 3;
    const u2 = (col + 1) / 3;
    const v1 = row / 3;
    const v2 = (row + 1) / 3;
    const a = bilinear(p00, p10, p01, p11, u1, v1);
    const b = bilinear(p00, p10, p01, p11, u2, v1);
    const c = bilinear(p00, p10, p01, p11, u2, v2);
    const d = bilinear(p00, p10, p01, p11, u1, v2);
    return [a, b, c, d];
  }

  function isoCells(corner, paletteInput) {
    const cells = caseCells(corner, paletteInput);
    const palette = resolvePalette(paletteInput);
    const polys = [];
    const push = (points, fill, kind, opacity) => polys.push({ points, fill, kind, opacity: opacity == null ? 1 : opacity });
    const fmt = (pts) => pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');

    // Top face: p00 = ULB (far), p10 = UBR, p01 = UFL, p11 = UFR.
    const uQuad = { p00: ISO.ULB, p10: ISO.UBR, p01: ISO.UFL, p11: ISO.UFR };
    const uGrid = {
      ULB: [0, 0], UB: [0, 1], UBR: [0, 2],
      UL: [1, 0], U: [1, 1], UR: [1, 2],
      UFL: [2, 0], UF: [2, 1], URF: [2, 2],
    };
    Object.keys(uGrid).forEach((name) => {
      const [r, c] = uGrid[name];
      const points = isoFaceQuad(uQuad.p00, uQuad.p10, uQuad.p01, uQuad.p11, r, c);
      const color = cells.u[name] || UNKNOWN_FILL;
      push(points, color, cells.u[name] ? 'corner' : 'unknown', 1);
    });

    // F face: top row = UFL, UF, UFR; solved block below.
    const fQuad = {
      p00: ISO.UFL,
      p10: ISO.UFR,
      p01: [ISO.UFL[0], ISO.UFL[1] + ISO.drop],
      p11: [ISO.UFR[0], ISO.UFR[1] + ISO.drop],
    };
    for (let r = 0; r < 3; r += 1) {
      for (let c = 0; c < 3; c += 1) {
        const points = isoFaceQuad(fQuad.p00, fQuad.p10, fQuad.p01, fQuad.p11, r, c);
        if (r === 0) {
          if (c === 0) push(points, cells.sides.F.UFL, 'corner', 1);
          else if (c === 2) push(points, cells.sides.F.URF, 'corner', 1);
          else push(points, UNKNOWN_FILL, 'unknown', 1);
        } else {
          push(points, palette.F, 'block', 1);
        }
      }
    }

    // R face: top row = UFR, UR, UBR; solved block below.
    const rQuad = {
      p00: ISO.UFR,
      p10: ISO.UBR,
      p01: [ISO.UFR[0], ISO.UFR[1] + ISO.drop],
      p11: [ISO.UBR[0], ISO.UBR[1] + ISO.drop],
    };
    for (let r = 0; r < 3; r += 1) {
      for (let c = 0; c < 3; c += 1) {
        const points = isoFaceQuad(rQuad.p00, rQuad.p10, rQuad.p01, rQuad.p11, r, c);
        if (r === 0) {
          if (c === 0) push(points, cells.sides.R.URF, 'corner', 1);
          else if (c === 2) push(points, cells.sides.R.UBR, 'corner', 1);
          else push(points, UNKNOWN_FILL, 'unknown', 1);
        } else {
          push(points, palette.R, 'block', 1);
        }
      }
    }

    // Cube outline for a crisp silhouette.
    const outline = fmt([
      ISO.ULB,
      ISO.UBR,
      [ISO.UBR[0], ISO.UBR[1] + ISO.drop],
      [ISO.UFR[0], ISO.UFR[1] + ISO.drop],
      [ISO.UFL[0], ISO.UFL[1] + ISO.drop],
      ISO.UFL,
    ]);
    return {
      viewBox: '0 0 320 320',
      polys,
      outline,
      centered: true,
    };
  }

  // ---- true 3D cube view: perspective projection + orbitable viewpoint -------

  const CUBE3D = {
    scale: 72,
    perspective: 8,
    cx: 160,
    cy: 162,
    /** screen-right and screen-down axes for each face, as seen from outside. */
    grid: {
      U: { normal: [0, 1, 0], u: [1, 0, 0], v: [0, 0, 1] },
      D: { normal: [0, -1, 0], u: [1, 0, 0], v: [0, 0, -1] },
      F: { normal: [0, 0, 1], u: [1, 0, 0], v: [0, -1, 0] },
      B: { normal: [0, 0, -1], u: [-1, 0, 0], v: [0, -1, 0] },
      R: { normal: [1, 0, 0], u: [0, 0, -1], v: [0, -1, 0] },
      L: { normal: [-1, 0, 0], u: [0, 0, 1], v: [0, -1, 0] },
    },
  };

  function add3(a, b, c) {
    return [a[0] + b[0] + c[0], a[1] + b[1] + c[1], a[2] + b[2] + c[2]];
  }

  function scale3(v, k) {
    return [v[0] * k, v[1] * k, v[2] * k];
  }

  /** Rotate a 3D point by yaw (around Y) then pitch (around X). */
  function orbitPoint(point, yaw, pitch) {
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);
    const x = point[0] * cy + point[2] * sy;
    const y = point[1];
    const z = -point[0] * sy + point[2] * cy;
    return [x, y * cp - z * sp, y * sp + z * cp];
  }

  function projectPoint(point, yaw, pitch) {
    const p = orbitPoint(point, yaw, pitch);
    const k = CUBE3D.perspective / (CUBE3D.perspective - p[2]);
    return [
      CUBE3D.cx + p[0] * CUBE3D.scale * k,
      CUBE3D.cy - p[1] * CUBE3D.scale * k,
    ];
  }

  function hexToRgb(hex) {
    const value = String(hex || '').replace('#', '');
    if (value.length !== 6) return { r: 128, g: 128, b: 128 };
    return {
      r: parseInt(value.slice(0, 2), 16),
      g: parseInt(value.slice(2, 4), 16),
      b: parseInt(value.slice(4, 6), 16),
    };
  }

  function shadeHex(hex, factor) {
    const { r, g, b } = hexToRgb(hex);
    const clampByte = (v) => Math.max(0, Math.min(255, Math.round(v)));
    return `rgb(${clampByte(r * factor)},${clampByte(g * factor)},${clampByte(b * factor)})`;
  }

  /** Sticker colour at one 3D cubie position for a given face. */
  function stickerColor3d(face, cubie, cornerCells, palette) {
    const x = Math.round(cubie[0]);
    const y = Math.round(cubie[1]);
    const z = Math.round(cubie[2]);
    const rank = Math.abs(x) + Math.abs(y) + Math.abs(z);
    if (rank <= 1) return palette[face];
    if (rank === 2) {
      if (y === 1) return UNKNOWN_FILL; // U-layer edges can be anywhere before LSE
      if (y === -1 && x === 0) return UNKNOWN_FILL; // DF / DB belong to LSE
      return palette[face]; // the two blocks are solved
    }
    if (y === 1) {
      const pos = x === 1 ? (z === 1 ? 'URF' : 'UBR') : (z === 1 ? 'UFL' : 'ULB');
      if (face === 'U') return cornerCells.u[pos] || UNKNOWN_FILL;
      return cornerCells.sides[face] ? cornerCells.sides[face][pos] || UNKNOWN_FILL : UNKNOWN_FILL;
    }
    return palette[face];
  }

  /**
   * Render the cube as a real 3D object seen through an orbitable camera.
   * Only the U layer carries unknown stickers (grey); block faces are solved
   * colours, so the picture matches a physical cube at the CMLL stage.
   *
   * opts: { yaw, pitch } in radians; yaw -0.55 / pitch 0.5 shows U+F+R.
   */
  function cube3dLayout(corner, paletteInput, opts) {
    const o = opts || {};
    const yaw = typeof o.yaw === 'number' ? o.yaw : -0.55;
    const pitch = typeof o.pitch === 'number' ? o.pitch : 0.5;
    const palette = resolvePalette(paletteInput);
    const cornerCells = caseCells(corner, palette);
    const baseFaces = [];
    const stickers = [];

    Object.keys(CUBE3D.grid).forEach((face) => {
      const spec = CUBE3D.grid[face];
      const rotatedNormal = orbitPoint(spec.normal, yaw, pitch);
      if (rotatedNormal[2] <= 0.02) return; // back-face cull
      const light = Math.max(0, rotatedNormal[0] * 0.32 + rotatedNormal[1] * 0.78 + rotatedNormal[2] * 0.54);
      const factor = 0.8 + 0.2 * light; // 0.8 .. 1.0
      const cornerQuad = [
        add3(spec.normal, spec.u, spec.v),
        add3(spec.normal, scale3(spec.u, -1), spec.v),
        add3(spec.normal, scale3(spec.u, -1), scale3(spec.v, -1)),
        add3(spec.normal, spec.u, scale3(spec.v, -1)),
      ].map((point) => projectPoint(point, yaw, pitch).map((value) => Number(value.toFixed(1))).join(','));
      baseFaces.push({ key: `base-${face}`, points: cornerQuad.join(' '), fill: shadeHex(CUBE_BASE_FILL, 1) });

      const half = 1 / 3 - 0.045;
      for (let row = 0; row < 3; row += 1) {
        for (let col = 0; col < 3; col += 1) {
          const center = add3(
            spec.normal,
            scale3(spec.u, (col - 1) * (2 / 3)),
            scale3(spec.v, (row - 1) * (2 / 3)),
          );
          const color = stickerColor3d(face, center, cornerCells, palette);
          const quad = [
            add3(center, scale3(spec.u, -half), scale3(spec.v, -half)),
            add3(center, scale3(spec.u, half), scale3(spec.v, -half)),
            add3(center, scale3(spec.u, half), scale3(spec.v, half)),
            add3(center, scale3(spec.u, -half), scale3(spec.v, half)),
          ];
          const rotatedCenter = orbitPoint(center, yaw, pitch);
          stickers.push({
            key: `${face}-${row}-${col}`,
            points: quad.map((point) => projectPoint(point, yaw, pitch).map((value) => Number(value.toFixed(1))).join(',')).join(' '),
            fill: shadeHex(color, factor),
            depth: rotatedCenter[2],
            unknown: color === UNKNOWN_FILL,
          });
        }
      }
    });

    stickers.sort((left, right) => left.depth - right.depth);
    return { viewBox: '0 0 320 320', baseFaces, stickers, yaw, pitch, kind: 'cube3d' };
  }

  /** Render a full 54-sticker state through the same 3D camera as cube3dLayout. */
  function facelet3dLayout(facelets, paletteInput, opts) {
    const o = opts || {};
    const yaw = typeof o.yaw === 'number' ? o.yaw : -0.55;
    const pitch = typeof o.pitch === 'number' ? o.pitch : 0.5;
    const palette = resolvePalette(paletteInput);
    const colors = typeof facelets === 'string' ? facelets.split('') : (facelets || []).slice();
    const baseFaces = [];
    const stickers = [];
    Object.keys(CUBE3D.grid).forEach((face) => {
      const spec = CUBE3D.grid[face];
      const rotatedNormal = orbitPoint(spec.normal, yaw, pitch);
      if (rotatedNormal[2] <= 0.02) return;
      const light = Math.max(0, rotatedNormal[0] * 0.32 + rotatedNormal[1] * 0.78 + rotatedNormal[2] * 0.54);
      const factor = 0.8 + 0.2 * light;
      const cornerQuad = [
        add3(spec.normal, spec.u, spec.v),
        add3(spec.normal, scale3(spec.u, -1), spec.v),
        add3(spec.normal, scale3(spec.u, -1), scale3(spec.v, -1)),
        add3(spec.normal, spec.u, scale3(spec.v, -1)),
      ].map((point) => projectPoint(point, yaw, pitch).map((value) => Number(value.toFixed(1))).join(','));
      baseFaces.push({ key: `base-${face}`, points: cornerQuad.join(' '), fill: shadeHex(CUBE_BASE_FILL, 1) });

      const half = 1 / 3 - 0.045;
      for (let row = 0; row < 3; row += 1) {
        for (let col = 0; col < 3; col += 1) {
          const center = add3(
            spec.normal,
            scale3(spec.u, (col - 1) * (2 / 3)),
            scale3(spec.v, (row - 1) * (2 / 3)),
          );
          const pos = center.map((value) => Math.round(value));
          const idx = FACELET_TABLE.byKey.get(`${spec.normal.join(',')}|${pos.join(',')}`);
          const letter = idx == null ? '' : colors[idx];
          const color = palette[letter] || UNKNOWN_FILL;
          const quad = [
            add3(center, scale3(spec.u, -half), scale3(spec.v, -half)),
            add3(center, scale3(spec.u, half), scale3(spec.v, -half)),
            add3(center, scale3(spec.u, half), scale3(spec.v, half)),
            add3(center, scale3(spec.u, -half), scale3(spec.v, half)),
          ];
          const rotatedCenter = orbitPoint(center, yaw, pitch);
          stickers.push({
            key: `${face}-${row}-${col}`,
            points: quad.map((point) => projectPoint(point, yaw, pitch).map((value) => Number(value.toFixed(1))).join(',')).join(' '),
            fill: shadeHex(color, factor),
            depth: rotatedCenter[2],
            unknown: !palette[letter],
          });
        }
      }
    });
    stickers.sort((left, right) => left.depth - right.depth);
    return { viewBox: '0 0 320 320', baseFaces, stickers, yaw, pitch, kind: 'cube3d' };
  }

  /** Full six-face unfolded net for arbitrary algorithms (standard cross layout). */
  function faceletNetLayout(facelets, paletteInput) {
    const palette = resolvePalette(paletteInput);
    const colors = typeof facelets === 'string' ? facelets.split('') : (facelets || []).slice();
    const net = { U: [3, 0], L: [0, 3], F: [3, 3], R: [6, 3], B: [9, 3], D: [3, 6] };
    const cell = 22;
    const gap = 2.5;
    const x0 = 14;
    const y0 = 51;
    const cells = [];
    FACELET_FACES.forEach((face, faceIndex) => {
      const [baseCol, baseRow] = net[face];
      for (let row = 0; row < 3; row += 1) {
        for (let col = 0; col < 3; col += 1) {
          const color = palette[colors[faceIndex * 9 + row * 3 + col]] || UNKNOWN_FILL;
          cells.push({
            x: Number((x0 + (baseCol * 3 + col) * (cell + gap)).toFixed(2)),
            y: Number((y0 + (baseRow * 3 + row) * (cell + gap)).toFixed(2)),
            w: cell,
            h: cell,
            rx: 3.2,
            fill: color,
          });
        }
      }
    });
    return { viewBox: '0 0 320 320', cells, kind: 'facelet-net' };
  }

  /** View dispatcher for custom facelet cases (3d or full-net). */
  function faceletCaseView(facelets, view, paletteInput, opts) {
    if (view === 'net') return faceletNetLayout(facelets, paletteInput);
    return facelet3dLayout(facelets, paletteInput, opts);
  }

  function caseView(corner, view, paletteInput, opts) {
    if (view === 'net') return netCells(corner, paletteInput);
    if (view === '3d') return cube3dLayout(corner, paletteInput, opts);
    return isoCells(corner, paletteInput);
  }

  // ==========================================================================
  // 3. questions + scheduler
  // ==========================================================================

  /**
   * Weight of a case in the recognition pool.
   * wrong-pool cases dominate; learning cases outrank mastered ones; slow or
   * low-accuracy cases get a boost. Unseen cases never enter recognition pools.
   */
  function caseWeight(caseId, store) {
    const st = (store.stats && store.stats[caseId]) || null;
    if (!st || st.bucket === 'unseen') return 0;
    let w = st.bucket === 'learning' ? 1.7 : 0.45;
    const wrong = store.wrongPool && store.wrongPool[caseId];
    if (wrong && wrong.count > 0) w *= 1 + 2 * wrong.count;
    if (st.avgRecogMs && st.avgRecogMs > 2500) w *= 1.8;
    if (st.attempts >= 2 && st.correct / st.attempts < 0.5) w *= 1.6;
    return w;
  }

  // Lightweight spacing scheduler -------------------------------------------------
  // FSRS-inspired, deliberately tiny: per-case stability in days, difficulty
  // estimate, due timestamp, and a power-law retrievability curve (FSRS-4.5 style).
  // Supports usage-driven adaptive scheduling: introduces new cases only when
  // overdue reviews are clear and active fragile load is below cap.
  const DAY_MS = 86400000;
  const MIN_MS = 60000;

  function legacyStabilityDays(st) {
    const streak = st.streak || 0;
    let s = Math.min(45, Math.max(0.6, 0.6 * Math.pow(1.8, Math.min(streak, 7))));
    if (st.bucket === 'mastered') s += 6;
    return s;
  }

  function legacyDifficulty(st, wrongCount) {
    const attempts = st.attempts || 0;
    const accuracy = attempts ? st.correct / attempts : 0.5;
    return Math.min(10, Math.max(1,
      1 + 9 * (1 - accuracy) + 1.2 * Math.min(wrongCount, 3) + (st.lastSlow ? 1.5 : 0)));
  }

  /** Estimated retrievability and sampling priority for one case at a given time. */
  function caseMemory(store, caseId, now) {
    const at = now || Date.now();
    const st = (store.stats && store.stats[caseId]) || null;
    if (!st || st.bucket === 'unseen') {
      return {
        bucket: 'unseen',
        stabilityDays: 0,
        difficulty: 5,
        retrievability: 0,
        elapsedDays: 0,
        dueAt: 0,
        urgency: 0.55,
        priority: 0.55,
        due: false,
        dueNow: false,
        fragile: false,
      };
    }
    const lastAt = st.lastAt || st.learnedAt || at;
    const elapsedDays = Math.max(0, (at - lastAt) / DAY_MS);
    const wrong = (store.wrongPool && store.wrongPool[caseId]) || null;
    const wrongCount = wrong ? wrong.count || 0 : 0;
    const stabilityDays = (Number.isFinite(st.stabilityDays) && st.stabilityDays > 0)
      ? st.stabilityDays
      : legacyStabilityDays(st);
    const difficulty = Number.isFinite(st.difficulty)
      ? clamp(st.difficulty, 1, 10)
      : legacyDifficulty(st, wrongCount);
    const dueAt = Number.isFinite(st.dueAt) ? st.dueAt : (lastAt + stabilityDays * DAY_MS);
    // FSRS-4.5 power forgetting curve: R = 1 at t=0, R≈0.9 at t=S.
    const retrievability = Math.pow(1 + elapsedDays / (9 * Math.max(0.01, stabilityDays)), -1);
    const dueNow = at >= dueAt || retrievability <= 0.9;
    const due = wrongCount > 0 || dueNow;
    const fragile = st.bucket !== 'mastered' && (wrongCount > 0 || stabilityDays < 0.8 || (st.streak || 0) < 1);
    let urgency = 1 - retrievability;
    if (at >= dueAt) {
      const overdueRatio = (at - dueAt) / Math.max(MIN_MS, stabilityDays * DAY_MS);
      urgency += clamp(0.18 + 0.22 * overdueRatio, 0.18, 0.75);
    }
    if (wrongCount > 0) urgency += Math.min(0.45, 0.15 + 0.1 * wrongCount);
    if (st.lastSlow) urgency += 0.12;
    const priority = Math.max(0.02, urgency) * (1 + 0.08 * difficulty);
    return {
      bucket: st.bucket,
      stabilityDays,
      difficulty,
      retrievability,
      elapsedDays,
      dueAt,
      urgency,
      priority,
      due,
      dueNow,
      fragile,
    };
  }

  /** Sampling priority used by the smart free-practice picker. */
  function casePriority(store, caseId, now) {
    return caseMemory(store, caseId, now).priority;
  }

  /**
   * Weighted pick that prefers overdue / weak / wrong-pool cases, avoids the
   * last few cases, and mildly de-prioritises repeating the same group back to
   * back (interleaving). Every case keeps a small floor so nothing is starved.
   * opts: { recent, lastGroup, rng, extraIds, ids }
   */
  function pickSmartCase(store, cases, opts) {
    const o = opts || {};
    const rng = o.rng || Math.random;
    const recent = o.recent || [];
    const pool = Array.isArray(o.ids) ? o.ids.slice() : poolFor(store, cases, o);
    if (!pool.length) return null;
    const recentLimit = Math.min(2, Math.max(0, pool.length - 1));
    const recentBlock = recent.slice(0, recentLimit);
    let candidates = pool.filter((id) => recentBlock.indexOf(id) < 0);
    if (!candidates.length) candidates = pool.slice();
    const groupOf = {};
    cases.forEach((c) => { groupOf[c.id] = c.group; });
    const states = {};
    candidates.forEach((id) => { states[id] = caseMemory(store, id, o.now); });
    const scoreOf = (id) => {
      let score = states[id].priority;
      if (o.lastGroup && groupOf[id] === o.lastGroup && candidates.length > 1) score *= 0.35;
      return Math.max(0.01, score);
    };
    // Small jitter keeps the same due set from appearing in the same order.
    return weightedPick(candidates, (id) => scoreOf(id) * (0.9 + rng() * 0.2), rng);
  }

  function weightedPick(items, weightOf, rng) {
    const weights = items.map((item) => Math.max(0, weightOf(item) || 0));
    const total = sum(weights);
    if (!total) return null;
    let roll = (rng || Math.random)() * total;
    for (let i = 0; i < items.length; i += 1) {
      roll -= weights[i];
      if (roll <= 0) return items[i];
    }
    return items[items.length - 1];
  }

  function poolFor(store, cases, opts) {
    const extra = (opts && opts.extraIds) || [];
    const ids = [];
    cases.forEach((c) => {
      if (isCaseEnabled(store, c)) ids.push(c.id);
    });
    extra.forEach((id) => {
      if (ids.indexOf(id) < 0) ids.push(id);
    });
    return ids;
  }

  /**
   * Pick the next case for a drill.
   * opts: { extraIds, recent: [], onlyLearned: boolean, rng }
   */
  function pickTrainCase(store, cases, opts) {
    const o = opts || {};
    const rng = o.rng || Math.random;
    const pool = poolFor(store, cases, o);
    const recent = o.recent || [];
    const candidates = pool.filter((id) => recent.indexOf(id) < 0);
    if (!candidates.length) return null;
    const weighted = candidates.filter((id) => caseWeight(id, store) > 0);
    if (!weighted.length) {
      // Everything in the pool is unseen: only fall back during a test/quiz.
      return o.allowUnseen ? pickOne(candidates, rng) : null;
    }
    return weightedPick(weighted, (id) => caseWeight(id, store), rng);
  }

  /**
   * Build one recognition question.
   * Returns { caseId, auf, options: [ids], correctIndex, poolSize } or null.
   */
  function makeQuestion(store, cases, opts) {
    const o = opts || {};
    const rng = o.rng || Math.random;
    const caseId = o.caseId || pickTrainCase(store, cases, o);
    if (!caseId) return null;
    const pickedCase = cases.find((c) => c.id === caseId);
    const custom = !!(pickedCase && pickedCase.custom);
    const auf = o.aufEnabled === false || custom ? 0 : randInt(4, rng);
    let options = [];
    if (o.choices !== false) {
      const count = o.optionCount || 4;
      const correctCase = cases.find((c) => c.id === caseId);
      const sameGroup = cases.filter((c) => c.group === correctCase.group && c.id !== caseId).map((c) => c.id);
      const others = cases.filter((c) => c.id !== caseId).map((c) => c.id);
      const distractors = [];
      shuffle(sameGroup, rng).forEach((id) => {
        if (distractors.length < Math.min(2, count - 1)) distractors.push(id);
      });
      shuffle(others, rng).forEach((id) => {
        if (distractors.length < count - 1 && distractors.indexOf(id) < 0) distractors.push(id);
      });
      options = shuffle([caseId, ...distractors], rng);
    }
    return {
      caseId,
      auf,
      options,
      correctIndex: options.indexOf(caseId),
      poolSize: 0,
    };
  }

  // ==========================================================================
  // 4. curriculum order + usage-driven adaptive scheduling
  // ==========================================================================

  const ID = (name) => `CMLL-${name}`;

  const BASE = ['S1', 'aS1', 'H1', 'Pi1', 'T5', 'L4', 'U3', 'O3', 'O6'].map(ID);

  /** Pedagogical learning stages: 2-look base first, then T -> U -> L -> S -> aS -> H -> Pi. */
  const CURRICULUM_STAGES = [
    { key: 'base', group: 'O', cases: BASE.slice() },
    { key: 'T', group: 'T', cases: ['T1', 'T2', 'T3', 'T4', 'T6'].map(ID) },
    { key: 'U', group: 'U', cases: ['U1', 'U2', 'U4', 'U5', 'U6'].map(ID) },
    { key: 'L', group: 'L', cases: ['L1', 'L2', 'L3', 'L5', 'L6'].map(ID) },
    { key: 'S', group: 'S', cases: ['S2', 'S3', 'S4', 'S5', 'S6'].map(ID) },
    { key: 'aS', group: 'aS', cases: ['aS2', 'aS3', 'aS4', 'aS5', 'aS6'].map(ID) },
    { key: 'H', group: 'H', cases: ['H2', 'H3', 'H6'].map(ID) },
    { key: 'Pi', group: 'Pi', cases: ['Pi2', 'Pi3', 'Pi4', 'Pi5', 'Pi6'].map(ID) },
  ];
  const CURRICULUM_ORDER = CURRICULUM_STAGES.reduce((acc, stage) => acc.concat(stage.cases), []);

  /** Two-week sprint adapted to a hard 30-minute daily ceiling (kept for data/test compat). */
  const PLAN_DAYS = [
    { day: 1, learn: BASE.slice(), review: [], solves: 3, test: 0, titleKey: 'plan.d1.title', focusKey: 'plan.d1.focus' },
    { day: 2, learn: ['T1', 'T2', 'T3'].map(ID), review: ['T'], solves: 2, test: 0, titleKey: 'plan.d2.title', focusKey: 'plan.d2.focus' },
    { day: 3, learn: ['T4', 'T6', 'U1'].map(ID), review: ['T', 'U'], solves: 2, test: 0, titleKey: 'plan.d3.title', focusKey: 'plan.d3.focus' },
    { day: 4, learn: ['U2', 'U4', 'U5'].map(ID), review: ['T', 'U'], solves: 2, test: 0, titleKey: 'plan.d4.title', focusKey: 'plan.d4.focus' },
    { day: 5, learn: ['U6', 'L1', 'L2'].map(ID), review: ['T', 'U', 'L'], solves: 2, test: 0, titleKey: 'plan.d5.title', focusKey: 'plan.d5.focus' },
    { day: 6, learn: ['L3', 'L5', 'L6'].map(ID), review: ['U', 'L'], solves: 2, test: 0, titleKey: 'plan.d6.title', focusKey: 'plan.d6.focus' },
    { day: 7, learn: ['S2', 'S3'].map(ID), review: ['T', 'U', 'L'], solves: 2, test: 20, titleKey: 'plan.d7.title', focusKey: 'plan.d7.focus' },
    { day: 8, learn: ['S4', 'S5', 'S6'].map(ID), review: ['S', 'T', 'U', 'L'], solves: 2, test: 0, titleKey: 'plan.d8.title', focusKey: 'plan.d8.focus' },
    { day: 9, learn: ['aS2', 'aS3'].map(ID), review: ['T', 'U', 'L', 'S'], solves: 2, test: 0, titleKey: 'plan.d9.title', focusKey: 'plan.d9.focus' },
    { day: 10, learn: ['aS4', 'aS5', 'aS6'].map(ID), review: ['S', 'aS'], solves: 2, test: 0, titleKey: 'plan.d10.title', focusKey: 'plan.d10.focus' },
    { day: 11, learn: ['H2', 'H3'].map(ID), review: ['T', 'U', 'L', 'S'], solves: 2, test: 0, titleKey: 'plan.d11.title', focusKey: 'plan.d11.focus' },
    { day: 12, learn: ['H6', 'Pi2'].map(ID), review: ['T', 'U', 'L'], solves: 2, test: 0, titleKey: 'plan.d12.title', focusKey: 'plan.d12.focus' },
    { day: 13, learn: ['Pi3', 'Pi4', 'Pi5'].map(ID), review: ['H', 'Pi'], solves: 2, test: 0, titleKey: 'plan.d13.title', focusKey: 'plan.d13.focus' },
    { day: 14, learn: ['Pi6'].map(ID), review: ['T', 'U', 'L', 'S', 'aS', 'H', 'Pi', 'O'], solves: 3, test: 30, titleKey: 'plan.d14.title', focusKey: 'plan.d14.focus' },
  ];

  const PLAN_DAY_BY_NUM = Object.fromEntries(PLAN_DAYS.map((d) => [d.day, d]));

  /** Next plan day to play = number of completed days + 1. */
  function currentPlanDay(plan) {
    const completed = (plan && plan.completed) || [];
    for (let d = 1; d <= PLAN_DAYS.length; d += 1) {
      if (completed.indexOf(d) < 0) return d;
    }
    return PLAN_DAYS.length;
  }

  function planDayFor(plan) {
    return PLAN_DAY_BY_NUM[currentPlanDay(plan)] || PLAN_DAYS[0];
  }

  /** Cases that should be learned in a session: today's list plus a small carry-over. */
  function learnQueueFor(store, day) {
    const ids = day.learn.slice();
    const current = currentPlanDay(store.plan);
    for (let d = 1; d < current && ids.length < day.learn.length + 2; d += 1) {
      PLAN_DAY_BY_NUM[d].learn.forEach((id) => {
        const st = store.stats[id];
        const unseen = !st || st.bucket === 'unseen';
        if (unseen && ids.indexOf(id) < 0) ids.push(id);
      });
    }
    const maxCards = day.day === 1 ? 9 : 5;
    return ids.slice(0, maxCards);
  }

  const BLOCK_MIN_MS = 60000;

  /**
   * Build a session skeleton for the next plan day.
   * opts: { budgetMin: 30, quick: false, cases: CASES }
   * The returned object is a plan; the UI expands it into the live session state.
   */
  function buildSession(store, opts) {
    const o = opts || {};
    const budgetMin = o.budgetMin || 30;
    const quick = !!o.quick;
    const total = budgetMin * BLOCK_MIN_MS;
    const day = planDayFor(store.plan);
    const learnIds = learnQueueFor(store, day);
    const isTestDay = (day.test || 0) > 0;
    const blocks = [];

    const learnedCount = Object.keys(store.stats || {}).filter((id) => store.stats[id] && store.stats[id].bucket !== 'unseen').length;
    const hasLearned = learnedCount > 0;

    // Daily shape: learn → (test) → execution drill → real solve → wrap.
    // The warm-up recognition block is gone: the drill is execution-first
    // (visual pattern -> real cube response), not naming practice.
    let learnMs = learnIds.length
      ? clamp(learnIds.length * (quick ? 170000 : 200000), 240000, total * (hasLearned ? 0.42 : 0.58))
      : 0;

    const testN = day.test || 0;
    let testFinal = testN ? clamp(testN * 14000, 180000, total * 0.42) : 0;

    let solveTarget = day.solves;
    if (quick) solveTarget = Math.max(1, day.solves - 1);
    let solveFinal = clamp(solveTarget * 160000, 90000, total * 0.34);

    const wrapMs = quick ? 60000 : 120000;

    let learnFinal = learnIds.length ? Math.round(learnMs) : 0;
    let drillFinal = total - (learnFinal + testFinal + solveFinal + wrapMs);
    if (drillFinal < 90000) {
      let need = 90000 - drillFinal;
      const take = (available) => {
        const amount = Math.min(need, Math.max(0, available));
        need -= amount;
        return amount;
      };
      learnFinal -= take(learnFinal - 240000);
      solveFinal -= take(solveFinal - 90000);
      testFinal -= take(testFinal);
      learnFinal -= take(learnFinal - 180000);
      drillFinal = total - (learnFinal + testFinal + solveFinal + wrapMs);
    }
    if (drillFinal < 0) drillFinal = 0;

    if (learnIds.length && learnFinal > 0) blocks.push({ kind: 'learn', budgetMs: learnFinal, cases: learnIds, labelKey: 'block.learn' });
    if (testFinal > 0) blocks.push({ kind: 'test', budgetMs: testFinal, count: testN, labelKey: 'block.test' });
    if (drillFinal > 0) blocks.push({ kind: 'drill', budgetMs: drillFinal, count: Math.max(6, Math.round(drillFinal / 30000)), labelKey: 'block.drill' });
    if (solveFinal > 0) blocks.push({ kind: 'solve', budgetMs: solveFinal, target: solveTarget, labelKey: 'block.solve' });
    blocks.push({ kind: 'wrap', budgetMs: wrapMs, labelKey: 'block.wrap' });

    return {
      dayNum: day.day,
      dayTitleKey: day.titleKey,
      dayFocusKey: day.focusKey,
      testMode: isTestDay,
      testTarget: testN,
      budgetMin,
      budgetMs: total,
      quick,
      learnIds,
      blocks,
    };
  }

  /**
   * Snapshot of the user's adaptive curriculum queue for the enabled groups.
   */
  function adaptiveQueueSummary(store, cases, now) {
    const at = now || Date.now();
    const byId = Object.fromEntries((cases || []).map((c) => [c.id, c]));
    // Enabled custom sets come first (importing one means "start training it"),
    // followed by the built-in CMLL curriculum for the enabled groups.
    const customOrder = (cases || []).filter((c) => c.custom && isCaseEnabled(store, c)).map((c) => c.id);
    const builtInOrder = CURRICULUM_ORDER.filter((id) => byId[id] && !byId[id].custom && isCaseEnabled(store, byId[id]));
    const order = customOrder.concat(builtInOrder);
    const unseenQueue = [];
    const learnedIds = [];
    const dueIds = [];
    const dueNowIds = [];
    const relearnIds = [];
    const fragileIds = [];
    let masteredCount = 0;
    let wrongCount = 0;

    order.forEach((id) => {
      const mem = caseMemory(store, id, at);
      if (mem.bucket === 'unseen') {
        unseenQueue.push(id);
        return;
      }
      learnedIds.push(id);
      if (mem.bucket === 'mastered') masteredCount += 1;
      const inWrong = !!(store.wrongPool && store.wrongPool[id]);
      if (inWrong) wrongCount += 1;
      if (mem.due) dueIds.push(id);
      if (mem.dueNow) dueNowIds.push(id);
      if (mem.dueNow && (inWrong || mem.stabilityDays < 0.2)) relearnIds.push(id);
      if (mem.fragile) fragileIds.push(id);
    });

    return {
      total: order.length,
      learned: learnedIds.length,
      mastered: masteredCount,
      unseen: unseenQueue.length,
      due: dueIds.length,
      dueNow: dueNowIds.length,
      fragile: fragileIds.length,
      wrong: wrongCount,
      nextLearnId: unseenQueue[0] || null,
      unseenQueue,
      learnedIds,
      dueIds,
      dueNowIds,
      relearnIds,
      fragileIds,
    };
  }

  /**
   * Usage-driven adaptive picker for Free Training ("自动学练"):
   *  1. Immediate short-term relearns / wrong-pool items that are due right now
   *  2. Overdue spaced-repetition reviews (priority weighted + group interleaving)
   *  3. Automatically introduces the next unseen case in CURRICULUM_ORDER when
   *     no reviews are currently due and active fragile load < maxActiveLearn
   *  4. Continuous consolidation fallback (fragile / soonest-due learned cases)
   *
   * Returns { caseId, reason, summary } where reason is one of:
   *   'new' | 'relearn' | 'due' | 'consolidate' | 'practice' | 'empty'
   */
  function pickAdaptiveCase(store, cases, opts) {
    const o = opts || {};
    const at = o.now || Date.now();
    const rng = o.rng || Math.random;
    const recent = o.recent || [];
    const summary = adaptiveQueueSummary(store, cases, at);
    if (!summary.total) return { caseId: null, reason: 'empty', summary };

    const recentLimit = Math.min(2, Math.max(0, summary.learned - 1));
    const recentBlock = recent.slice(0, recentLimit);
    const excludeRecent = (ids) => ids.filter((id) => recentBlock.indexOf(id) < 0);
    const cap = store.settings && store.settings.maxActiveLearn != null
      ? clamp(Number(store.settings.maxActiveLearn), 0, 12)
      : 4;

    // 1. Short-term relearns / wrong-pool items due right now.
    const relearnReady = excludeRecent(summary.relearnIds);
    if (relearnReady.length) {
      const caseId = pickSmartCase(store, cases, {
        ids: relearnReady, recent: [], lastGroup: o.lastGroup, now: at, rng,
      }) || relearnReady[0];
      const inWrong = !!(store.wrongPool && store.wrongPool[caseId]);
      const mem = caseMemory(store, caseId, at);
      const reason = inWrong ? 'relearn' : (at - mem.dueAt > 3600000 ? 'due' : 'consolidate');
      return { caseId, reason, summary };
    }

    // 2. Overdue reviews (spaced repetition).
    const dueReady = excludeRecent(summary.dueNowIds);
    if (dueReady.length) {
      const caseId = pickSmartCase(store, cases, {
        ids: dueReady, recent: [], lastGroup: o.lastGroup, now: at, rng,
      }) || dueReady[0];
      const inWrong = !!(store.wrongPool && store.wrongPool[caseId]);
      return { caseId, reason: inWrong ? 'relearn' : 'due', summary };
    }

    // 3. Auto-introduce the next unseen case when backlog is clear and load < cap.
    const unseenReady = summary.unseenQueue.filter((id) => recent.indexOf(id) < 0);
    const nextUnseen = (unseenReady.length ? unseenReady : summary.unseenQueue)[0] || null;
    const effectiveCap = summary.learned === 0 ? 1 : cap;
    if (nextUnseen && (summary.learned === 0 || (effectiveCap > 0 && summary.fragile < effectiveCap))) {
      return { caseId: nextUnseen, reason: 'new', summary };
    }

    // 4. Ahead-of-schedule consolidation of fragile cases, then general learned practice.
    const fragileReady = excludeRecent(summary.fragileIds);
    if (fragileReady.length) {
      const caseId = pickSmartCase(store, cases, {
        ids: fragileReady, recent: [], lastGroup: o.lastGroup, now: at, rng,
      }) || fragileReady[0];
      return { caseId, reason: 'consolidate', summary };
    }

    if (summary.learnedIds.length) {
      const learnedReady = excludeRecent(summary.learnedIds);
      const candidates = learnedReady.length ? learnedReady : summary.learnedIds;
      const caseId = pickSmartCase(store, cases, {
        ids: candidates, recent: [], lastGroup: o.lastGroup, now: at, rng,
      }) || candidates[0];
      return { caseId, reason: 'practice', summary };
    }

    // Only reachable if cap === 0 and somehow learned === 0 (guarded above, but safe).
    return nextUnseen
      ? { caseId: nextUnseen, reason: 'new', summary }
      : { caseId: null, reason: 'empty', summary };
  }

  // ==========================================================================
  // 5. store, statistics, XP, streak
  // ==========================================================================

  function defaultSettings() {
    return {
      groups: GROUP_ORDER.slice(),
      auf: false,
      view: '3d',
      palette: 'anki',
      topColor: 'yellow',
      frontColor: 'blue',
      sound: true,
      budgetMin: 30,
      maxActiveLearn: 4,
      showHints: true,
      reduceMotion: false,
      wrongFirst: true,
      randomEdges: true,
    };
  }

  function emptyStore() {
    return {
      schema: SCHEMA,
      createdAt: Date.now(),
      algsetVersion: null,
      migrations: { aufDefaultOff: true },
      settings: defaultSettings(),
      customSets: [],
      stats: {},
      wrongPool: {},
      history: [],
      solves: [],
      days: {},
      plan: { startDate: null, completed: [], partial: [], current: 1 },
      xp: 0,
      bestStreak: 0,
      agg: { attempts: 0, correct: 0, recogEma: null, execEma: null },
    };
  }

  function emptyCaseStats() {
    return {
      attempts: 0,
      correct: 0,
      streak: 0,
      bestRecogMs: null,
      avgRecogMs: null,
      bestExecMs: null,
      avgExecMs: null,
      bucket: 'unseen',
      learnedAt: null,
      lastAt: null,
      lastResult: null,
      lastGrade: null,
      lastSlow: false,
      stabilityDays: null,
      difficulty: null,
      dueAt: null,
      successDays: [],
    };
  }

  function emptyDay() {
    return { questions: 0, correct: 0, minutes: 0, activeMs: 0, xp: 0, sessions: 0 };
  }

  /** Repair a parsed store: fill missing fields without dropping user data. */
  function sanitizeStore(raw) {
    const base = emptyStore();
    if (!raw || typeof raw !== 'object') return base;
    if (raw.schema !== SCHEMA) {
      // Unknown future schema: keep memory-only copy so the page still works.
      return base;
    }
    const out = base;
    out.createdAt = raw.createdAt || base.createdAt;
    out.algsetVersion = raw.algsetVersion || null;
    const hasAufDefaultMigration = !!(raw.migrations && raw.migrations.aufDefaultOff);
    out.migrations = Object.assign({}, base.migrations, raw.migrations || {}, { aufDefaultOff: true });
    out.settings = Object.assign({}, base.settings, raw.settings || {});
    if (!hasAufDefaultMigration) out.settings.auf = false;
    if (Array.isArray(raw.settings && raw.settings.groups)) {
      const seenGroups = new Set();
      out.settings.groups = raw.settings.groups.filter((g) => {
        if (GROUP_ORDER.indexOf(g) < 0 || seenGroups.has(g)) return false;
        seenGroups.add(g);
        return true;
      });
    } else {
      out.settings.groups = GROUP_ORDER.slice();
    }
    out.settings.budgetMin = clamp(Number(out.settings.budgetMin) || 30, 5, 60);
    out.settings.maxActiveLearn = raw.settings && raw.settings.maxActiveLearn != null && Number.isFinite(Number(raw.settings.maxActiveLearn))
      ? clamp(Math.round(Number(raw.settings.maxActiveLearn)), 0, 12)
      : 4;
    if (PALETTE_KEYS.indexOf(out.settings.palette) < 0 && out.settings.palette !== 'custom') out.settings.palette = 'anki';
    if (out.settings.view !== 'net') out.settings.view = '3d';
    out.settings.randomEdges = out.settings.randomEdges !== false;
    if (COLOR_IDS.indexOf(out.settings.topColor) < 0) out.settings.topColor = 'yellow';
    if (COLOR_IDS.indexOf(out.settings.frontColor) < 0 || !customPalette(out.settings.topColor, out.settings.frontColor)) {
      out.settings.frontColor = COLOR_IDS.find((color) => customPalette(out.settings.topColor, color)) || 'blue';
    }
    out.stats = raw.stats && typeof raw.stats === 'object' ? raw.stats : {};
    Object.keys(out.stats).forEach((id) => {
      const merged = Object.assign(emptyCaseStats(), out.stats[id]);
      if (!Array.isArray(merged.successDays)) merged.successDays = [];
      merged.successDays = merged.successDays.filter((day) => /^\d{4}-\d{2}-\d{2}$/.test(day)).slice(-10);
      merged.lastSlow = !!merged.lastSlow;
      if (merged.stabilityDays != null && !Number.isFinite(Number(merged.stabilityDays))) merged.stabilityDays = null;
      if (merged.difficulty != null && !Number.isFinite(Number(merged.difficulty))) merged.difficulty = null;
      if (merged.dueAt != null && !Number.isFinite(Number(merged.dueAt))) merged.dueAt = null;
      out.stats[id] = merged;
    });
    out.wrongPool = raw.wrongPool && typeof raw.wrongPool === 'object' ? raw.wrongPool : {};
    out.history = Array.isArray(raw.history) ? raw.history.slice(-500) : [];
    out.solves = Array.isArray(raw.solves) ? raw.solves.slice(-300) : [];
    out.days = raw.days && typeof raw.days === 'object' ? raw.days : {};
    Object.keys(out.days).forEach((k) => {
      const d = Object.assign(emptyDay(), out.days[k]);
      if (!d.activeMs && d.minutes) d.activeMs = d.minutes * MIN_MS;
      out.days[k] = d;
    });
    if (raw.plan && typeof raw.plan === 'object') {
      out.plan = {
        startDate: raw.plan.startDate || null,
        completed: Array.isArray(raw.plan.completed) ? raw.plan.completed.filter((d) => d >= 1 && d <= 14) : [],
        partial: Array.isArray(raw.plan.partial) ? raw.plan.partial.filter((d) => d >= 1 && d <= 14) : [],
        current: clamp(Number(raw.plan.current) || 1, 1, 14),
      };
    }
    out.xp = Math.max(0, Number(raw.xp) || 0);
    out.bestStreak = Math.max(0, Number(raw.bestStreak) || 0);
    out.agg = Object.assign({}, base.agg, raw.agg || {});
    out.customSets = sanitizeCustomSets(raw.customSets);
    return out;
  }

  function storageGet(key) {
    try {
      if (typeof localStorage === 'undefined') return null;
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      if (typeof localStorage === 'undefined') return false;
      localStorage.setItem(key, value);
      return true;
    } catch (e) {
      return false;
    }
  }

  function storageRemove(key) {
    try {
      if (typeof localStorage === 'undefined') return false;
      localStorage.removeItem(key);
      return true;
    } catch (e) {
      return false;
    }
  }

  /** Load training data, migrating the legacy `dsh.cmll-trainer.v1` key once. */
  function loadStore() {
    const keys = [[STORE_KEY, false], [LEGACY_STORE_KEY, true]];
    for (let i = 0; i < keys.length; i += 1) {
      const raw = storageGet(keys[i][0]);
      if (!raw) continue;
      try {
        const store = sanitizeStore(JSON.parse(raw));
        if (keys[i][1] && storageSet(STORE_KEY, JSON.stringify(store))) storageRemove(LEGACY_STORE_KEY);
        return store;
      } catch (e) {
        // Corrupt current key: fall back to the legacy key if it is still around.
      }
    }
    return emptyStore();
  }

  function saveStore(store) {
    return storageSet(STORE_KEY, JSON.stringify(store));
  }

  function loadActive() {
    const currentRaw = storageGet(ACTIVE_KEY);
    const legacyRaw = currentRaw == null ? storageGet(LEGACY_ACTIVE_KEY) : null;
    const raw = currentRaw != null ? currentRaw : legacyRaw;
    if (!raw) return null;
    try {
      const value = JSON.parse(raw);
      if (!value || value.v !== SCHEMA || !Array.isArray(value.blocks)) return null;
      if (value.phase === 'running') value.phase = 'paused';
      if (legacyRaw != null && storageSet(ACTIVE_KEY, JSON.stringify(value))) storageRemove(LEGACY_ACTIVE_KEY);
      return value;
    } catch (e) {
      return null;
    }
  }

  function saveActive(session) {
    if (!session) return storageSet(ACTIVE_KEY, 'null');
    return storageSet(ACTIVE_KEY, JSON.stringify(session));
  }

  function clearActive() {
    return storageSet(ACTIVE_KEY, 'null');
  }

  function exportStoreData(store) {
    return JSON.stringify(
      {
        app: 'dsh-rubiks-cube',
        schema: SCHEMA,
        exportedAt: new Date().toISOString(),
        data: store,
      },
      null,
      2,
    );
  }

  /** Import a backup. Returns { ok, store?, error? }. */
  function importStoreData(text) {
    try {
      const parsed = JSON.parse(text);
      const data = parsed && parsed.data ? parsed.data : parsed;
      if (!data || typeof data !== 'object') return { ok: false, error: 'not-object' };
      if (data.schema !== SCHEMA) return { ok: false, error: 'schema' };
      return { ok: true, store: sanitizeStore(data) };
    } catch (e) {
      return { ok: false, error: 'parse' };
    }
  }

  // ==========================================================================
  // 5b. custom algorithm sets (import / validate / enable / persist / render)
  // ==========================================================================

  const CUSTOM_LIMITS = {
    sets: 50,
    casesPerSet: 500,
    textChars: 512 * 1024,
    nameChars: 80,
    descriptionChars: 500,
  };

  function normalizeCustomName(value) {
    return String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
  }

  function normalizeCustomDescription(value) {
    return String(value == null ? '' : value).replace(/\r\n?/g, '\n').trim().slice(0, CUSTOM_LIMITS.descriptionChars);
  }

  /** URL/file-safe stable id part; non-Latin names get a deterministic hash suffix. */
  function customSlug(input, fallback) {
    const source = String(input == null ? '' : input).trim();
    const ascii = source.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const slug = ascii.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48);
    if (slug) return slug;
    let hash = 5381;
    for (let i = 0; i < source.length; i += 1) hash = ((hash * 33) ^ source.charCodeAt(i)) >>> 0;
    return `${fallback || 'item'}-${hash.toString(36)}`;
  }

  function firstCustomString() {
    for (let i = 0; i < arguments.length; i += 1) {
      const value = arguments[i];
      if (typeof value === 'string' && value.trim()) return value.trim();
    }
    return '';
  }

  function isCaseEnabled(store, caseObj) {
    if (!caseObj) return false;
    if (caseObj.custom) {
      const sets = (store && Array.isArray(store.customSets)) ? store.customSets : [];
      const set = sets.find((item) => item.id === caseObj.setId);
      return !!(set && set.enabled !== false);
    }
    const groups = store && store.settings && Array.isArray(store.settings.groups)
      ? store.settings.groups
      : GROUP_ORDER;
    return groups.indexOf(caseObj.group) >= 0;
  }

  /** Built-in CMLL cases followed by every stored custom case (enabled or not). */
  function collectCases(store, builtins) {
    const base = Array.isArray(builtins) ? builtins : [];
    const sets = (store && Array.isArray(store.customSets)) ? store.customSets : [];
    const custom = [];
    sets.forEach((set) => {
      (set.cases || []).forEach((item) => {
        custom.push({
          id: item.id,
          name: item.name,
          group: item.group || set.name,
          set: set.name,
          setId: set.id,
          setName: set.name,
          custom: true,
          alg: item.alg,
          fullAlg: item.alg,
          facelets: item.facelets || customFaceletsForAlg(item.alg),
        });
      });
    });
    return base.concat(custom);
  }

  /** Parse one "name | alg | group" / tab / "name: alg" text row. */
  function splitCustomCaseLine(line) {
    const text = String(line == null ? '' : line).trim();
    if (!text) return { error: 'bad-line' };
    let cols;
    if (text.indexOf('|') >= 0 || text.indexOf('｜') >= 0) {
      cols = text.replace(/｜/g, '|').split('|').map((part) => part.trim());
    } else if (text.indexOf('\t') >= 0) {
      cols = text.split('\t').map((part) => part.trim());
    } else {
      const match = /^([^:：]+)[:：]\s*(.+)$/.exec(text);
      if (match) cols = [match[1].trim(), match[2].trim()];
    }
    if (!cols) return { error: 'bad-line' };
    if (cols.length < 2) return { error: 'bad-line' };
    if (cols.length > 3) return { error: 'too-many-columns' };
    return { name: cols[0], alg: cols[1], group: cols[2] || '' };
  }

  /** Validate one case draft and compute its full 54-facelet case state. */
  function validateCustomCaseEntry(entry, defaultGroup) {
    const name = normalizeCustomName(entry && entry.name);
    const algRaw = String(entry && entry.alg != null ? entry.alg : '').trim();
    if (!name) return { ok: false, error: { code: 'missing-case-name' } };
    if (name.length > 100) return { ok: false, error: { code: 'case-name-too-long', max: 100 } };
    if (!algRaw) return { ok: false, error: { code: 'empty-alg' } };
    const parsed = parseAlgStrict(algRaw);
    if (!parsed.ok) return { ok: false, error: parsed.error };
    const facelets = applyAlgToFacelets(solvedFacelets(), invertTokens(parsed.tokens));
    if (isUniformFacelets(facelets)) return { ok: false, error: { code: 'trivial-alg' } };
    const group = normalizeCustomName(entry && entry.group) || normalizeCustomName(defaultGroup) || '';
    return {
      ok: true,
      value: {
        id: entry && entry.id ? customSlug(entry.id, 'case') : null,
        name,
        group,
        alg: parsed.alg,
        facelets,
      },
    };
  }

  function uniqueCustomGroups(cases) {
    const out = [];
    (cases || []).forEach((item) => {
      if (item.group && out.indexOf(item.group) < 0) out.push(item.group);
    });
    return out;
  }

  function finalizeParsedCustomSet(input) {
    const errors = (input.errors || []).slice();
    const warnings = (input.warnings || []).slice();
    const name = normalizeCustomName(input.nameOverride) || normalizeCustomName(input.rawName) || normalizeCustomName(input.fallbackName);
    if (!name) errors.push({ code: 'missing-set-name', fatal: true });
    if (name && name.length > CUSTOM_LIMITS.nameChars) errors.push({ code: 'set-name-too-long', max: CUSTOM_LIMITS.nameChars, fatal: true });
    const defaultGroup = normalizeCustomName(input.rawGroup) || name;
    const entries = input.entries || [];
    if (entries.length > CUSTOM_LIMITS.casesPerSet) {
      errors.push({ code: 'too-many-cases', max: CUSTOM_LIMITS.casesPerSet, fatal: true });
    }
    const cases = [];
    const names = {};
    const algs = {};
    entries.slice(0, CUSTOM_LIMITS.casesPerSet).forEach((entry, index) => {
      const meta = entry.meta || { index: index + 1 };
      const checked = validateCustomCaseEntry(entry, defaultGroup);
      if (!checked.ok) {
        errors.push(Object.assign({}, meta, checked.error));
        return;
      }
      const nameKey = checked.value.name.toLowerCase();
      if (names[nameKey]) {
        errors.push(Object.assign({ code: 'duplicate-name', name: checked.value.name }, meta));
        return;
      }
      names[nameKey] = true;
      if (algs[checked.value.alg]) {
        warnings.push(Object.assign({ code: 'duplicate-alg', name: checked.value.name, other: algs[checked.value.alg] }, meta));
      } else {
        algs[checked.value.alg] = checked.value.name;
      }
      cases.push(checked.value);
    });
    if (!cases.length && !errors.length) errors.push({ code: 'no-cases' });
    const fatal = errors.some((item) => item.fatal);
    return {
      ok: cases.length > 0 && !fatal,
      format: input.format || 'text',
      id: input.id || null,
      name,
      description: normalizeCustomDescription(input.description),
      cases,
      groups: uniqueCustomGroups(cases),
      errors,
      warnings,
      validCount: cases.length,
      invalidCount: errors.length,
      fatal,
    };
  }

  function parseCustomTextSet(text, opts) {
    const o = opts || {};
    const lines = text.replace(/\r\n?/g, '\n').split('\n');
    let rawName = '';
    let rawDescription = '';
    let rawGroup = '';
    const entries = [];
    const errors = [];
    lines.forEach((raw, lineIndex) => {
      const line = raw.replace(/^\uFEFF/, '').trim();
      if (!line) return;
      if (line.indexOf('#') === 0 || line.indexOf('//') === 0) {
        const body = line.replace(/^(\/\/|#)+\s*/, '').trim();
        const match = /^(name|title|名称|标题|description|desc|描述|说明|group|分组|组)\s*[:：]\s*(.*)$/i.exec(body);
        if (!match) return;
        const key = match[1].toLowerCase();
        const value = match[2].trim();
        if (key === 'name' || key === 'title' || key === '名称' || key === '标题') rawName = rawName || value;
        else if (key === 'group' || key === '分组' || key === '组') rawGroup = rawGroup || value;
        else rawDescription = rawDescription || value;
        return;
      }
      const split = splitCustomCaseLine(line);
      if (split && split.error) {
        errors.push({ line: lineIndex + 1, code: split.error });
        return;
      }
      entries.push({ name: split.name, alg: split.alg, group: split.group, meta: { line: lineIndex + 1 } });
    });
    const fallbackName = o.fileName ? String(o.fileName).replace(/\.[^.]+$/, '') : '';
    return finalizeParsedCustomSet({
      format: 'text',
      id: null,
      nameOverride: o.name,
      rawName,
      rawGroup,
      description: rawDescription,
      entries,
      errors,
      warnings: [],
      fallbackName,
    });
  }

  function parseCustomJsonSet(text, opts) {
    const o = opts || {};
    const fallbackName = o.fileName ? String(o.fileName).replace(/\.[^.]+$/, '') : '';
    let root;
    try {
      root = JSON.parse(text);
    } catch (error) {
      return finalizeParsedCustomSet({
        format: 'json',
        nameOverride: o.name,
        entries: [],
        errors: [{ code: 'bad-json', detail: String(error && error.message ? error.message : error), fatal: true }],
        fallbackName,
      });
    }
    let rawName = '';
    let rawDescription = '';
    let rawGroup = '';
    let rawId = null;
    let rawCases = null;
    if (Array.isArray(root)) {
      rawCases = root;
    } else if (root && typeof root === 'object') {
      rawCases = Array.isArray(root.cases) ? root.cases
        : Array.isArray(root.items) ? root.items
          : Array.isArray(root.algs) ? root.algs : null;
      rawName = firstCustomString(root.name, root.title, root.setName, root.set);
      rawDescription = firstCustomString(root.description, root.desc);
      rawGroup = firstCustomString(root.group, root.defaultGroup);
      rawId = firstCustomString(root.id, root.key);
    }
    if (!rawCases) {
      return finalizeParsedCustomSet({
        format: 'json',
        nameOverride: o.name,
        entries: [],
        errors: [{ code: 'missing-cases', fatal: true }],
        fallbackName,
      });
    }
    const entries = [];
    const errors = [];
    const warnings = [];
    rawCases.forEach((item, index) => {
      const meta = { index: index + 1 };
      let entry = null;
      if (typeof item === 'string') {
        const split = splitCustomCaseLine(item);
        if (split && split.error) {
          errors.push(Object.assign({}, meta, { code: split.error }));
          return;
        }
        entry = { name: split.name, alg: split.alg, group: split.group };
      } else if (Array.isArray(item)) {
        entry = { name: item[0], alg: item[1] != null ? item[1] : item[3], group: item[2] };
      } else if (item && typeof item === 'object') {
        entry = {
          name: firstCustomString(item.name, item.title, item.case, item.label),
          alg: firstCustomString(item.alg, item.algorithm, item.formula, item.moves, item.sequence),
          group: firstCustomString(item.group, item.category, item.section, item.part),
          id: firstCustomString(item.id, item.key),
        };
      } else {
        errors.push(Object.assign({}, meta, { code: 'bad-case' }));
        return;
      }
      entry.meta = meta;
      entries.push(entry);
    });
    return finalizeParsedCustomSet({
      format: 'json',
      nameOverride: o.name,
      id: rawId ? customSlug(rawId, 'set') : null,
      rawName,
      rawGroup,
      description: rawDescription,
      entries,
      errors,
      warnings,
      fallbackName,
    });
  }

  /**
   * Parse + validate an imported custom algorithm list (JSON or plain text).
   * Never throws. Returns a draft with valid cases, per-row errors and warnings.
   * opts: { name?, fileName? } — used when the list does not carry a set name.
   */
  function parseCustomAlgList(text, opts) {
    const o = opts || {};
    const rawText = String(text == null ? '' : text).replace(/^\uFEFF/, '');
    const fallbackName = o.fileName ? String(o.fileName).replace(/\.[^.]+$/, '') : '';
    if (!rawText.trim()) {
      return finalizeParsedCustomSet({
        format: 'text',
        nameOverride: o.name,
        entries: [],
        errors: [{ code: 'empty-input', fatal: true }],
        fallbackName,
      });
    }
    if (rawText.length > CUSTOM_LIMITS.textChars) {
      return finalizeParsedCustomSet({
        format: 'text',
        nameOverride: o.name,
        entries: [],
        errors: [{ code: 'text-too-large', max: CUSTOM_LIMITS.textChars, fatal: true }],
        fallbackName,
      });
    }
    const trimmed = rawText.trim();
    if (trimmed[0] === '{' || trimmed[0] === '[') return parseCustomJsonSet(trimmed, Object.assign({}, o, { name: o.name, fileName: o.fileName }));
    return parseCustomTextSet(rawText, o);
  }

  function customAlgTemplate() {
    return [
      '# dsh-rubiks-cube 自定义公式列表',
      '# 每行一条：名称 | 公式 | 分组（分组可省略；也支持 Tab 分隔或「名称: 公式」）',
      '# name 与 description 指令可省略；JSON 支持 { "name": "...", "cases": [{ "name": "...", "alg": "...", "group": "..." }] }',
      '# name: 我的公式集',
      '# description: 例如 CFOP OLL / PLL、COLL、LSE、ZBLL ……',
      "OLL 21 | R U2 R' U' R U R' U' R U' R' | OLL",
      "OLL 22 | R U2 R2 U' R2 U' R2 U2 R | OLL",
      '',
    ].join('\n');
  }

  /** Export a stored custom set in the public JSON import format (without generated ids). */
  function exportCustomSetJson(set) {
    const s = set || {};
    return JSON.stringify({
      name: s.name || '',
      description: s.description || '',
      cases: (s.cases || []).map((item) => ({ name: item.name, alg: item.alg, group: item.group || '' })),
    }, null, 2);
  }

  /** Repair persisted custom sets; recomputes facelets so stale artefacts cannot render. */
  function sanitizeCustomSets(rawSets) {
    if (!Array.isArray(rawSets)) return [];
    const out = [];
    const usedSetIds = new Set();
    rawSets.slice(0, CUSTOM_LIMITS.sets).forEach((raw) => {
      if (!raw || typeof raw !== 'object') return;
      const name = normalizeCustomName(raw.name);
      if (!name) return;
      const wantedId = customSlug(raw.id || name, 'set');
      let id = wantedId;
      let suffix = 2;
      while (usedSetIds.has(id)) id = `${wantedId}-${suffix++}`;
      usedSetIds.add(id);
      const cases = [];
      const usedCaseIds = new Set();
      (Array.isArray(raw.cases) ? raw.cases : []).slice(0, CUSTOM_LIMITS.casesPerSet).forEach((rawCase) => {
        if (!rawCase || typeof rawCase !== 'object') return;
        const checked = validateCustomCaseEntry(rawCase, normalizeCustomName(raw.group) || name);
        if (!checked.ok) return;
        const storedId = typeof rawCase.id === 'string' ? rawCase.id : '';
        let slugPart = storedId;
        if (slugPart.indexOf('custom:') === 0) {
          const parts = slugPart.split(':');
          slugPart = parts.length >= 3 ? parts.slice(2).join(':') : '';
        }
        const baseSlug = customSlug(slugPart || checked.value.name, 'case');
        let caseSlug = baseSlug;
        let caseSuffix = 2;
        while (usedCaseIds.has(caseSlug)) caseSlug = `${baseSlug}-${caseSuffix++}`;
        usedCaseIds.add(caseSlug);
        cases.push({
          id: `custom:${id}:${caseSlug}`,
          name: checked.value.name,
          group: checked.value.group,
          alg: checked.value.alg,
          facelets: checked.value.facelets,
        });
      });
      if (!cases.length) return;
      const created = Number(raw.createdAt);
      const updated = Number(raw.updatedAt);
      out.push({
        id,
        name,
        description: normalizeCustomDescription(raw.description),
        enabled: raw.enabled !== false,
        createdAt: Number.isFinite(created) ? created : Date.now(),
        updatedAt: Number.isFinite(updated) ? updated : Date.now(),
        cases,
      });
    });
    return out;
  }

  /**
   * Add or replace a custom set. Replacing matches by set name (case-insensitive)
   * or explicit id and keeps createdAt / enabled; case stats with the same
   * deterministic case ids survive a re-import.
   */
  function importCustomSet(store, draft) {
    const base = store && typeof store === 'object' ? store : emptyStore();
    const d = draft || {};
    const name = normalizeCustomName(d.name);
    if (!name) return { ok: false, error: { code: 'missing-set-name' } };
    if (name.length > CUSTOM_LIMITS.nameChars) return { ok: false, error: { code: 'set-name-too-long', max: CUSTOM_LIMITS.nameChars } };
    const existingSets = Array.isArray(base.customSets) ? base.customSets : [];
    const nameKey = name.toLowerCase();
    const requestedId = d.id ? customSlug(d.id, 'set') : null;
    const existing = existingSets.find((item) => item.name.trim().toLowerCase() === nameKey)
      || (requestedId ? existingSets.find((item) => item.id === requestedId) : null)
      || null;
    if (!existing && existingSets.length >= CUSTOM_LIMITS.sets) {
      return { ok: false, error: { code: 'too-many-sets', max: CUSTOM_LIMITS.sets } };
    }
    let id = existing ? existing.id : (requestedId || customSlug(name, 'set'));
    if (!existing) {
      const wanted = id;
      let suffix = 2;
      while (existingSets.some((item) => item.id === id)) id = `${wanted}-${suffix++}`;
    }
    const rawCases = Array.isArray(d.cases) ? d.cases : [];
    const built = [];
    const usedSlugs = new Set();
    let skipped = 0;
    rawCases.slice(0, CUSTOM_LIMITS.casesPerSet).forEach((rawCase) => {
      const checked = validateCustomCaseEntry(rawCase, normalizeCustomName(d.group) || name);
      if (!checked.ok) {
        skipped += 1;
        return;
      }
      const baseSlug = customSlug(rawCase && rawCase.id ? rawCase.id : checked.value.name, 'case');
      let slug = baseSlug;
      let suffix = 2;
      while (usedSlugs.has(slug)) slug = `${baseSlug}-${suffix++}`;
      usedSlugs.add(slug);
      built.push({
        id: `custom:${id}:${slug}`,
        name: checked.value.name,
        group: checked.value.group,
        alg: checked.value.alg,
        facelets: checked.value.facelets,
      });
    });
    if (!built.length) return { ok: false, error: { code: 'no-valid-cases' } };
    const now = Date.now();
    const setObj = {
      id,
      name,
      description: normalizeCustomDescription(d.description),
      enabled: existing ? existing.enabled !== false : true,
      createdAt: existing && Number.isFinite(Number(existing.createdAt)) ? Number(existing.createdAt) : now,
      updatedAt: now,
      cases: built,
    };
    const next = deepClone(base);
    if (!Array.isArray(next.customSets)) next.customSets = [];
    const at = existing ? next.customSets.findIndex((item) => item.id === existing.id) : -1;
    if (at >= 0) next.customSets[at] = setObj;
    else next.customSets.push(setObj);
    if (existing) {
      const kept = new Set(built.map((item) => item.id));
      const nextStats = next.stats || {};
      const nextWrong = next.wrongPool || {};
      (existing.cases || []).forEach((item) => {
        if (!kept.has(item.id)) {
          delete nextStats[item.id];
          delete nextWrong[item.id];
        }
      });
    }
    return { ok: true, store: next, set: setObj, replaced: !!existing, skipped, total: built.length };
  }

  function removeCustomSet(store, setId) {
    const next = deepClone(store);
    const sets = Array.isArray(next.customSets) ? next.customSets : [];
    const set = sets.find((item) => item.id === setId);
    next.customSets = sets.filter((item) => item.id !== setId);
    if (set) {
      (set.cases || []).forEach((item) => {
        if (next.stats) delete next.stats[item.id];
        if (next.wrongPool) delete next.wrongPool[item.id];
      });
    }
    return next;
  }

  function setCustomSetEnabled(store, setId, enabled) {
    const sets = Array.isArray(store.customSets) ? store.customSets : [];
    return Object.assign({}, store, {
      customSets: sets.map((item) => (item.id === setId ? Object.assign({}, item, { enabled: !!enabled }) : item)),
    });
  }

  function customSetSummaries(store, now) {
    const at = now || Date.now();
    return (store.customSets || []).map((set) => {
      let learned = 0;
      let mastered = 0;
      let attempts = 0;
      let correct = 0;
      let due = 0;
      let wrong = 0;
      (set.cases || []).forEach((item) => {
        const st = store.stats && store.stats[item.id];
        if (!st) return;
        attempts += st.attempts || 0;
        correct += st.correct || 0;
        if (st.bucket !== 'unseen') learned += 1;
        if (st.bucket === 'mastered') mastered += 1;
        if (st.bucket !== 'unseen' && caseMemory(store, item.id, at).due) due += 1;
        if (store.wrongPool && store.wrongPool[item.id]) wrong += 1;
      });
      return {
        id: set.id,
        name: set.name,
        description: set.description || '',
        enabled: set.enabled !== false,
        total: (set.cases || []).length,
        learned,
        mastered,
        attempts,
        correct,
        accuracy: attempts ? Math.round((correct / attempts) * 100) : null,
        due,
        wrong,
        groups: uniqueCustomGroups(set.cases || []),
      };
    });
  }

  // ---- XP ------------------------------------------------------------------

  /** XP needed to advance from `level` to `level + 1`. */
  function levelNeed(level) {
    return 400 + (level - 1) * 200;
  }

  function levelInfo(xp) {
    let level = 1;
    let rest = Math.max(0, xp || 0);
    while (level < 99 && rest >= levelNeed(level)) {
      rest -= levelNeed(level);
      level += 1;
    }
    const need = levelNeed(level);
    return { level, cur: rest, need, pct: Math.round((rest / need) * 100), total: xp || 0 };
  }

  function addXp(store, amount) {
    store.xp = Math.max(0, (store.xp || 0) + Math.max(0, Math.round(amount)));
    return store;
  }

  // ---- attempts ------------------------------------------------------------

  function ema(previous, value, alpha) {
    if (value == null || !Number.isFinite(value)) return previous == null ? null : previous;
    if (previous == null) return value;
    return previous * (1 - alpha) + value * alpha;
  }

  function minOrNull(previous, value) {
    if (value == null) return previous == null ? null : previous;
    return previous == null ? value : Math.min(previous, value);
  }

  function touchDay(store, now) {
    const key = localDate(now);
    if (!store.days[key]) store.days[key] = emptyDay();
    return store.days[key];
  }

  function computeNextMemory(prevMem, opts) {
    const now = opts.now;
    const prevS = prevMem.stabilityDays > 0 ? prevMem.stabilityDays : 0.01;
    const prevD = prevMem.difficulty || 5;
    let nextS = prevS;
    let nextD = prevD;
    let nextDueAt = now + DAY_MS;

    if (opts.usedHint) {
      if (opts.wasUnseen && opts.grade === 'good') {
        nextS = 0.01;
        nextD = 5;
        nextDueAt = now + 3 * MIN_MS;
      } else {
        nextS = prevS < 0.2 ? 0.01 : clamp(prevS * 0.35, 0.01, 2);
        nextD = clamp(prevD + 1.2, 1, 10);
        nextDueAt = now + 2 * MIN_MS;
      }
    } else if (opts.grade === 'good') {
      if (opts.timed && !opts.fast) {
        nextS = clamp(Math.max(0.25, prevS) * 1.1, 0.25, 45);
        nextD = clamp(prevD + 0.2, 1, 10);
      } else {
        nextD = clamp(prevD - 0.35, 1, 10);
        if (opts.wasUnseen || prevS < 0.2) {
          nextS = 1.0;
        } else {
          const effort = clamp((1 - prevMem.retrievability) / 0.1, 0.05, 2.2);
          const gain = Math.max(0.25, (2.1 - 0.12 * nextD) * Math.pow(prevS, -0.12));
          nextS = clamp(prevS * (1 + effort * gain), 0.25, 90);
        }
      }
      nextDueAt = now + nextS * DAY_MS;
    } else if (opts.grade === 'hard') {
      nextD = clamp(prevD + 0.8, 1, 10);
      nextS = prevS < 0.2 ? 0.01 : clamp(prevS * 0.65, 0.01, 14);
      nextDueAt = now + 4 * MIN_MS;
    } else {
      nextD = clamp(prevD + 1.6, 1, 10);
      nextS = prevS < 0.2 ? 0.01 : clamp(prevS * 0.3, 0.01, 7);
      nextDueAt = now + 90 * 1000;
    }

    return {
      stabilityDays: Number(nextS.toFixed(4)),
      difficulty: Number(nextD.toFixed(2)),
      dueAt: Math.round(nextDueAt),
    };
  }

  /** Preview the next due timestamps for Anki-style grade buttons (1 / 2 / 3). */
  function previewGrades(store, caseId, now) {
    const at = now || Date.now();
    const prevMem = caseMemory(store, caseId, at);
    const wasUnseen = prevMem.bucket === 'unseen';
    return {
      good: computeNextMemory(prevMem, { now: at, wasUnseen, grade: 'good', usedHint: false, timed: false, fast: false }).dueAt,
      hard: computeNextMemory(prevMem, { now: at, wasUnseen, grade: 'hard', usedHint: false, timed: false, fast: false }).dueAt,
      wrong: computeNextMemory(prevMem, { now: at, wasUnseen, grade: 'wrong', usedHint: false, timed: false, fast: false }).dueAt,
    };
  }

  /**
   * Record one graded attempt and update FSRS-style memory state, wrong pool,
   * XP, streak, and active training time. Returns a NEW store.
   * attempt: { caseId, correct?, grade?: 'good'|'hard'|'wrong', usedHint?, recogMs?, execMs?, activeMs?, auf?, mode?, now? }
   */
  function recordAttempt(store, attempt) {
    const s = deepClone(store);
    const now = attempt.now || Date.now();
    const prevMem = caseMemory(s, attempt.caseId, now);
    const st = Object.assign(emptyCaseStats(), s.stats[attempt.caseId] || {});
    const wasUnseen = st.bucket === 'unseen';
    const rawGrade = attempt.grade || (attempt.correct ? 'good' : 'wrong');
    const grade = rawGrade === 'hard' ? 'hard' : rawGrade === 'wrong' ? 'wrong' : 'good';
    const usedHint = !!attempt.usedHint;
    const isPass = grade === 'good' && (!usedHint || wasUnseen);
    const timed = Number.isFinite(attempt.recogMs);
    const fast = timed && attempt.recogMs <= RECOG_TARGET_MS;
    const execTimed = Number.isFinite(attempt.execMs) && attempt.execMs > 0;

    st.attempts += 1;
    st.lastAt = now;
    if (!st.learnedAt) st.learnedAt = now;
    st.lastGrade = usedHint && !wasUnseen ? 'hint' : grade;
    st.lastResult = isPass ? 'correct' : 'wrong';

    if (usedHint) {
      st.streak = 0;
      if (wasUnseen && grade === 'good') {
        st.correct += 1;
        st.lastSlow = false;
      } else {
        st.lastSlow = true;
        st.bucket = 'learning';
      }
    } else if (grade === 'good') {
      st.correct += 1;
      if (timed && !fast) {
        st.lastSlow = true;
        st.streak = 0;
      } else {
        st.lastSlow = false;
        st.streak += 1;
        const dayKey = localDate(now);
        if (st.successDays.indexOf(dayKey) < 0) st.successDays = st.successDays.concat(dayKey).slice(-10);
      }
    } else if (grade === 'hard') {
      st.streak = 0;
      st.lastSlow = true;
      st.bucket = 'learning';
    } else {
      st.streak = 0;
      st.lastSlow = false;
      st.bucket = 'learning';
    }

    const memNext = computeNextMemory(prevMem, { now, wasUnseen, grade, usedHint, timed, fast });
    st.stabilityDays = memNext.stabilityDays;
    st.difficulty = memNext.difficulty;
    st.dueAt = memNext.dueAt;

    st.avgRecogMs = ema(st.avgRecogMs, attempt.recogMs, 0.22);
    st.bestRecogMs = minOrNull(st.bestRecogMs, attempt.recogMs);
    if (attempt.execMs != null) {
      st.avgExecMs = ema(st.avgExecMs, attempt.execMs, 0.22);
      st.bestExecMs = minOrNull(st.bestExecMs, attempt.execMs);
    }
    if (wasUnseen) st.bucket = 'learning';

    const shouldEnterWrongPool = grade === 'wrong' || (!wasUnseen && usedHint);
    if (shouldEnterWrongPool) {
      st.bucket = 'learning';
      const prev = s.wrongPool[attempt.caseId] || { count: 0, lastAt: null, lastRecogMs: null };
      s.wrongPool[attempt.caseId] = { count: prev.count + 1, lastAt: now, lastRecogMs: attempt.recogMs };
    } else if (isPass && !usedHint && s.wrongPool[attempt.caseId] && st.streak >= 2) {
      delete s.wrongPool[attempt.caseId];
    }

    const successDays = new Set(st.successDays || []).size;
    const recogSpeedOk = st.avgRecogMs == null || st.avgRecogMs <= RECOG_TARGET_MS;
    if (
      grade === 'good'
      && !usedHint
      && st.streak >= MASTERY_MIN_STREAK
      && recogSpeedOk
      && successDays >= MASTERY_MIN_DAYS
      && !s.wrongPool[attempt.caseId]
    ) {
      st.bucket = 'mastered';
    }
    s.stats[attempt.caseId] = st;

    s.agg.attempts += 1;
    if (isPass) s.agg.correct += 1;
    s.agg.recogEma = ema(s.agg.recogEma, attempt.recogMs, 0.15);
    if (attempt.execMs != null) s.agg.execEma = ema(s.agg.execEma, attempt.execMs, 0.15);

    s.history.push({
      caseId: attempt.caseId,
      ts: now,
      recogMs: attempt.recogMs == null ? null : Math.round(attempt.recogMs),
      execMs: attempt.execMs == null ? null : Math.round(attempt.execMs),
      correct: !!isPass,
      grade: st.lastGrade,
      usedHint,
      auf: attempt.auf || 0,
      mode: attempt.mode || 'train',
    });
    if (s.history.length > 500) s.history = s.history.slice(-500);

    const day = touchDay(s, now);
    day.questions += 1;
    if (isPass) day.correct += 1;
    if (Number.isFinite(attempt.activeMs) && attempt.activeMs > 0) {
      day.activeMs = (day.activeMs || 0) + clamp(attempt.activeMs, 1000, 120000);
      day.minutes = Math.max(day.minutes || 0, Math.round(day.activeMs / MIN_MS));
    } else if (execTimed || (timed && attempt.recogMs > 0)) {
      const est = clamp((attempt.execMs || attempt.recogMs || 0) + 5000, 2000, 90000);
      day.activeMs = (day.activeMs || 0) + est;
      day.minutes = Math.max(day.minutes || 0, Math.round(day.activeMs / MIN_MS));
    }
    const xpGain = isPass ? (wasUnseen ? 16 : 8) : 2;
    addXp(s, xpGain);
    day.xp += xpGain;
    const streak = computeStreak(s, now);
    if (streak.current > (s.bestStreak || 0)) s.bestStreak = streak.current;
    return s;
  }

  /** Mark an unseen case as already known (puts it into 1-day review queue). */
  function markCaseKnown(store, caseId, now) {
    const s = deepClone(store);
    const ts = now || Date.now();
    const st = Object.assign(emptyCaseStats(), s.stats[caseId] || {});
    if (st.bucket === 'unseen') {
      st.bucket = 'learning';
      st.learnedAt = ts;
      st.lastAt = ts;
      st.streak = 1;
      st.stabilityDays = 1.0;
      st.difficulty = 4.5;
      st.dueAt = ts + DAY_MS;
      s.stats[caseId] = st;
      delete s.wrongPool[caseId];
    }
    return s;
  }

  /** Reset a single case back to unseen so the adaptive queue re-teaches it. */
  function resetCaseProgress(store, caseId) {
    const s = deepClone(store);
    delete s.stats[caseId];
    delete s.wrongPool[caseId];
    return s;
  }

  /** Record that a new case was studied for the first time. */
  function recordLearn(store, caseId, now) {
    const s = deepClone(store);
    const st = Object.assign(emptyCaseStats(), s.stats[caseId] || {});
    if (st.bucket === 'unseen') {
      st.bucket = 'learning';
      st.learnedAt = now || Date.now();
      s.stats[caseId] = st;
      addXp(s, 40);
      const day = touchDay(s, now || Date.now());
      day.xp += 40;
    }
    return s;
  }

  /** Record one execution (hand-speed) repetition measured on a real cube. */
  function recordExec(store, caseId, execMs, now) {
    if (execMs == null || !Number.isFinite(execMs) || execMs <= 0) return store;
    const s = deepClone(store);
    const st = Object.assign(emptyCaseStats(), s.stats[caseId] || {});
    st.avgExecMs = ema(st.avgExecMs, execMs, 0.22);
    st.bestExecMs = minOrNull(st.bestExecMs, execMs);
    st.lastAt = now || Date.now();
    s.stats[caseId] = st;
    s.agg.execEma = ema(s.agg.execEma, execMs, 0.15);
    return s;
  }

  /** Record one full solve (times in ms). */
  function recordSolve(store, entry, now) {
    const s = deepClone(store);
    const ts = now || Date.now();
    const rec = {
      ts,
      totalMs: Math.round(entry.totalMs || 0),
      cmllMs: entry.cmllMs == null ? null : Math.round(entry.cmllMs),
      stuck: entry.stuck || null,
    };
    s.solves.push(rec);
    if (s.solves.length > 300) s.solves = s.solves.slice(-300);
    const day = touchDay(s, ts);
    addXp(s, 25);
    day.xp += 25;
    return s;
  }

  /** Minutes of training for today (used by the daily goal / streak). */
  function addTrainingMs(store, ms, now) {
    const s = deepClone(store);
    const day = touchDay(s, now || Date.now());
    day.minutes += Math.round((ms || 0) / 60000);
    return s;
  }

  /**
   * Close out a session: mark the plan day, streak, XP.
   * session: { dayNum, budgetMs, elapsedMs, questionsAsked, questionsCorrect, partial }
   */
  function finishSession(store, session, now) {
    const s = deepClone(store);
    const ts = now || Date.now();
    if (!s.plan.startDate) s.plan.startDate = localDate(ts);
    const dayNum = clamp(session.dayNum || currentPlanDay(s.plan), 1, 14);
    const ratioDone = session.budgetMs ? clamp((session.elapsedMs || 0) / session.budgetMs, 0, 1) : 0;
    const partial = ratioDone < 0.55 || session.partial === true;
    if (!partial) {
      if (s.plan.completed.indexOf(dayNum) < 0) s.plan.completed.push(dayNum);
      s.plan.completed.sort((a, b) => a - b);
      const p = s.plan.partial.indexOf(dayNum);
      if (p >= 0) s.plan.partial.splice(p, 1);
    } else if (s.plan.partial.indexOf(dayNum) < 0) {
      s.plan.partial.push(dayNum);
    }
    s.plan.current = currentPlanDay(s.plan);
    const day = touchDay(s, ts);
    day.sessions += 1;
    if (!partial) addXp(s, 100);
    else addXp(s, 20);
    day.xp += partial ? 20 : 100;
    const streak = computeStreak(s, ts);
    if (streak.current > (s.bestStreak || 0)) s.bestStreak = streak.current;
    return { store: s, partial, ratioDone };
  }

  // ---- derived statistics --------------------------------------------------

  function computeStreak(store, now) {
    const today = localDate(now || Date.now());
    const days = store.days || {};
    const active = (key) => {
      const d = days[key];
      return !!d && (d.questions > 0 || d.sessions > 0 || d.minutes > 0);
    };
    let cursor = today;
    let current = 0;
    if (!active(today)) {
      const y = shiftDate(today, -1);
      if (!active(y)) return { current: 0, best: store.bestStreak || 0, today: active(today) };
      cursor = y;
    }
    for (let i = 0; i < 400; i += 1) {
      if (!active(cursor)) break;
      current += 1;
      cursor = shiftDate(cursor, -1);
    }
    return { current, best: Math.max(current, store.bestStreak || 0), today: active(today) };
  }

  function caseStatus(store, caseId, now) {
    const st = store.stats[caseId] || emptyCaseStats();
    const mem = caseMemory(store, caseId, now);
    const accuracy = st.attempts ? Math.round((st.correct / st.attempts) * 100) : null;
    return {
      bucket: st.bucket,
      attempts: st.attempts,
      correct: st.correct,
      accuracy,
      avgRecogMs: st.avgRecogMs,
      bestRecogMs: st.bestRecogMs,
      avgExecMs: st.avgExecMs,
      bestExecMs: st.bestExecMs,
      streak: st.streak,
      successDays: Array.isArray(st.successDays) ? st.successDays.length : 0,
      lastSlow: !!st.lastSlow,
      lastGrade: st.lastGrade || null,
      lastAt: st.lastAt,
      inWrongPool: !!store.wrongPool[caseId],
      learnedAt: st.learnedAt,
      stabilityDays: mem.stabilityDays,
      difficulty: mem.difficulty,
      retrievability: mem.retrievability,
      dueAt: mem.dueAt,
      due: mem.due,
      dueNow: mem.dueNow,
      fragile: mem.fragile,
    };
  }

  function groupStats(store, cases) {
    return GROUPS.map((g) => {
      const groupCases = cases.filter((c) => !c.custom && c.group === g.key);
      let attempts = 0;
      let correct = 0;
      let learned = 0;
      let mastered = 0;
      let recogSum = 0;
      let recogN = 0;
      groupCases.forEach((c) => {
        const st = store.stats[c.id];
        if (!st) return;
        attempts += st.attempts || 0;
        correct += st.correct || 0;
        if (st.bucket !== 'unseen') learned += 1;
        if (st.bucket === 'mastered') mastered += 1;
        if (st.avgRecogMs != null) {
          recogSum += st.avgRecogMs;
          recogN += 1;
        }
      });
      return {
        key: g.key,
        total: groupCases.length,
        learned,
        mastered,
        attempts,
        correct,
        accuracy: attempts ? Math.round((correct / attempts) * 100) : null,
        avgRecogMs: recogN ? recogSum / recogN : null,
      };
    });
  }

  function overview(store, cases, now) {
    const at = now || Date.now();
    const todayKey = localDate(at);
    const today = store.days[todayKey] || emptyDay();
    const attempted = cases.filter((c) => store.stats[c.id] && store.stats[c.id].attempts > 0).length;
    const learned = cases.filter((c) => store.stats[c.id] && store.stats[c.id].bucket !== 'unseen').length;
    const mastered = cases.filter((c) => store.stats[c.id] && store.stats[c.id].bucket === 'mastered').length;
    const dueCount = cases.filter((c) => {
      const st = store.stats[c.id];
      return st && st.bucket !== 'unseen' && caseMemory(store, c.id, at).due;
    }).length;
    const totalAttempts = (store.agg && store.agg.attempts) || 0;
    const totalCorrect = (store.agg && store.agg.correct) || 0;
    const streak = computeStreak(store, at);
    const plan = planProgress(store, at);
    const level = levelInfo(store.xp);
    return {
      today,
      todayKey,
      attempted,
      learned,
      mastered,
      dueCount,
      total: cases.length,
      attempts: totalAttempts,
      correct: totalCorrect,
      accuracy: totalAttempts ? Math.round((totalCorrect / totalAttempts) * 100) : null,
      avgRecogMs: store.agg ? store.agg.recogEma : null,
      avgExecMs: store.agg ? store.agg.execEma : null,
      wrongCount: Object.keys(store.wrongPool || {}).length,
      streak,
      plan,
      level,
      minutesToday: today.minutes || 0,
      sessions: store.plan ? store.plan.completed.length : 0,
    };
  }

  function planProgress(store, now) {
    const plan = store.plan || { completed: [], startDate: null };
    const completed = plan.completed || [];
    const day = currentPlanDay(plan);
    const calendar = plan.startDate ? dayDiff(plan.startDate, localDate(now || Date.now())) + 1 : 1;
    const remainingDays = Math.max(1, 15 - day);
    const pending = PLAN_DAYS.length - completed.length;
    return {
      day,
      calendar: clamp(calendar, 1, 999),
      completed,
      partial: plan.partial || [],
      completedCount: completed.length,
      totalDays: PLAN_DAYS.length,
      pending,
      startDate: plan.startDate,
      behind: plan.startDate ? Math.max(0, calendar - day) : 0,
      finishDate: plan.startDate ? shiftDate(plan.startDate, 13) : null,
      remainingDays,
    };
  }

  function activitySeries(store, now, daysCount) {
    const n = daysCount || 14;
    const todayKey = localDate(now || Date.now());
    const out = [];
    for (let i = 0; i < n; i += 1) {
      const key = shiftDate(todayKey, i - (n - 1));
      const d = store.days[key] || emptyDay();
      out.push({ date: key, questions: d.questions || 0, minutes: d.minutes || 0, xp: d.xp || 0, sessions: d.sessions || 0 });
    }
    return out;
  }

  function recentWrong(store, cases, limit) {
    const byId = Object.fromEntries(cases.map((c) => [c.id, c]));
    return Object.keys(store.wrongPool || {})
      .map((id) => ({ id, case: byId[id], entry: store.wrongPool[id] }))
      .filter((x) => x.case)
      .sort((a, b) => (b.entry.count || 0) - (a.entry.count || 0) || (b.entry.lastAt || 0) - (a.entry.lastAt || 0))
      .slice(0, limit || 8);
  }

  function recentAttempts(store, cases, limit) {
    const byId = Object.fromEntries(cases.map((c) => [c.id, c]));
    return (store.history || [])
      .slice(-(limit || 12))
      .reverse()
      .map((a) => ({ attempt: a, case: byId[a.caseId] }))
      .filter((x) => x.case);
  }

  function solveAverage(store, count) {
    const list = (store.solves || []).slice(-(count || 5));
    if (!list.length) return null;
    return sum(list.map((s) => s.totalMs)) / list.length;
  }

  function caseGrid(store, cases, now) {
    return cases.map((c) => ({ case: c, status: caseStatus(store, c.id, now) }));
  }

  // ---- action-level helpers used by the UI --------------------------------

  const BUCKET_LABEL_KEY = {
    unseen: 'bucket.unseen',
    learning: 'bucket.learning',
    mastered: 'bucket.mastered',
  };

  const ACTION_XP = {
    correct: 8,
    wrong: 2,
    learn: 40,
    solve: 25,
    session: 100,
    sessionPartial: 20,
  };

  return {
    SCHEMA,
    STORE_KEY,
    ACTIVE_KEY,
    LEGACY_STORE_KEY,
    LEGACY_ACTIVE_KEY,
    CASE_ORDER_HINT,
    clamp,
    pad2,
    sum,
    localDate,
    dateToUtc,
    dayDiff,
    fmtMs,
    fmtClock,
    fmtClockTenths,
    fmtMinutes,
    dueInterval,
    pct,
    ratio,
    seededRng,
    randInt,
    shuffle,
    pickOne,
    deepClone,
    GROUPS,
    GROUP_ORDER,
    PLAN_ORDER,
    GROUP_BY_KEY,
    POS_ORDER,
    FACE_ORDER,
    PALETTES,
    PALETTE_KEYS,
    PRESET_COLORS,
    COLOR_HEX,
    COLOR_IDS,
    OPPOSITE_COLOR,
    UNKNOWN_FILL,
    STICKER_STROKE,
    RECOG_TARGET_MS,
    MASTERY_MIN_STREAK,
    MASTERY_MIN_DAYS,
    TWIST_CLASS,
    aufLabel,
    solveAlgWithAuf,
    algChunks,
    aufScrambleToken,
    aufCorner,
    resolvePalette,
    paletteFromSettings,
    paletteKey,
    customPalette,
    parseAlg,
    parseAlgStrict,
    invertTokens,
    simplifyTokens,
    simplifyAlgText,
    tokensToString,
    inverseAlg,
    solvedFacelets,
    applyFaceletMove,
    applyAlgToFacelets,
    customFaceletsForAlg,
    isUniformFacelets,
    facelet3dLayout,
    faceletNetLayout,
    faceletCaseView,
    scrambleFor,
    randomLseToken,
    uExponent,
    uTokenFor,
    scrambleScenario,
    setupScramble,
    caseCells,
    groupFromTwist,
    netCells,
    isoCells,
    cube3dLayout,
    caseView,
    CUSTOM_LIMITS,
    isCaseEnabled,
    collectCases,
    parseCustomAlgList,
    customAlgTemplate,
    exportCustomSetJson,
    sanitizeCustomSets,
    importCustomSet,
    removeCustomSet,
    setCustomSetEnabled,
    customSetSummaries,
    caseWeight,
    weightedPick,
    pickTrainCase,
    caseMemory,
    casePriority,
    pickSmartCase,
    makeQuestion,
    CURRICULUM_STAGES,
    CURRICULUM_ORDER,
    adaptiveQueueSummary,
    pickAdaptiveCase,
    PLAN_DAYS,
    PLAN_DAY_BY_NUM,
    currentPlanDay,
    planDayFor,
    learnQueueFor,
    buildSession,
    defaultSettings,
    emptyStore,
    emptyCaseStats,
    emptyDay,
    sanitizeStore,
    loadStore,
    saveStore,
    loadActive,
    saveActive,
    clearActive,
    exportStoreData,
    importStoreData,
    levelNeed,
    levelInfo,
    addXp,
    ema,
    previewGrades,
    recordAttempt,
    recordLearn,
    recordExec,
    recordSolve,
    addTrainingMs,
    finishSession,
    markCaseKnown,
    resetCaseProgress,
    computeStreak,
    caseStatus,
    groupStats,
    overview,
    planProgress,
    activitySeries,
    recentWrong,
    recentAttempts,
    solveAverage,
    caseGrid,
    BUCKET_LABEL_KEY,
    ACTION_XP,
  };
})();

if (typeof globalThis !== 'undefined') globalThis.CMLLCore = CMLLCore;
