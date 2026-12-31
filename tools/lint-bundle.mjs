#!/usr/bin/env node
/**
 * Static no-undef style check for the generated browser bundle.
 *
 * The bundle is one big classic script executed inside the ModuleLoader factory
 * (`client.js`). It is not a module, so Node cannot import it directly as an
 * executable scope; acorn parses it and a small scope-ish walker flags any
 * identifier that is referenced but never declared in the bundle, which
 * catches typo'd helper names, missing imports and deleted functions.
 *
 * acorn ships with the DSH profile installation; this tool locates it via
 * DSH_PROFILE_DIR (set in profile-launched shells) or a local node_modules.
 * Run: node tools/lint-bundle.mjs
 */

import { readFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');

const candidates = [
  process.env.DSH_PROFILE_DIR ? path.join(process.env.DSH_PROFILE_DIR, 'node_modules/acorn/dist/acorn.mjs') : null,
  path.join(root, 'node_modules/acorn/dist/acorn.mjs'),
].filter(Boolean);

let acorn = null;
for (const candidate of candidates) {
  try {
    acorn = await import(pathToFileURL(candidate).href);
    break;
  } catch (error) {
    /* try next */
  }
}
if (!acorn) {
  console.log('SKIP: acorn not found (set DSH_PROFILE_DIR to the running profile directory)');
  process.exit(0);
}

const source = await readFile(path.join(root, 'client.js'), 'utf8');
const ast = acorn.parse(source, { ecmaVersion: 'latest', sourceType: 'script' });

const GLOBALS = new Set([
  'React', 'h', 'window', 'document', 'localStorage', 'console', 'setTimeout', 'clearTimeout',
  'setInterval', 'clearInterval', 'requestAnimationFrame', 'cancelAnimationFrame', 'Date', 'Math',
  'JSON', 'Object', 'Array', 'String', 'Number', 'Boolean', 'Symbol', 'Set', 'Map', 'WeakMap',
  'Promise', 'Error', 'TypeError', 'isFinite', 'isNaN', 'parseInt', 'parseFloat', 'Infinity',
  'NaN', 'undefined', 'null', 'true', 'false', 'globalThis', 'Blob', 'URL', 'FileReader', 'Intl',
  'AudioContext', 'webkitAudioContext', 'navigator', 'arguments', 'require', 'exports', 'module',
  'process', 'RegExp', 'Function', 'BigInt', 'Uint8Array', 'encodeURIComponent', 'decodeURIComponent',
  'queueMicrotask', 'structuredClone', 'performance',
]);

const declared = new Set();
const refs = []; // { name, line }
let parentStack = [];

function isNode(value) {
  return value && typeof value === 'object' && typeof value.type === 'string';
}

function declarePattern(node) {
  if (!node) return;
  switch (node.type) {
    case 'Identifier':
      declared.add(node.name);
      break;
    case 'ObjectPattern':
      node.properties.forEach((prop) => {
        if (prop.type === 'RestElement') declarePattern(prop.argument);
        else declarePattern(prop.value);
      });
      break;
    case 'ArrayPattern':
      node.elements.forEach((element) => declarePattern(element));
      break;
    case 'AssignmentPattern':
      declarePattern(node.left);
      break;
    case 'RestElement':
      declarePattern(node.argument);
      break;
    default:
      break;
  }
}

function skipIdentifier(node, parent) {
  if (!parent) return false;
  switch (parent.type) {
    case 'MemberExpression':
      return parent.property === node && !parent.computed;
    case 'Property':
      return parent.key === node && !parent.computed && parent.shorthand === false;
    case 'MethodDefinition':
    case 'PropertyDefinition':
      return parent.key === node && !parent.computed;
    case 'VariableDeclarator':
      return parent.id === node;
    case 'FunctionDeclaration':
    case 'FunctionExpression':
    case 'ArrowFunctionExpression':
      return parent.id === node || parent.params.indexOf(node) >= 0;
    case 'ClassDeclaration':
    case 'ClassExpression':
      return parent.id === node;
    case 'CatchClause':
      return parent.param === node;
    case 'LabeledStatement':
      return parent.label === node;
    case 'BreakStatement':
    case 'ContinueStatement':
      return parent.label === node;
    default:
      return false;
  }
}

function walk(node, parent) {
  if (!isNode(node)) return;
  if (node.type === 'VariableDeclaration') {
    node.declarations.forEach((decl) => declarePattern(decl.id));
  } else if (node.type === 'FunctionDeclaration' || node.type === 'FunctionExpression' || node.type === 'ArrowFunctionExpression') {
    if (node.id) declared.add(node.id.name);
    node.params.forEach((param) => declarePattern(param));
  } else if (node.type === 'ClassDeclaration' || node.type === 'ClassExpression') {
    if (node.id) declared.add(node.id.name);
  } else if (node.type === 'CatchClause') {
    declarePattern(node.param);
  }

  if (node.type === 'Identifier' && !skipIdentifier(node, parent)) {
    refs.push({ name: node.name, line: node.loc ? node.loc.start.line : 0 });
  }

  parentStack.push(node);
  for (const key of Object.keys(node)) {
    if (key === 'type' || key === 'start' || key === 'end' || key === 'loc' || key === 'range') continue;
    const value = node[key];
    if (Array.isArray(value)) value.forEach((child) => walk(child, node));
    else if (isNode(value)) walk(value, node);
  }
  parentStack.pop();
}

walk(ast, null);

const unresolved = [];
const seen = new Set();
for (const ref of refs) {
  if (declared.has(ref.name) || GLOBALS.has(ref.name)) continue;
  const key = `${ref.name}:${ref.line}`;
  if (seen.has(key)) continue;
  seen.add(key);
  unresolved.push(ref);
}

const uniqueNames = [...new Set(unresolved.map((ref) => ref.name))];
if (unresolved.length) {
  console.error(`FAIL: ${uniqueNames.length} unresolved identifier(s):`);
  uniqueNames.slice(0, 40).forEach((name) => {
    const lines = unresolved.filter((ref) => ref.name === name).map((ref) => ref.line).slice(0, 5).join(',');
    console.error(`  - ${name} (client.js lines ${lines})`);
  });
  process.exit(1);
}
console.log(`PASS: no unresolved identifiers (${refs.length} references, ${declared.size} declarations, ${source.length} bytes)`);
