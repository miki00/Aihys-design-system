import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { Script } from 'node:vm';
import { tokens } from './tokens.js';

const read = (file) => readFileSync(new URL(file, import.meta.url), 'utf8');
const json = (file) => JSON.parse(read(file));
const catalog = json('catalog.json');
const registry = json('package.json');

test('catalog entries have code exports, Figma evidence, rules and unique state IDs', () => {
  const modules = read('components.js');
  const types = read('components.d.ts');
  assert.equal(catalog.package, registry.name);
  assert.equal(catalog.components.length, new Set(catalog.components.map(({ id }) => id)).size);
  for (const { id, export: name, states, props, rules, figmaNode } of catalog.components) {
    assert.match(figmaNode, /^\d+:\d+$/, id);
    assert.match(modules, new RegExp('export const ' + name + ' ='));
    assert.match(types, new RegExp('export declare const ' + name + ':'));
    assert.ok(rules.length && props.length, id);
    assert.equal(states.length, new Set(states.map(({ id: stateId }) => stateId)).size);
    assert.equal(states[0].id, 'default');
    for (const { node, label, description } of states) {
      assert.match(node, /^\d+:\d+$/);
      assert.ok(label && description);
    }
  }
});

test('inventory totals reconcile and package entry points are included', () => {
  const inventory = json('figma-inventory.json');
  assert.equal(inventory.pages.length, inventory.counts.pages);
  for (const field of ['componentSets', 'standaloneComponents']) {
    assert.equal(inventory.pages.reduce((total, entry) => total + entry[field], 0), inventory.counts[field]);
  }
  assert.equal(inventory.collections.reduce((total, entry) => total + entry.variables, 0), inventory.counts.localVariables);
  for (const name of Object.values(registry.exports).flatMap((entry) => typeof entry === 'string' ? [entry] : Object.values(entry))) {
    assert.ok(registry.files.includes(name.slice(2)), name);
    assert.ok(read(name).length);
  }
});

test('offline review file has a browser script, catalog and tokens, with no external runtime dependencies', () => {
  const artifact = read('HIS-Gallery.html');
  const match = artifact.match(/<script>\n([\s\S]*?)<\/script>/);
  assert.ok(match);
  assert.doesNotThrow(() => new Script(match[1]));
  assert.ok(artifact.includes('--his-brand:' + tokens.brand));
  assert.ok(artifact.includes('HIS_CATALOG = '));
  assert.doesNotMatch(artifact, /<script[^>]+src=|<link[^>]+stylesheet/);
});
