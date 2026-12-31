#!/usr/bin/env node
/**
 * Module-wiring smoke test for the generated client bundle.
 *
 * It does NOT render React or emulate the DOM; it only executes the lazy-CJS
 * factory the Harness page would execute, checks the registry calls that
 * `apply()` makes, and validates static bundle constraints.
 *
 * Run: node tools/test-client.mjs
 */

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { pathToFileURL, fileURLToPath } from 'node:url';
import path from 'node:path';
import { CASES } from '../src/cases.generated.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const source = await readFile(path.join(root, 'client.js'), 'utf8');

let checks = 0;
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

// --- static constraints ----------------------------------------------------
check('bundle is a lazy-CJS ModuleLoader registration with the package id', () => {
  assert.ok(source.startsWith('/* dsh-cmll-trainer'), 'generated banner');
  assert.ok(source.includes('window.__ModuleLoader__.load({'), 'module loader call');
  assert.ok(source.includes("id: \"@local/dsh-cmll-trainer\""), 'bundle id matches package name');
  assert.ok(source.includes('factory(require) {'), 'factory signature');
  assert.ok(!/^\s*import\s/m.test(source), 'no ESM import statements');
  assert.ok(!/require\(\s*['"]@deepseek-ai\//.test(source), 'no Harness Client package imports');
  assert.ok(!source.includes('http://') && !source.includes('https://'), 'no remote URLs');
});

check('bundle embeds the full case library and locale dictionaries', () => {
  const caseIds = new Set(source.match(/CMLL-(?:O3|O6|T\d|U\d|L\d|S\d|aS\d|H\d|Pi\d)/g) || []);
  assert.ok(caseIds.size >= 42, `case ids in bundle: ${caseIds.size}`);
  assert.ok(source.includes('const CASES = ['), 'CASES const');
  assert.ok(source.includes('const DICT_ZH = {'), 'zh dict');
  assert.ok(source.includes('const DICT_EN = {'), 'en dict');
  assert.ok(source.includes('const ALG_SET_VERSION = "'), 'algset version');
});

// --- execute the factory ---------------------------------------------------
let registration = null;
globalThis.window = {
  __ModuleLoader__: {
    load(definition) { registration = definition; },
  },
};
const ReactStub = {
  createElement: () => null,
  Fragment: Symbol('Fragment'),
  useRef: (value) => ({ current: value === undefined ? null : value }),
  useState: (value) => [typeof value === 'function' ? value() : value, () => {}],
  useEffect: () => {},
  useMemo: (factory) => factory(),
  useCallback: (fn) => fn,
};
await import(pathToFileURL(path.join(root, 'client.js')).href);

check('factory executes and returns a Cordis plugin with slot registration', () => {
  assert.ok(registration, 'ModuleLoader.load called');
  assert.equal(registration.id, '@local/dsh-cmll-trainer');
  const plugin = registration.factory((name) => {
    if (name === 'react') return ReactStub;
    throw new Error(`unexpected require(${name})`);
  });
  assert.equal(typeof plugin.apply, 'function', 'apply');
  assert.deepEqual(plugin.inject, ['slots', 'locale'], 'inject list');
  assert.equal(plugin.apply.length, 1, 'apply(ctx)');

  const calls = { main: null, sidebar: null, locale: null, effects: [] };
  const ctx = {
    effect: (fn, label) => { calls.effects.push(label); const dispose = fn(); return typeof dispose === 'function' ? dispose : () => {}; },
    locale: {
      register: (ns, dicts) => { calls.locale = { ns, dicts }; return () => {}; },
      bind: (ns) => (key) => key,
    },
    slots: {
      inject: (name, callback) => {
        const register = (options, component) => { if (name === 'main') calls.main = { options, component }; else calls.sidebar = { options, component }; return () => {}; };
        callback(() => {}); // the callback ignores its argument; registrations go through ctx.slots.register
        return () => {};
      },
      register: (options, component) => {
        if (options.name === 'main') calls.main = { options, component };
        else calls.sidebar = { options, component };
        return () => {};
      },
    },
  };
  plugin.apply(ctx);
  assert.ok(calls.effects.some((label) => String(label).includes('dictionaries')), 'locale effect registered');
  assert.ok(calls.locale && calls.locale.ns === 'cmllTrainer', 'locale namespace');
  assert.ok(calls.locale.dicts.zh && calls.locale.dicts.en, 'zh + en dictionaries');
  assert.ok(Object.keys(calls.locale.dicts.zh).length > 300, 'zh dictionary size');
  assert.equal(Object.keys(calls.locale.dicts.zh).length, Object.keys(calls.locale.dicts.en).length, 'dictionary key parity');
  assert.ok(!('meta' in calls.locale.dicts.zh), 'meta stripped from runtime dict');
  assert.equal(typeof calls.locale.dicts.zh['appTitle'], 'string', 'runtime string present');
  assert.equal(CASES.length, 42, 'all 42 cases present');
  CASES.forEach((c) => {
    const cueKey = `cue.${c.name}`;
    assert.ok(typeof calls.locale.dicts.zh[cueKey] === 'string' && calls.locale.dicts.zh[cueKey].length > 0, `zh ${cueKey}`);
    assert.ok(typeof calls.locale.dicts.en[cueKey] === 'string' && calls.locale.dicts.en[cueKey].length > 0, `en ${cueKey}`);
  });
  assert.ok(calls.main, 'main panel registered');
  assert.equal(calls.main.options.key, 'cmll-trainer', 'panel id');
  assert.equal(typeof calls.main.component, 'function', 'page component');
  assert.ok(calls.sidebar, 'sidebar icon registered');
  assert.equal(calls.sidebar.options.id, 'cmll-trainer', 'icon id matches panel');
  assert.equal(calls.sidebar.options.order, 20, 'sidebar order');
  assert.equal(calls.sidebar.options.label(), 'panel', 'localized label');
  assert.equal(typeof calls.sidebar.component, 'function', 'icon component');
});

check('bundled core exposes the expected API surface', () => {
  const Core = globalThis.CMLLCore;
  assert.ok(Core, 'CMLLCore global');
  ['pickAdaptiveCase', 'adaptiveQueueSummary', 'previewGrades', 'recordAttempt', 'markCaseKnown', 'resetCaseProgress', 'dueInterval', 'netCells', 'isoCells', 'aufCorner', 'levelInfo', 'scrambleScenario', 'setupScramble', 'algChunks', 'solveAlgWithAuf'].forEach((key) => {
    assert.equal(typeof Core[key], 'function', `Core.${key}`);
  });
  assert.equal(Core.CURRICULUM_ORDER.length, 42, 'curriculum order length');
  const store = Core.emptyStore();
  const pick = Core.pickAdaptiveCase(store, [{ id: 'CMLL-S1', group: 'S' }]);
  assert.equal(pick.caseId, 'CMLL-S1', 'adaptive pick returns first curriculum case');
  assert.equal(pick.reason, 'new', 'adaptive pick reason');
});

console.log('');
if (failures.length) {
  console.error(`FAIL: ${failures.length}/${checks} checks failed`);
  failures.forEach((failure) => console.error(`  - ${failure.name}: ${failure.error.message}`));
  process.exit(1);
}
console.log(`PASS: ${checks}/${checks} checks passed (client bundle wiring, ${Math.round(source.length / 1024)} KB)`);
