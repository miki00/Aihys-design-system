import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { Script } from 'node:vm';
import { tokens } from './tokens.js';
import { buttonDesign, getButtonConfig, getButtonNode, getButtonStyle } from './button-design.js';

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
    for (const { node, label, description, source } of states) {
      if (source === 'browser') assert.equal(node, undefined);
      else assert.match(node, /^\d+:\d+$/);
      assert.ok(label && description);
    }
  }
});

test('Button covers each sourced variant with tokens and a unique Figma node', () => {
  const { appearances, layouts, nodes, states, fillOverrides } = buttonDesign;
  const seen = new Set();
  for (const [key, palette] of Object.entries(appearances)) {
    const [variant, theme] = key.split('/');
    assert.equal(nodes[key].length, layouts.length * states.length);
    assert.equal(palette.length, states.length);
    for (const color of palette.flat()) assert.ok(color === 'transparent' || Object.hasOwn(tokens, color), color);
    for (const layout of layouts) {
      const [size, shape, iconPosition] = layout.split('/');
      const config = getButtonConfig({ variant, theme, size, shape, iconPosition });
      assert.deepEqual(config, { variant, theme, size, shape, iconPosition });
      for (const state of states) {
        const node = getButtonNode(config, state);
        assert.match(node, /^\d+:\d+$/);
        assert.ok(!seen.has(node), node);
        seen.add(node);
      }
      assert.ok(getButtonStyle(config)['--his-btn-text-disabled']);
    }
  }
  assert.equal(seen.size, 1920);
  for (const node of Object.keys(fillOverrides)) assert.ok(seen.has(node), node);
  assert.equal(getButtonNode(getButtonConfig(), 'default'), '22709:33461');
  assert.equal(getButtonNode(getButtonConfig(), 'focus'), null);
  assert.equal(getButtonStyle(getButtonConfig())['--his-btn-bg-default'], tokens.brand);
  assert.equal(getButtonStyle(getButtonConfig({ shape: 'circle', size: 'small', iconPosition: 'only' }))['--his-btn-radius'], '12px');
  assert.ok(registry.files.includes('button-design.js'));
});

test('all three Button glyphs have a Figma source and the expected native size', () => {
  const icons = json('button-icons.json');
  assert.equal(Object.keys(icons).length, 9);
  for (const [size, geometry] of Object.entries(buttonDesign.geometry)) {
    for (const placement of ['prefix', 'suffix', 'only']) {
      const { source, svg } = icons[size + '/' + placement];
      assert.match(source, /^\d+:\d+$/);
      assert.ok(svg.startsWith('<svg width="' + geometry.iconSize + '" height="' + geometry.iconSize + '"'));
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
  assert.ok(artifact.includes('HIS_COLOR_DESIGN = '));
  assert.doesNotMatch(artifact, /<script[^>]+src=|<link[^>]+stylesheet/);
});

test('the color reference keeps Figma aliases and runtime color tokens consistent', () => {
  const { source, families, text, inverse } = json('color-design.json');
  assert.equal(source.mode, 'light');
  assert.deepEqual(families.map(({ id }) => id), ['brand', 'success', 'warning', 'error']);
  for (const { steps, roles } of families) {
    assert.deepEqual(steps.map(({ level }) => level), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    for (const role of roles) {
      const step = steps.find(({ name }) => name === role.alias);
      assert.equal(role.value, step?.value, role.name);
    }
  }
  assert.equal(families[0].roles[0].value, tokens.brand);
  assert.deepEqual(text.slice(0, 4).map(({ value }) => value), [tokens.ink, tokens.secondary, tokens.placeholder, tokens.inkDisabled]);
  assert.equal(text.find(({ name }) => name === '--td-text-color-anti').value, tokens.surface);
  assert.equal(inverse[0].value, tokens.inkInverse);
});

test('the design variables page shows the theme ramp, concise color cards and radius values', () => {
  const [, code] = read('HIS-Gallery.html').match(/<script>\n([\s\S]*?)<\/script>/);
  const nodes = new Map();
  const document = {
    querySelector(selector) {
      if (!nodes.has(selector)) nodes.set(selector, { value: '', addEventListener() {} });
      return nodes.get(selector);
    },
    addEventListener() {},
  };
  new Script(code).runInNewContext({ document, window: { addEventListener() {} }, location: { hash: '#tokens' } });
  const html = nodes.get('#content').innerHTML;
  assert.equal([...html.matchAll(/<ol class="color-ramp"/g)].length, 1);
  assert.equal([...html.matchAll(/class="color-ramp-paint"/g)].length, 10);
  const [, cards] = html.match(/<div class="color-functional-grid">(.*?)<\/section>/);
  assert.deepEqual([...cards.matchAll(/<strong>([^<]+)<\/strong><code>(#[\dA-F]{6})<\/code><\/div><p>([^<]+)<\/p>/g)]
    .map(([, label, value]) => [label, value]), [
    ['Success', '#00C800'], ['Warning', '#F3661F'], ['Danger', '#F5222D'], ['Info', '#9CA8AA'],
  ]);
  const [, neutralCards] = html.match(/<section class="color-section" aria-labelledby="neutral-colors">(.*?)<\/section>/);
  assert.deepEqual([...neutralCards.matchAll(/color-feature--neutral" style="--swatch:(#[\dA-F]{6})"><div class="color-feature-heading"><strong>([^<]+)<\/strong><code>(#[\dA-F]{6})<\/code>/g)]
    .map(([, background, label, value]) => {
      assert.equal(background, value);
      return [label, value];
    }), [
    ['容器底色', '#FFFFFF'], ['浅灰底色', '#F0F4F4'], ['禁用底色', '#EAEFF0'],
    ['中性填充', '#E7EBF2'], ['边框', '#DFE2E8'],
  ]);
  assert.match(html, /<td>空间圆角<\/td><td>6 px \/ 8 px<\/td>/);
  assert.match(html, /<td>面板圆角<\/td><td>12 px<\/td>/);
  assert.doesNotMatch(html, /中性按下|反白按下背景|反白悬停背景|深色样例背景/);
  assert.doesNotMatch(html, /--td-|引用色阶|语义变量/);
});
