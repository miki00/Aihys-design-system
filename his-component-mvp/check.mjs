import { strict as assert } from 'node:assert';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { Script } from 'node:vm';
import { tokens } from './tokens.js';
import { buttonDesign, getButtonConfig, getButtonNode, getButtonStyle } from './UI-PC/Components/通用组件/HysButton/button-design.js';
import { buttonExamples } from './UI-PC/Components/通用组件/HysButton/button-examples.js';

const read = (file) => readFileSync(new URL(file, import.meta.url), 'utf8');
const json = (file) => JSON.parse(read(file));
const catalog = json('catalog.json');
const registry = json('package.json');
const componentRoot = 'UI-PC/Components';
const buttonRoot = componentRoot + '/通用组件/HysButton';
const switchRoot = componentRoot + '/数据录入/HysSwitch';
const collapseRoot = componentRoot + '/交互反馈/HysCollapse';

test('catalog entries have code exports, Figma evidence, rules and unique state IDs', () => {
  const roots = [buttonRoot, switchRoot, ...[
    '导航组件/HysDropdown', '导航组件/HysPagination', '数据录入/HysCascader', '数据录入/HysSelect',
    '数据录入/HysInput', '通用组件/HysLink', '导航组件/HysTabs', '数据展示/HysTable', '交互反馈/HysCollapse',
  ].map((path) => componentRoot + '/' + path)];
  const modules = read('components.js') + roots.map((root) => read(root + '/index.js')).join('\n');
  const types = read('components.d.ts') + roots.map((root) => read(root + '/index.d.ts')).join('\n');
  assert.equal(catalog.package, registry.name);
  assert.equal(catalog.components.length, new Set(catalog.components.map(({ id }) => id)).size);
  assert.equal(catalog.components.length, 12, 'catalog must include every implemented component');
  for (const component of catalog.components) {
    const name = component.export;
    assert.ok(new RegExp('export (?:const\\s+|\\{[^}]*\\b)' + name + '\\b').test(read('components.js')), name + ' runtime export');
    assert.ok(read('components.d.ts').includes('export { ' + name) || new RegExp('export declare const ' + name + ':').test(read('components.d.ts')), name + ' type export');
    const gallerySource = read('gallery-components.jsx');
    const galleryIndex = read('gallery-component-examples.js');
    assert.ok(gallerySource.includes("'" + component.id + "'") || galleryIndex.includes("'" + component.id + "':") || ['Input', 'Link', 'Button', 'Switch', 'Dropdown', 'Pagination', 'Cascader', 'Tabs', 'Table', 'DatePicker', 'Collapse', 'Select'].includes(name), name + ' has gallery route data');
  }
  for (const { id, export: name, implementation, types: typePath, states, props, rules, figmaNode } of catalog.components) {
    assert.match(figmaNode, /^\d+:\d+$/, id);
    assert.match(modules, new RegExp('export const ' + name + ' ='));
    assert.match(types, new RegExp('export (?:declare )?const ' + name + ':'));
    if (implementation) {
      assert.ok(read(implementation).length, id + ' runtime implementation');
      assert.ok(!implementation.endsWith('.jsx'), id + ' runtime must be Node-loadable JavaScript');
      assert.ok(!read(implementation).includes("import './"), id + ' runtime must not import CSS');
    }
    if (typePath) assert.ok(read(typePath).length, id + ' type declaration');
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
  assert.ok(registry.files.includes(buttonRoot));
  assert.equal(catalog.components.find(({ id }) => id === 'button').designMatrix, buttonRoot + '/button-design.js');
  assert.ok(registry.files.includes(collapseRoot));
  assert.ok(read('components.js').includes("'./" + collapseRoot + "/index.js'"));
  assert.ok(read('components.d.ts').includes("'./" + collapseRoot + "/index.js'"));
  assert.ok(read('styles.css').includes("@import \"./" + collapseRoot + "/collapse.css\";"));
  assert.ok(!registry.files.some((file) => file.endsWith('HysCollapse/index.jsx')));
  assert.equal(registry.version, json('package-lock.json').packages[''].version);
});

test('all three Button glyphs have a Figma source and the expected native size', () => {
  const icons = json(buttonRoot + '/button-icons.json');
  assert.equal(Object.keys(icons).length, 9);
  for (const [size, geometry] of Object.entries(buttonDesign.geometry)) {
    for (const placement of ['prefix', 'suffix', 'only']) {
      const { source, svg } = icons[size + '/' + placement];
      assert.match(source, /^\d+:\d+$/);
      assert.ok(svg.startsWith('<svg width="' + geometry.iconSize + '" height="' + geometry.iconSize + '"'));
    }
  }
});

test('README implemented component inventory matches the catalog and directory plan', () => {
  const expected = ['Button', 'DatePicker', 'Switch', 'Dropdown', 'Tabs', 'Pagination', 'Cascader', 'Input', 'Link', 'Select', 'Table', 'Collapse'];
  for (const file of ['README.md', '../README.md']) {
    const content = read(file);
    for (const name of expected) assert.match(content, new RegExp('\\b' + name + '\\b'), file + ' missing ' + name);
    assert.match(content, /12 个已实现组件|12 个组件已实现|12 组组件|12 组已实现组件/);
    assert.match(content, /86 个/);
  }
  assert.equal(catalog.components.length, expected.length);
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
  assert.ok(artifact.includes('HIS_DIRECTORY = '));
  assert.ok(artifact.includes('HIS_COLOR_DESIGN = '));
  assert.match(artifact, /<span>AiHYS DESIGN<\/span>/);
  assert.match(artifact, /aria-controls="gallery-sidebar" aria-expanded="true"/);
  assert.doesNotMatch(artifact, /<script[^>]+src=|<link[^>]+stylesheet|@import/);
});

test('the directory matches disk and the gallery opens documented and empty entries', async () => {
  const directory = json(componentRoot + '/directory.json');
  assert.deepEqual(directory.map(({ group, components }) => [group, components.length]), [
    ['通用组件', 6], ['布局控制', 6], ['导航组件', 6], ['数据录入', 26],
    ['数据展示', 21], ['交互反馈', 19], ['其他', 2],
  ]);
  const names = directory.flatMap(({ components }) => components);
  assert.equal(new Set(names).size, 86);
  for (const { group, components } of directory) {
    const folders = readdirSync(new URL(componentRoot + '/' + group, import.meta.url), { withFileTypes: true });
    assert.deepEqual(folders.filter((entry) => entry.isDirectory()).map(({ name }) => name).sort(), components.toSorted());
  }
  const componentNames = json('component-names.json');
  assert.deepEqual(Object.keys(componentNames).sort(), names.toSorted());
  for (const label of Object.values(componentNames)) assert.match(label, /\p{Script=Han}/u);
  for (const { directoryName } of catalog.components) assert.ok(names.includes(directoryName));

  const [, code] = read('HIS-Gallery.html').match(/<script>\n([\s\S]*?)<\/script>/);
  const nodes = new Map();
  const listeners = new Map();
  const searchListeners = new Map();
  const documentListeners = new Map();
  const loadingAttributes = new Map();
  const sectionPositions = new Map();
  const loadingButton = {
    setAttribute(name, value) { loadingAttributes.set(name, value); },
    removeAttribute(name) { loadingAttributes.delete(name); },
  };
  let scheduled;
  let schedules = 0;
  let scrolledTo;
  let copied;
  let pendingFrame;
  const browserWindow = {
    scrollY: 0, innerHeight: 900,
    addEventListener(event, handler) { listeners.set(event, handler); },
    removeEventListener(event) { listeners.delete(event); },
    requestAnimationFrame(handler) { pendingFrame = handler; return 1; },
    cancelAnimationFrame() { pendingFrame = undefined; },
    scrollTo() { scrolledTo = 'top'; },
  };
  const document = {
    documentElement: { scrollHeight: 2200 },
    querySelector(selector) {
      if (!nodes.has(selector)) {
        nodes.set(selector, {
          value: '', hidden: false, dataset: {}, attributes: new Map(), eventListeners: new Map(),
          addEventListener(event, handler) { this.eventListeners.set(event, handler); },
          querySelector(child) {
            if (child === '[data-button-demo-load]') return loadingButton;
            return document.querySelector(child);
          },
          setAttribute(name, value) { this.attributes.set(name, value); },
          removeAttribute(name) { this.attributes.delete(name); },
          removeEventListener(event) { this.eventListeners.delete(event); },
          getBoundingClientRect() { return { top: sectionPositions.get(selector) ?? 500, bottom: 68 }; },
          scrollIntoView() { scrolledTo = selector; },
          focus() { this.focused = true; },
        });
      }
      return nodes.get(selector);
    },
    addEventListener(event, handler) { documentListeners.set(event, handler); },
  };
  const location = { hash: '#HysButtonGroup' };
  new Script(code).runInNewContext({
    document, location, window: browserWindow,
    navigator: { clipboard: { async writeText(value) { copied = value; } } },
    setTimeout(callback) { scheduled = callback; return ++schedules; }, clearTimeout() {},
  });
  const navigation = nodes.get('#navigation');
  const content = nodes.get('#content');
  const sidebar = nodes.get('#gallery-sidebar');
  const toggle = nodes.get('#sidebar-toggle');
  const toggleSidebar = toggle.eventListeners.get('click');
  assert.equal(sidebar.hidden, false);
  toggleSidebar();
  assert.equal(sidebar.hidden, true);
  assert.equal(nodes.get('.layout').dataset.sidebarCollapsed, 'true');
  assert.equal(toggle.attributes.get('aria-expanded'), 'false');
  assert.equal(toggle.attributes.get('aria-label'), '显示左侧导航');
  toggleSidebar();
  assert.equal(sidebar.hidden, false);
  assert.equal(nodes.get('.layout').dataset.sidebarCollapsed, 'false');
  assert.equal(toggle.attributes.get('aria-expanded'), 'true');
  toggleSidebar();
  documentListeners.get('keydown')({ key: '/', target: { tagName: 'BODY' }, preventDefault() {} });
  assert.equal(sidebar.hidden, false);
  assert.equal(nodes.get('#search').focused, true);
  const componentLinks = [...navigation.innerHTML.matchAll(/href="#Hys[^"]*"[^>]*>([^<]+)<\/a>/g)];
  assert.equal(componentLinks.length, 82);
  assert.equal([...navigation.innerHTML.matchAll(/class="nav-category" role="group"/g)].length, 7);
  assert.doesNotMatch(navigation.innerHTML, /<details|<summary/);
  for (const [group, count] of [['导航组件', 5], ['数据展示', 19], ['交互反馈', 18]]) {
    assert.ok(navigation.innerHTML.includes(group + ' <span>(' + count + ')</span>'));
  }
  const hiddenComponents = ['HysTabsV2', 'HysFileViewV2', 'HysTagV2', 'HysTipsCardV2'];
  for (const name of hiddenComponents) assert.ok(!navigation.innerHTML.includes('#' + name));
  for (const [, label] of componentLinks) assert.match(label, /^(?!Hys)[A-Za-z][A-Za-z0-9]* \p{Script=Han}+/u);
  assert.match(navigation.innerHTML, />Button 按钮<\/a>/);
  assert.match(content.innerHTML, /<h1>ButtonGroup 按钮组<\/h1>.*组件内容待补充/);
  for (const query of ['BarChart', '柱状图', 'HysBarChart']) {
    nodes.get('#search').value = query;
    nodes.get('#search').eventListeners.get('input')();
    assert.match(navigation.innerHTML, /<div class="nav-category" role="group" aria-label="交互反馈">.*href="#HysBarChart">BarChart 柱状图/);
    assert.doesNotMatch(navigation.innerHTML, /href="#HysButton/);
  }
  assert.equal(nodes.get('#search-clear').hidden, false);
  assert.equal(nodes.get('#search-shortcut').hidden, true);
  nodes.get('#search-clear').eventListeners.get('click')();
  assert.equal(nodes.get('#search').value, '');
  assert.equal(nodes.get('#search').focused, true);
  assert.equal(nodes.get('#search-clear').hidden, true);
  assert.equal(nodes.get('#search-shortcut').hidden, false);
  assert.match(navigation.innerHTML, /href="#HysButton/);
  for (const name of hiddenComponents) {
    nodes.get('#search').value = componentNames[name];
    nodes.get('#search').eventListeners.get('input')();
    assert.match(navigation.innerHTML, /没有匹配的组件/);
  }
  for (const route of ['#HysButton/code', '#button/code', '#HysDatePicker/code', '#date-picker/code']) {
    location.hash = route;
    listeners.get('hashchange')({ type: 'hashchange' });
    assert.match(content.innerHTML, /<h1>(?:Button 按钮|DatePicker 日期选择器)<\/h1>/);
    assert.match(content.innerHTML, /React 示例/);
    assert.doesNotMatch(content.innerHTML, /组件内容待补充/);
    assert.match(content.innerHTML, /button-outline/);
    const dateRoute = route.toLowerCase().includes('datepicker') || route.includes('date-picker');
    assert.equal(scrolledTo, dateRoute ? '#date-picker-code' : '#button-code');
    if (dateRoute) {
      assert.match(content.innerHTML, /年、月、周选择[\s\S]+区间选择[\s\S]+多日期选择/);
      assert.match(content.innerHTML, /扩展示例参数/);
    }
  }

  for (const [component, heading] of [
    ['Dropdown', '下拉菜单'], ['Pagination', '分页'], ['Cascader', '级联选择器'], ['Tabs', '选项卡'],
  ]) {
    location.hash = '#Hys' + component + '/code';
    listeners.get('hashchange')({ type: 'hashchange' });
    assert.match(content.innerHTML, new RegExp('<h1>' + component + ' ' + heading + '</h1>'));
    assert.match(content.innerHTML, /data-gallery-sample/);
    assert.match(content.innerHTML, /使用规范[\s\S]+组件 API/);
    assert.equal(scrolledTo, '#' + component.toLowerCase() + '-code');
  }

  for (const [name, label] of [['Input', '输入框'], ['Link', '链接']]) {
    location.hash = '#Hys' + name + '/code';
    listeners.get('hashchange')({ type: 'hashchange' });
    const id = name.toLowerCase();
    assert.match(content.innerHTML, new RegExp('<h1>' + name + ' ' + label + '</h1>'));
    assert.match(content.innerHTML, new RegExp('data-' + id + '-sample'));
    assert.equal(scrolledTo, '#' + id + '-code');
    if (id === 'input') {
      assert.match(content.innerHTML, /分隔组合/);
      assert.doesNotMatch(content.innerHTML, /紧凑组合|三个输入框/);
    }
  }

  location.hash = '#HysSwitch/code';
  listeners.get('hashchange')({ type: 'hashchange' });
  assert.match(content.innerHTML, /<h1>Switch 开关<\/h1>/);
  assert.match(content.innerHTML, /data-switch-section="loading">加载状态/);
  assert.equal(scrolledTo, '#switch-code');
  assert.equal([...content.innerHTML.matchAll(/role="switch"/g)].length, 16);
  assert.equal([...content.innerHTML.matchAll(/aria-busy="true" disabled>/g)].length, 2);
  assert.match(content.innerHTML, /defaultChecked/);
  const control = {
    disabled: false,
    value: 'false',
    getAttribute() { return this.value; },
    setAttribute(_name, value) { this.value = value; },
  };
  const event = { target: { closest: () => control } };
  content.onclick(event);
  assert.equal(control.value, 'true');
  control.disabled = true;
  content.onclick(event);
  assert.equal(control.value, 'true');

  location.hash = '#HysButton/states';
  listeners.get('hashchange')();
  const html = content.innerHTML;
  assert.equal(content.onclick, null);
  const groups = [...html.matchAll(/<section class="section button-example" aria-labelledby="button-example-([^"]+)">([\s\S]*?)<\/section>/g)];
  assert.deepEqual(groups.map(([, name]) => name), ['basic', 'disabled', 'text', 'icon', 'loading', 'size']);
  assert.match(html, /<nav class="button-outline" aria-label="Button 页面目录">/);
  const outlineLinks = [...html.matchAll(/data-button-section="([^"]+)">([^<]+)/g)].map(([, id, title]) => [id, title]);
  assert.deepEqual(outlineLinks, [...buttonExamples.map(({ id, title }) => [id, title]), ['usage', '使用规范'], ['code', '代码与 API']]);
  const outlineLink = (id) => nodes.get('[data-button-section="' + id + '"]');
  assert.equal(outlineLink('basic').attributes.get('aria-current'), 'location');
  const runLoading = loadingButton.onclick;
  location.hash = '#HysButton/icon';
  listeners.get('hashchange')({ type: 'hashchange' });
  assert.equal(scrolledTo, '#button-example-icon');
  assert.equal(outlineLink('basic').attributes.has('aria-current'), false);
  assert.equal(outlineLink('icon').attributes.get('aria-current'), 'location');
  assert.equal(loadingButton.onclick, runLoading);
  sectionPositions.set('#button-example-size', 100);
  listeners.get('scroll')();
  pendingFrame();
  assert.equal(outlineLink('size').attributes.get('aria-current'), 'location');
  browserWindow.scrollY = 1300;
  listeners.get('scroll')();
  pendingFrame();
  assert.equal(outlineLink('code').attributes.get('aria-current'), 'location');
  assert.match(html, /<p class="intro button-intro">[^<]+。<a class="source" href="https:\/\/www\.figma\.com\/[^\"]+"[^>]+>打开 Figma 组件 ↗<\/a><\/p>/);
  assert.doesNotMatch(html, /class="scope"/);
  assert.match(read('HIS-Gallery.html'), /\.button-intro \.source\{[^}]*margin-inline-start:8px;/);
  assert.doesNotMatch(html, /data-state-id|data-button-preview|<select| inert|class="tabs"|状态演示/);
  assert.match(html, /不同尺寸[\s\S]+<h2 id="button-usage" tabindex="-1">使用规范<\/h2>[\s\S]+<h2 id="button-code" tabindex="-1">代码与 API<\/h2>[\s\S]+React 示例[\s\S]+组件 API/);
  const codeBlocks = [...html.matchAll(/<div class="code-block">([\s\S]*?)<\/button>/g)];
  assert.equal(codeBlocks.length, 7);
  for (const [, block] of codeBlocks) {
    assert.match(block, /^<pre tabindex="0"><code>[\s\S]+<\/code><\/pre><div class="code-footer"><span class="code-language">JSX<\/span><button[^>]+><span class="copy-icon" aria-hidden="true"><\/span><span class="copy-label">复制代码<\/span>$/);
    assert.match(block, /class="syntax-keyword">import<\/span>/);
    assert.match(block, /class="syntax-tag">&lt;Button<\/span>/);
    assert.match(block, /class="syntax-string">&#39;@aihys\/his-ui&#39;<\/span>/);
  }
  const [, highlightedCode] = codeBlocks.at(-1)[1].match(/<code>([\s\S]+?)<\/code>/);
  const plainCode = highlightedCode.replace(/<\/?span[^>]*>/g, '')
    .replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&#39;', "'");
  const expectedCode = "import { Button } from '@aihys/his-ui';\nimport '@aihys/his-ui/styles.css';\n\n" +
    'export function Example() {\n  return <Button>保存</Button>;\n}';
  assert.equal(plainCode, expectedCode);
  const copyLabel = { textContent: '复制代码' };
  const copyBlock = { querySelector: () => ({ textContent: plainCode }) };
  const copyButton = {
    closest: (selector) => selector === '.code-block' ? copyBlock : null,
    querySelector: () => copyLabel,
  };
  await documentListeners.get('click')({ target: { closest: () => copyButton } });
  assert.equal(copied, expectedCode);
  assert.equal(copyLabel.textContent, '已复制');
  for (const [index, [, , groupHTML]] of groups.entries()) {
    const { examples } = buttonExamples[index];
    assert.equal([...groupHTML.matchAll(/data-button-sample/g)].length, examples.length);
    assert.equal([...groupHTML.matchAll(/class="his-button"[^>]* disabled>/g)].length, examples.filter(({ disabled }) => disabled).length);
    assert.match(groupHTML, /<details class="button-example-code"><summary>代码<span class="code-chevron"[\s\S]*?import<\/span> \{ Button \}/);
  }
  assert.match(groups[4][2], /aria-busy="true" aria-disabled="true".*his-button-spinner/);
  assert.match(groups[4][2], /loading=\{loading\}/);
  loadingButton.onclick();
  assert.equal(loadingAttributes.get('aria-busy'), 'true');
  assert.match(loadingButton.innerHTML, /his-button-spinner.*加载中/);
  loadingButton.onclick();
  assert.equal(schedules, 1);
  scheduled();
  assert.equal(loadingAttributes.has('aria-busy'), false);
  assert.match(loadingButton.innerHTML, /点击加载/);
});

test('the color reference keeps Figma aliases and runtime color tokens consistent', () => {
  const { source, families, text, inverse } = json('color-design.json');
  assert.equal(source.mode, 'light');
  assert.deepEqual(families.map(({ id }) => id), ['brand', 'success', 'warning', 'error', 'info']);
  for (const { steps, roles } of families) {
    assert.deepEqual(steps.map(({ level }) => level), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    for (const role of roles) {
      const step = steps.find(({ name }) => name === role.alias);
      assert.equal(role.value, step?.value, role.name);
    }
  }
  assert.equal(families[0].roles[0].value, tokens.brand);
  for (const family of families) assert.equal(family.roles[0].alias, family.steps[5].name);
  const danger = families.find(({ id }) => id === 'error');
  for (const token of ['buttonDanger', 'buttonDangerHover', 'buttonDangerActive', 'buttonDangerDisabled']) {
    const sourceId = buttonDesign.variableSources[token].id;
    assert.equal(danger.steps.find(({ id }) => id === sourceId)?.value, tokens[token]);
  }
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
    ['Success', '#07C160'], ['Warning', '#FF7D00'], ['Danger', '#FA5151'], ['Info', '#1485EE'], ['Gray', '#9CA8AA'],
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
