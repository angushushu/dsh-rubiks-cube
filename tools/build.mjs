#!/usr/bin/env node
/**
 * Build the browser bundle for @local/dsh-cmll-trainer.
 *
 * Concatenates the plain-script fragments in src/ into the lazy-CJS
 * `window.__ModuleLoader__.load({ id, factory(require) })` artifact that the
 * Harness Web page loads, and inlines the generated case data + locale
 * dictionaries. No dependencies, no network.
 *
 * Usage: node tools/build.mjs [--check]
 *   --check   build into memory, validate, and fail if client.js is stale.
 */

import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const checkOnly = process.argv.includes('--check');

const pkg = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
const name = pkg.name;

const fragments = [
  'src/core.js',
  'src/styles.js',
  'src/shared.js',
  'src/tabs-train.js',
  'src/tabs-stats.js',
  'src/tabs-settings.js',
  'src/app.js',
];

const sources = {};
for (const rel of fragments) {
  sources[rel] = await readFile(path.join(root, rel), 'utf8');
}

const casesModule = await import(pathToFileURL(path.join(root, 'src/cases.generated.js')).href);
const { CASES, ALG_SET_VERSION } = casesModule;
if (!Array.isArray(CASES) || CASES.length !== 42) {
  throw new Error(`cases.generated.js must export 42 CASES (got ${CASES && CASES.length})`);
}
const expectedGroups = { O: 2, T: 6, U: 6, L: 6, S: 6, aS: 6, H: 4, Pi: 6 };
const counts = {};
for (const c of CASES) counts[c.group] = (counts[c.group] || 0) + 1;
for (const [group, n] of Object.entries(expectedGroups)) {
  if (counts[group] !== n) throw new Error(`group ${group} count mismatch: ${counts[group]} != ${n}`);
}

function dictFromLocale(json) {
  const out = {};
  for (const [key, value] of Object.entries(json)) {
    if (key === 'meta') continue;
    if (typeof value !== 'string') throw new Error(`locale value for ${key} must be a string`);
    out[key] = value;
  }
  return out;
}

const zhJson = JSON.parse(await readFile(path.join(root, 'locale/zh.json'), 'utf8'));
const enJson = JSON.parse(await readFile(path.join(root, 'locale/en.json'), 'utf8'));
const zh = dictFromLocale(zhJson);
const en = dictFromLocale(enJson);

const missing = Object.keys(zh).filter((k) => !(k in en));
const missingEn = Object.keys(en).filter((k) => !(k in zh));
if (missing.length || missingEn.length) {
  throw new Error(`locale dictionaries differ: missing in en=[${missing.join(', ')}] missing in zh=[${missingEn.join(', ')}]`);
}
for (const key of ['meta.title', 'meta.description']) {
  if (!zhJson.meta || !zhJson.meta[key.split('.')[1]]) throw new Error(`locale/zh.json ${key} is required`);
  if (!enJson.meta || !enJson.meta[key.split('.')[1]]) throw new Error(`locale/en.json ${key} is required`);
}

const banner = `/* dsh-cmll-trainer — generated browser bundle. Do not edit by hand.
 * Build: node tools/build.mjs   (sources: src/*.js, src/cases.generated.js, locale/*.json)
 * algset: ${ALG_SET_VERSION} · cases: ${CASES.length}
 */`;

const body = [
  banner,
  'window.__ModuleLoader__.load({',
  `  id: ${JSON.stringify(name)},`,
  '  factory(require) {',
  "    'use strict';",
  "    const React = require('react');",
  '    const h = React.createElement;',
  "    const NS = 'cmllTrainer';",
  "    const PANEL_ID = 'cmll-trainer';",
  `    const ALG_SET_VERSION = ${JSON.stringify(ALG_SET_VERSION)};`,
  `    const CASES = ${JSON.stringify(CASES)};`,
  '    const CASE_BY_ID = Object.fromEntries(CASES.map((c) => [c.id, c]));',
  `    const DICT_ZH = ${JSON.stringify(zh)};`,
  `    const DICT_EN = ${JSON.stringify(en)};`,
  '',
  ...fragments.map((rel) => [
    `    /* ---------- ${rel} ---------- */`,
    sources[rel].replace(/\r\n/g, '\n').split('\n').map((line) => (line ? `    ${line}` : '')).join('\n'),
    '',
  ]).flat(),
  '  },',
  '});',
  '',
].join('\n');

// Validate JavaScript syntax before writing anything.
try {
  // eslint-disable-next-line no-new-func
  new Function(body);
} catch (error) {
  throw new Error(`generated bundle failed to parse: ${error.message}`);
}
const requiredMarkers = ['window.__ModuleLoader__.load', 'createPlugin(React)', 'CMLLCore', 'cmll-trainer'];
for (const marker of requiredMarkers) {
  if (!body.includes(marker)) throw new Error(`generated bundle is missing marker: ${marker}`);
}

const target = path.join(root, 'client.js');
const previous = await readFile(target, 'utf8').catch(() => null);
const stale = previous !== body;
if (checkOnly) {
  if (stale) {
    console.error(`STALE: ${path.relative(process.cwd(), target)} does not match a fresh build`);
    process.exit(1);
  }
  console.log(`PASS: client.js is up to date (${Buffer.byteLength(body)} bytes, ${CASES.length} cases, ${Object.keys(zh).length} strings)`);
} else if (!stale) {
  console.log(`unchanged: client.js already matches (${Buffer.byteLength(body)} bytes)`);
} else {
  await writeFile(target, body, 'utf8');
  console.log(`wrote ${path.relative(process.cwd(), target)} (${Buffer.byteLength(body)} bytes)`);
  console.log(`  cases: ${CASES.length} · algset: ${ALG_SET_VERSION} · locale strings: zh ${Object.keys(zh).length} / en ${Object.keys(en).length}`);
}
