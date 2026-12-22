const { components, figma } = HIS_CATALOG;
const documented = new Map(components.map((component) => [component.directoryName, component]));
const hiddenComponents = new Set(['HysTabsV2', 'HysFileViewV2', 'HysTagV2', 'HysTipsCardV2']);
const directoryGroups = HIS_DIRECTORY.map(({ group, components: names }) => ({
  group,
  entries: names.filter((name) => !hiddenComponents.has(name)).map((name) => ({
    name, group, label: name.replace(/^Hys/, '') + ' ' + HIS_COMPONENT_NAMES[name],
  })),
}));
const directoryEntries = new Map(directoryGroups.flatMap(({ entries }) =>
  entries.map((entry) => [entry.name, entry])));
const $ = (selector, scope = document) => scope.querySelector(selector);
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);
const figmaLink = (node) => figma + '?node-id=' + node.replace(':', '-');
const sections = { states: '状态演示', usage: '使用规范', code: '代码与 API' };
const exampleGroups = { button: buttonExamples, switch: switchExamples, input: inputExamples, link: linkExamples, select: selectExamples, ...galleryComponentExamples };

function componentSections(id) {
  return [
    ...exampleGroups[id].map(({ id: exampleId, title }) => ({
      id: exampleId, title, anchor: id + '-example-' + exampleId,
    })),
    { id: 'usage', title: sections.usage, anchor: id + '-usage' },
    { id: 'code', title: sections.code, anchor: id + '-code' },
  ];
}
const mount = (container, html) => { container.innerHTML = html; };
const componentLink = (name) => '#' + name + (documented.has(name) ? '/states' : '');
const table = (columns, rows) => '<div class="table-wrap"><table><thead><tr>' +
  columns.map((column) => '<th scope="col">' + escapeHtml(column) + '</th>').join('') +
  '</tr></thead><tbody>' + rows.map((row) => '<tr>' + row.map((cell) =>
    '<td>' + escapeHtml(cell) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
const jsxSyntax = new RegExp([
  /(?<comment>\/\/[^\n]*|\/\*[\s\S]*?\*\/)/,
  /(?<string>"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')/,
  /(?<tag><\/?[A-Za-z][\w.:-]*)/,
  /(?<keyword>\b(?:import|from|export|function|return|const|if|false|true|undefined)\b)/,
  /(?<number>\b\d+(?:\.\d+)?\b)/,
].map((pattern) => pattern.source).join('|'), 'g');
let page = '';
let unmountLive;
let componentOutline;

function highlightJSX(source) {
  let end = 0;
  let html = '';
  for (const match of source.matchAll(jsxSyntax)) {
    const kind = Object.keys(match.groups).find((key) => match.groups[key] !== undefined);
    html += escapeHtml(source.slice(end, match.index)) +
      '<span class="syntax-' + kind + '">' + escapeHtml(match[0]) + '</span>';
    end = match.index + match[0].length;
  }
  return html + escapeHtml(source.slice(end));
}

function codeBlock(value, language = 'JSX') {
  const code = language === 'JSX' ? highlightJSX(value) : escapeHtml(value);
  return '<div class="code-block"><pre tabindex="0"><code>' + code + '</code></pre>' +
    '<div class="code-footer"><span class="code-language">' + escapeHtml(language) + '</span>' +
    '<button type="button" class="copy"><span class="copy-icon" aria-hidden="true"></span>' +
    '<span class="copy-label">复制代码</span></button></div></div>';
}

function announce(message) { $('#announcement').textContent = message; }

function renderNavigation() {
  const query = $('#search').value.trim().toLowerCase();
  const entry = (label, id, href) => '<a class="nav-link" href="' + href + '"' +
    (page === id ? ' aria-current="page"' : '') + '>' + escapeHtml(label) + '</a>';
  const links = [];
  if (!query) {
    links.push('<p class="nav-group">开始使用</p>', entry('快速开始', 'start', '#start'), entry('设计变量', 'tokens', '#tokens'));
  }
  const groups = directoryGroups.map(({ group, entries }) => {
    const visible = entries.filter(({ name, label }) =>
      [label, name, group].join(' ').toLowerCase().includes(query));
    if (!visible.length) return '';
    const children = visible.map(({ name, label }) => entry(label, name, componentLink(name))).join('');
    return '<div class="nav-category" role="group" aria-label="' + escapeHtml(group) + '">' +
      '<p class="nav-category-title">' + escapeHtml(group) + ' <span>(' + entries.length + ')</span></p>' +
      children + '</div>';
  }).join('');
  if (groups) {
    links.push('<div class="nav-directory"><p class="nav-platform">UI-PC</p><div class="nav-components">' +
      '<p>Components</p>' + groups + '</div></div>');
  } else {
    links.push('<p class="intro">没有匹配的组件</p>');
  }
  mount($('#navigation'), links.join(''));
}

function renderStart() {
  const entries = components.map((item) => '<a class="tile" href="' + componentLink(item.directoryName) +
    '"><strong>' + escapeHtml(directoryEntries.get(item.directoryName).label) +
    '</strong><p>' + item.summary + '</p></a>').join('');
  return '<p class="breadcrumb">文档 / 开始使用</p><h1>HIS 组件展厅</h1>' +
    '<p class="intro">查看组件状态、业务使用条件与 React 接入代码。</p>' +
    '<section class="section"><h2>试点组件</h2><div class="tile-list">' + entries + '</div></section>' +
    '<section class="section"><h2>安装组件包</h2>' +
    codeBlock('npm install ./aihys-his-ui-' + HIS_PACKAGE_VERSION + '.tgz', 'Shell') +
    '<p class="scope">组件实现基于 TDesign React。安装包与开发命令见仓库说明。</p></section>';
}

function colorFeature({ label, value, usage }, modifier = '') {
  return '<div class="color-feature' + (modifier ? ' color-feature--' + modifier : '') +
    '" style="--swatch:' + escapeHtml(value) + '">' +
    '<div class="color-feature-heading"><strong>' + escapeHtml(label) + '</strong><code>' +
    escapeHtml(value) + '</code></div>' + (usage ? '<p>' + escapeHtml(usage) + '</p>' : '') + '</div>';
}

function colorRamp(steps, defaultStep) {
  return '<ol class="color-ramp" aria-label="主题色阶">' +
    steps.map((step) => {
      const isDefault = step === defaultStep;
      return '<li' + (isDefault ? ' class="color-ramp-default"' : '') +
        '><span class="color-ramp-paint" style="--swatch:' + step.value + '"></span>' +
        '<div class="color-ramp-caption"><span>' + step.level + (isDefault ? ' · 默认' : '') +
        '</span><code>' + step.value + '</code></div></li>';
    }).join('') + '</ol>';
}

function colorTextCards(items, dark = false) {
  return '<div class="text-color-grid' + (dark ? ' text-color-grid--inverse' : '') + '">' +
    items.map((item) => '<article class="text-color-card"><div class="text-color-sample" aria-hidden="true" style="--swatch:' +
      escapeHtml(item.value) + '">Aa</div><div class="text-color-meta"><h4>' + escapeHtml(item.label) +
      '</h4><code class="text-color-value">' + escapeHtml(item.value) + '</code></div></article>').join('') + '</div>';
}

function renderTokens() {
  const { source, families, text, inverse, neutral } = HIS_COLOR_DESIGN;
  const defaultStep = (family) => family.steps.find(({ name }) => name === family.roles[0].alias);
  const [brand, success, warning, danger, info] = families;
  const brandStep = defaultStep(brand);
  const functionalColors = [
    { label: 'Success', value: defaultStep(success).value, usage: success.usage },
    { label: 'Warning', value: defaultStep(warning).value, usage: warning.usage },
    { label: 'Danger', value: defaultStep(danger).value, usage: danger.usage },
    { label: 'Info', value: defaultStep(info).value, usage: info.usage },
    { label: 'Gray', value: neutral.find(({ name }) => name === 'Gray6').value, usage: '用于中性状态与弱强调。' },
  ];
  const neutralSurfaces = ['White', 'Gray1', 'Gray2', 'Gray3-分割线', 'Gray4-边框'];
  const neutralCards = neutral.filter(({ name }) => neutralSurfaces.includes(name))
    .map((color) => colorFeature(color, 'neutral')).join('');
  return '<p class="breadcrumb">文档 / 设计变量</p><h1>设计变量 <span>Tokens</span></h1>' +
    '<p class="intro">HIS 浅色主题的色彩、尺寸与排版变量。</p>' +
    '<div class="color-sources"><a href="' + figmaLink(source.palette) + '" target="_blank" rel="noreferrer">Figma 浅色色板 ↗</a></div>' +
    '<div class="color-reference"><section class="color-section" aria-labelledby="brand-colors"><h2 id="brand-colors">主色</h2>' +
    colorFeature({ label: brand.label, value: brandStep.value, usage: brand.usage }, 'primary') + colorRamp(brand.steps, brandStep) + '</section>' +
    '<section class="color-section" aria-labelledby="functional-colors"><h2 id="functional-colors">辅助色</h2>' +
    '<div class="color-functional-grid">' + functionalColors.map((color) => colorFeature(color)).join('') + '</div></section>' +
    '<section class="color-section" aria-labelledby="neutral-colors"><h2 id="neutral-colors">中性底色与边框</h2>' +
    '<div class="neutral-color-grid">' + neutralCards + '</div></section>' +
    '<section class="color-section" aria-labelledby="text-colors"><h2 id="text-colors">文本色</h2>' +
    '<h3>常用文字与图标</h3>' + colorTextCards(text.slice(0, 4)) +
    '<h3>反色文字与反白样式</h3>' + colorTextCards([text[4], ...inverse], true) +
    '<h3>品牌、链接与水印</h3>' + colorTextCards(text.slice(5)) + '</section></div>' +
    '<section class="section"><h2>按钮尺寸</h2>' +
    table(['尺寸','高度','字号 / 行高','图标尺寸','图标间距','横向内距'],
      Object.entries(buttonDesign.geometry).map(([key, value]) => [buttonDesign.options.size[key], value.height + ' px',
        value.fontSize + ' / ' + value.lineHeight + ' px', value.iconSize + ' px', value.iconGap + ' px', value.padding + ' px'])) + '</section>' +
    '<section class="section"><h2>尺寸与排版</h2>' +
    table(['用途','变量值'], [['空间圆角', tokens.radius + ' px / ' + tokens.radiusLarge + ' px'],
      ['面板圆角', tokens.panelRadius + ' px'], ['中尺寸控件高度','32 px'],
      ['正文字号 / 行高','14 / 22 px'],['日期输入框 / 面板宽度','240 / 280 px'],['日历单元交互区域','24 × 24 px']]) + '</section>';
}

function demoGlyph({ size, iconPosition }) {
  return HIS_BUTTON_ICONS[size + '/' + iconPosition]?.svg;
}

const buttonImports = "import { Button } from '@aihys/his-ui';\nimport '@aihys/his-ui/styles.css';\n\n";
const basicButtonCode = buttonImports + 'export function Example() {\n  return <Button>保存</Button>;\n}';

function buttonExampleJSX({ button, label, disabled, loading, demoLoad }) {
  const { variant, theme, size, shape, iconPosition } = button;
  const attributes = [];
  for (const [name, value, initial] of [
    ['variant', variant, 'base'], ['theme', theme, 'primary'], ['size', size, 'medium'],
    ['shape', shape, 'rectangle'], ['iconPosition', iconPosition, 'none'],
  ]) {
    if (value !== initial) attributes.push(name + '=' + JSON.stringify(value));
  }
  if (disabled) attributes.push('disabled');
  if (loading) attributes.push('loading');
  if (demoLoad) attributes.push('loading={loading}', 'onClick={() => setLoading(true)}');
  if (iconPosition === 'only') attributes.push('aria-label=' + JSON.stringify(label));
  const svg = demoGlyph(button);
  if (svg) attributes.push('icon={' + svg.trim().replace(/>\s+</g, '><')
    .replace('xmlns="http://www.w3.org/2000/svg"', 'aria-hidden="true"')
    .replace('fill="white"', 'fill="currentColor"').replace(/ fill-opacity="[^"]+"/g, '') + '}');
  const tag = attributes.length ? '<Button ' + attributes.join(' ') : '<Button';
  const children = demoLoad ? '{loading ? "加载中" : ' + JSON.stringify(label) + '}' : label;
  return iconPosition === 'only' ? tag + ' />' : tag + '>' + children + '</Button>';
}

function buttonExampleCode({ examples }) {
  const demo = examples.some(({ demoLoad }) => demoLoad);
  const loadingCode = '  const [loading, setLoading] = useState(false);\n' +
    '  useEffect(() => {\n    if (!loading) return;\n' +
    '    const timer = setTimeout(() => setLoading(false), ' + buttonLoadingDemoDuration + ');\n' +
    '    return () => clearTimeout(timer);\n  }, [loading]);\n\n';
  return (demo ? "import { useEffect, useState } from 'react';\n" : '') + buttonImports +
    'export function Example() {\n' + (demo ? loadingCode : '') +
    '  return (\n    <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>\n' +
    examples.map((example) => '      ' + buttonExampleJSX(example)).join('\n') +
    '\n    </div>\n  );\n}';
}

function componentBreadcrumb(entry) {
  return '<p class="breadcrumb">UI-PC / Components / ' + escapeHtml(entry.group) + '</p>';
}

function renderRules(component) {
  return '<div class="rules">' + component.rules.map(([title, body]) =>
    '<article class="rule"><h3>' + title + '</h3><p>' + escapeHtml(body) + '</p></article>').join('') + '</div>';
}

function renderComponentApi(component) {
  return table(['属性','类型','默认值','说明'], component.props);
}

function renderComponent(component, entry) {
  const heading = componentBreadcrumb(entry) + '<h1>' + escapeHtml(entry.label) + '</h1>';
  const source = '<a class="source" href="' + figmaLink(component.figmaNode) +
    '" target="_blank" rel="noreferrer">打开 Figma 组件 ↗</a>';
  const id = component.id;
  if (id === 'input') return renderInputPage(component, heading, source);
  if (id === 'link') return renderLinkPage(component, heading, source);
  if (id === 'select') return renderSelectPage(component, heading, source);
  if (Object.hasOwn(exampleGroups, id)) {
    const [examples, exampleCode] = id === 'button' ? [renderButtonExamples(), basicButtonCode]
      : id === 'switch' ? [renderSwitchExamples(), basicSwitchCode]
      : [renderGalleryComponentExamples(component), galleryComponentCode(component, exampleGroups[id][0])];
    return '<div class="button-page"><div class="button-page-intro">' + heading +
      '<p class="intro button-intro">' + component.summary + source + '</p></div>' + renderComponentOutline(component) +
      '<div class="button-page-content">' + examples +
      '<section class="section button-doc-section" aria-labelledby="' + id + '-usage"><h2 id="' + id +
      '-usage" tabindex="-1">' + sections.usage + '</h2>' + renderRules(component) + '</section>' +
      '<section class="section button-doc-section" aria-labelledby="' + id + '-code"><h2 id="' + id +
      '-code" tabindex="-1">' + sections.code + '</h2>' +
      '<h3>React 示例</h3>' + codeBlock(exampleCode) +
      '<h3 class="button-api-title">组件 API</h3>' + renderComponentApi(component) +
      (id === 'date-picker' ? '<h3 class="button-api-title">扩展示例参数</h3>' +
        table(['参数 / 组件', '用法'], [
          ['mode', 'TDesign DatePicker 可设置 year、month 或 week。'],
          ['enableTimePicker', '在日期选择中增加时分秒，确认后提交。'],
          ['multiple', '选择多个日期，结果为日期数组。'],
          ['DateRangePicker', '选择起止值。加 enableTimePicker 可选择日期时间区间。'],
        ]) : '') + '</section></div></div>';
  }
  return heading + renderRules(component);
}

function renderPlaceholder(entry) {
  return componentBreadcrumb(entry) + '<h1>' + escapeHtml(entry.label) +
    '</h1><p class="intro">组件内容待补充。</p>';
}

function buttonDemoSettings(example) {
  const svg = demoGlyph(example.button);
  const glyphUrl = svg && 'data:image/svg+xml,' + encodeURIComponent(svg.replace(/ fill-opacity="[^"]+"/g, ''));
  return { ...example, glyphUrl, iconOnly: example.button.iconPosition === 'only' };
}

function buttonContent({ button, label, glyphUrl, iconOnly, loading }) {
  const spinner = '<span class="his-button-icon his-button-spinner" aria-hidden="true"></span>';
  const glyph = glyphUrl ? '<span class="his-button-icon" aria-hidden="true"><span class="demo-glyph" style="mask-image:url(&quot;' +
    escapeHtml(glyphUrl) + '&quot;)"></span></span>' : '';
  const content = iconOnly ? '' : '<span class="his-button-label">' + escapeHtml(label) + '</span>';
  if (loading) return spinner + content;
  return button.iconPosition === 'suffix' ? content + glyph : glyph + content;
}

function buttonSpecimen(sample) {
  const { button, label, loading, disabled, demoLoad, iconOnly } = sample;
  const { variant, theme, shape, size } = button;
  const style = Object.entries(getButtonStyle(button)).map(([name, value]) => name + ':' + value).join(';');
  return '<div class="button-specimen" data-button-sample><button type="button" class="his-button"' +
    ' data-his-variant="' + variant + '" data-his-theme="' + theme + '" data-his-shape="' + shape + '" data-his-size="' + size +
    '" style="' + escapeHtml(style) + '"' + (iconOnly ? ' aria-label="' + escapeHtml(label) + '"' : '') +
    (disabled ? ' disabled' : '') + (loading ? ' aria-busy="true" aria-disabled="true"' : '') +
    (demoLoad ? ' data-button-demo-load' : '') + '>' + buttonContent(sample) + '</button></div>';
}

function renderButtonExamples() {
  return buttonExamples.map((group) =>
    '<section class="section button-example" aria-labelledby="button-example-' + group.id + '">' +
    '<h2 id="button-example-' + group.id + '" tabindex="-1">' + escapeHtml(group.title) + '</h2>' +
    '<div class="button-example-panel"><div class="button-example-preview">' +
    group.examples.map((example) => buttonSpecimen(buttonDemoSettings(example))).join('') + '</div>' +
    '<details class="button-example-code"><summary>代码<span class="code-chevron" aria-hidden="true"></span></summary>' +
    codeBlock(buttonExampleCode(group)) + '</details></div></section>').join('');
}

const switchImports = "import { Switch } from '@aihys/his-ui';\nimport '@aihys/his-ui/styles.css';\n\n";
const basicSwitchCode = "import { useState } from 'react';\n" + switchImports +
  'export function Example() {\n  const [checked, setChecked] = useState(false);\n' +
  '  return <Switch aria-label="消息提醒" checked={checked} onChange={setChecked} />;\n}';

function switchExampleCode({ examples }) {
  const jsx = examples.map(({ name, defaultChecked, size, label, loading, disabled }) =>
    '      <Switch aria-label=' + JSON.stringify(name) +
    (defaultChecked ? ' defaultChecked' : '') + (size ? ' size="' + size + '"' : '') +
    (label ? ' label="' + label + '"' : '') + (loading ? ' loading' : '') + (disabled ? ' disabled' : '') + ' />',
  );
  return switchImports + 'export function Example() {\n  return (\n    <>\n' +
    jsx.join('\n') + '\n    </>\n  );\n}';
}

function renderSwitchExamples() {
  return switchExamples.map((group) => {
    const anchor = 'switch-example-' + group.id;
    const specimens = group.examples.map(({ name, defaultChecked, size, label, loading, disabled }) =>
      '<div class="switch-specimen" data-switch-sample><button type="button" class="his-switch" role="switch"' +
      ' aria-label="' + escapeHtml(name) + '" aria-checked="' + defaultChecked + '" data-size="' + (size ?? 'medium') +
      '" data-label="' + (label ?? 'none') + '"' + (loading ? ' aria-busy="true"' : '') +
      (disabled || loading ? ' disabled' : '') + '></button></div>',
    ).join('');
    return '<section class="section button-example" aria-labelledby="' + anchor + '">' +
      '<h2 id="' + anchor + '" tabindex="-1">' + escapeHtml(group.title) + '</h2>' +
      '<div class="button-example-panel"><div class="button-example-preview switch-example-preview">' +
      specimens + '</div><details class="button-example-code"><summary>代码<span class="code-chevron" aria-hidden="true"></span></summary>' +
      codeBlock(switchExampleCode(group)) + '</details></div></section>';
  }).join('');
}

function mountOfflineSwitchExamples(container) {
  container.onclick = (event) => {
    const control = event.target.closest('button.his-switch');
    if (!control || control.disabled) return;
    control.setAttribute('aria-checked', String(control.getAttribute('aria-checked') === 'false'));
  };
  return () => { container.onclick = null; };
}

function galleryComponentCode(component, group) {
  if (component.id === 'date-picker') return dateExampleCode(group);
  if (component.id === 'table') return tableExampleCode(group);
  if (component.id === 'collapse') {
    const sample = group.examples[0];
    const items = sample.selector === 'count' ? sample.items.slice(0, 2) : sample.items;
    const lines = ['<Collapse', '  items={' + JSON.stringify(items, null, 2).replace(/\n/g, '\n  ') + '}'];
    for (const key of ['placement', 'borderless', 'accordion', 'disabled']) {
      if (sample[key] !== undefined) lines.push('  ' + key + (typeof sample[key] === 'boolean' ? (sample[key] ? '' : '={false}') : '=' + JSON.stringify(sample[key])));
    }
    lines.push('/>');
    return "import { Collapse } from '@aihys/his-ui';\nimport '@aihys/his-ui/styles.css';\n\n" +
      'export function Example() {\n  return (\n    ' + lines.join('\n    ') + '\n  );\n}';
  }
  const { examples } = group;
  const name = component.export;
  if (name === 'Tabs' && examples.some(({ addable }) => addable)) return tabsEditableCode;
  const lines = examples.map(({ sampleLabel, withIcon, withPrefix, ...props }) => {
    if (withIcon) props.items = props.items.map((item) => ({ ...item, icon: null }));
    const pairs = Object.entries(props).filter(([key]) => key !== 'label' || name !== 'Dropdown');
    const attributes = pairs.map(([key, value]) => {
      if (typeof value === 'string') return key + '=' + JSON.stringify(value);
      if (value === true) return key;
      let expression = JSON.stringify(value, null, 2);
      if (key === 'items' && withIcon) {
        expression = expression.replaceAll('"icon": null', 'icon: <span className="his-dropdown-home" />');
      }
      return key + '={' + expression + '}';
    });
    if (withPrefix) attributes.push('prefixIcon={<span className="his-cascader-user" />}');
    const start = '      <' + name + ' ' + attributes.join(' ');
    return name === 'Dropdown' ? start + '>' + props.label + '</Dropdown>' : start + ' />';
  });
  return "import { " + name + " } from '@aihys/his-ui';\nimport '@aihys/his-ui/styles.css';\n\n" +
    'export function Example() {\n  return (\n    <>\n' + lines.join('\n') + '\n    </>\n  );\n}';
}

function renderGalleryComponentExamples(component) {
  return exampleGroups[component.id].map((group) => {
    const anchor = component.id + '-example-' + group.id;
    const hosts = group.examples.map(({ sampleLabel, selector }) => '<div class="gallery-component-sample">' +
      (sampleLabel && !selector ? '<span class="gallery-sample-label">' + escapeHtml(sampleLabel) + '</span>' : '') +
      '<div data-gallery-sample></div></div>').join('');
    return '<section class="section button-example" aria-labelledby="' + anchor + '">' +
      '<h2 id="' + anchor + '" tabindex="-1">' + escapeHtml(group.title) + '</h2>' +
      '<div class="button-example-panel"><div class="button-example-preview gallery-component-preview">' + hosts +
      '</div><details class="button-example-code"><summary>代码<span class="code-chevron" aria-hidden="true"></span></summary>' +
      codeBlock(galleryComponentCode(component, group)) + '</details></div></section>';
  }).join('');
}

function renderComponentOutline({ id, directoryName, export: name }) {
  return '<nav class="button-outline" aria-label="' + name + ' 页面目录"><ul>' + componentSections(id).map((section) =>
    '<li><a href="#' + directoryName + '/' + section.id + '" data-' + id + '-section="' + section.id + '">' +
    escapeHtml(section.title) + '</a></li>',
  ).join('') + '</ul></nav>';
}

function mountComponentOutline(content, componentId) {
  const outline = $('.button-outline', content);
  if (!outline) return;
  const topbar = $('.topbar');
  const attribute = 'data-' + componentId + '-section';
  const entries = componentSections(componentId).map(({ id, anchor }) => ({
    id, heading: $('#' + anchor, content), link: $('[' + attribute + '="' + id + '"]', outline),
  }));
  let current;
  let frame;

  function markCurrent(entry) {
    if (entry === current) return;
    current?.link.removeAttribute('aria-current');
    entry.link.setAttribute('aria-current', 'location');
    current = entry;
  }

  function sync() {
    frame = undefined;
    const limit = topbar.getBoundingClientRect().bottom + 36;
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const visible = entries.findLast(({ heading }) => heading.getBoundingClientRect().top <= limit);
    markCurrent(atEnd ? entries.at(-1) : visible ?? entries[0]);
  }

  function scheduleSync() {
    if (frame === undefined) frame = window.requestAnimationFrame(sync);
  }

  function reveal(id) {
    const entry = entries.find((item) => item.id === id);
    if (!entry) return false;
    entry.heading.focus({ preventScroll: true });
    entry.heading.scrollIntoView({ block: 'start' });
    markCurrent(entry);
    return true;
  }

  outline.addEventListener('click', (event) => {
    const link = event.target.closest('[' + attribute + ']');
    if (link && link.getAttribute('href') === location.hash && event.button === 0 &&
        !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      reveal(link.getAttribute(attribute));
    }
  });
  window.addEventListener('scroll', scheduleSync, { passive: true });
  window.addEventListener('resize', scheduleSync);
  const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(scheduleSync) : null;
  observer?.observe($('.button-page', content));
  sync();
  return {
    reveal,
    dispose() {
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
      observer?.disconnect();
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    },
  };
}

function mountOfflineButtonLoading(container) {
  const button = $('[data-button-demo-load]', container);
  if (!button) return;
  const sample = buttonExamples.find(({ id }) => id === 'loading').examples.find(({ demoLoad }) => demoLoad);
  let timer;
  button.onclick = () => {
    if (timer !== undefined) return;
    button.setAttribute('aria-busy', 'true');
    button.setAttribute('aria-disabled', 'true');
    mount(button, buttonContent({ ...sample, label: '加载中', loading: true }));
    timer = setTimeout(() => {
      button.removeAttribute('aria-busy');
      button.removeAttribute('aria-disabled');
      mount(button, buttonContent(sample));
      announce('加载完成');
      timer = undefined;
    }, buttonLoadingDemoDuration);
  };
  return () => clearTimeout(timer);
}

function route(event) {
  const [requested, active] = location.hash.slice(1).split('/');
  const entry = directoryEntries.get(requested) ??
    directoryEntries.get(components.find((item) => item.id === requested)?.directoryName);
  const component = documented.get(entry?.name);
  const next = entry?.name ?? (requested === 'tokens' ? 'tokens' : 'start');
  if (event?.type === 'hashchange' && next === page && componentOutline) {
    if (!componentOutline.reveal(active)) window.scrollTo({ top: 0 });
    return;
  }
  unmountLive?.();
  unmountLive = undefined;
  componentOutline?.dispose();
  componentOutline = undefined;
  page = next;
  renderNavigation();
  const title = entry ? entry.label + ' · HIS 组件展厅' : 'HIS 组件展厅';
  document.title = title;
  const content = $('#content');
  if (entry) {
    mount(content, component ? renderComponent(component, entry) : renderPlaceholder(entry));
  } else {
    mount(content, page === 'tokens' ? renderTokens() : renderStart());
  }
  if (!component) return;
  if (component.id === 'input') {
    const samples = inputExamples.flatMap(({ examples }) => examples);
    unmountLive = typeof window.HISLiveInputExamples === 'function'
      ? window.HISLiveInputExamples(content, samples) : mountOfflineInputs(content);
    componentOutline = mountComponentOutline(content, component.id);
    componentOutline?.reveal(active);
    return;
  }
  if (component.id === 'link') {
    unmountLive = window.HISLiveLinkExamples?.(content, linkExamples.flatMap(({ examples }) => examples));
    componentOutline = mountComponentOutline(content, component.id);
    componentOutline?.reveal(active);
    return;
  }
  if (component.id === 'select') {
    const samples = selectExamples.flatMap(({ examples }) => examples);
    unmountLive = typeof window.HISLiveSelectExamples === 'function'
      ? window.HISLiveSelectExamples(content, samples) : mountOfflineSelects(content, samples);
    componentOutline = mountComponentOutline(content, component.id);
    componentOutline?.reveal(active);
    return;
  }
  if (component.id === 'switch') {
    unmountLive = typeof window.HISLiveSwitchExamples === 'function'
      ? window.HISLiveSwitchExamples(content, switchExamples.flatMap(({ examples }) => examples))
      : mountOfflineSwitchExamples(content);
    componentOutline = mountComponentOutline(content, component.id);
    componentOutline?.reveal(active);
    return;
  }
  if (component.id === 'button') {
    if (typeof window.HISLiveButtonExamples === 'function') {
      const samples = buttonExamples.flatMap(({ examples }) => examples.map(buttonDemoSettings));
      unmountLive = window.HISLiveButtonExamples(content, samples);
    } else {
      unmountLive = mountOfflineButtonLoading(content);
    }
    componentOutline = mountComponentOutline(content, component.id);
    componentOutline?.reveal(active);
    return;
  }
  if (Object.hasOwn(galleryComponentExamples, component.id)) {
    unmountLive = window.HISLiveGalleryExamples?.(content, component.id, exampleGroups[component.id].flatMap(({ examples }) => examples));
    componentOutline = mountComponentOutline(content, component.id);
    componentOutline?.reveal(active);
    return;
  }
}

const sidebar = $('#gallery-sidebar');
const sidebarToggle = $('#sidebar-toggle');
const search = $('#search');
const searchClear = $('#search-clear');
const searchShortcut = $('#search-shortcut');

function updateSearch() {
  const hasValue = search.value.length > 0;
  searchClear.hidden = !hasValue;
  searchShortcut.hidden = hasValue;
  renderNavigation();
}

function setSidebarExpanded(expanded) {
  const label = expanded ? '隐藏左侧导航' : '显示左侧导航';
  sidebar.hidden = !expanded;
  $('.layout').dataset.sidebarCollapsed = String(!expanded);
  sidebarToggle.setAttribute('aria-expanded', String(expanded));
  sidebarToggle.setAttribute('aria-label', label);
  sidebarToggle.title = label;
}

sidebarToggle.addEventListener('click', () => setSidebarExpanded(sidebar.hidden));
search.addEventListener('input', updateSearch);
searchClear.addEventListener('click', () => {
  search.value = '';
  updateSearch();
  search.focus();
});
document.addEventListener('keydown', (event) => {
  if (event.key === '/' && !event.metaKey && !event.ctrlKey && !/^(INPUT|SELECT|TEXTAREA)$/.test(event.target.tagName)) {
    event.preventDefault();
    if (sidebar.hidden) setSidebarExpanded(true);
    search.focus();
  }
});
document.addEventListener('click', async (event) => {
  const button = event.target.closest('button.copy');
  if (!button) return;
  const code = $('code', button.closest('.code-block'));
  const label = $('.copy-label', button);
  try {
    await navigator.clipboard.writeText(code.textContent);
    label.textContent = '已复制';
    announce('代码已复制');
  } catch {
    const range = document.createRange();
    range.selectNodeContents(code);
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    label.textContent = '已选中';
    announce('代码已选中，可按系统复制快捷键');
  }
});
window.addEventListener('hashchange', route);
window.addEventListener('his-live-ready', route);
window.addEventListener('his-gallery-components-ready', () => {
  if (Object.hasOwn(galleryComponentExamples, documented.get(page)?.id)) route();
});
route();
