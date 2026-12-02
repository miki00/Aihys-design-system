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
const settings = { label: '保存', locale: 'zh-CN', state: 'default', button: getButtonConfig() };
const runtime = () => typeof window.HISLiveDemo === 'function';
const mount = (container, html) => { container.innerHTML = html; };
const componentLink = (name) => '#' + name + (documented.has(name) ? '/states' : '');
const table = (columns, rows) => '<div class="table-wrap"><table><thead><tr>' +
  columns.map((column) => '<th scope="col">' + escapeHtml(column) + '</th>').join('') +
  '</tr></thead><tbody>' + rows.map((row) => '<tr>' + row.map((cell) =>
    '<td>' + escapeHtml(cell) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
const codeBlock = (value) => '<div class="code-block"><button type="button" class="secondary-button copy">复制</button><pre><code>' +
  escapeHtml(value) + '</code></pre></div>';
let page = '';
let unmountLive;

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
    codeBlock('npm install ./aihys-his-ui-0.1.0.tgz') +
    '<p class="scope">适配 React 18、Ant Design 5 和 Day.js。安装包与开发命令见仓库说明。</p></section>';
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

function demoGlyph() {
  const { size, iconPosition } = settings.button;
  return HIS_BUTTON_ICONS[size + '/' + iconPosition]?.svg;
}

function buttonCode() {
  const { variant, theme, size, shape, iconPosition } = settings.button;
  const iconOnly = iconPosition === 'only';
  const compact = shape === 'square' || shape === 'circle';
  const label = compact ? '查' : settings.label.trim() || '保存';
  const attributes = [];
  for (const [name, value, initial] of [
    ['variant', variant, 'base'], ['theme', theme, 'primary'], ['size', size, 'medium'],
    ['shape', shape, 'rectangle'], ['iconPosition', iconPosition, 'none'],
  ]) {
    if (value !== initial) attributes.push(name + '=' + JSON.stringify(value));
  }
  if (iconOnly) attributes.push('aria-label="搜索"');
  if (settings.state === 'disabled') attributes.push('disabled');
  const svg = demoGlyph();
  if (svg) attributes.push('icon={' + svg.trim().replace(/>\s+</g, '><')
    .replace('xmlns="http://www.w3.org/2000/svg"', 'aria-hidden="true"')
    .replace('fill="white"', 'fill="currentColor"').replace(/ fill-opacity="[^"]+"/g, '') + '}');
  const tag = '<Button' + (attributes.length ? ' ' + attributes.join(' ') : '');
  return "import { Button } from '@aihys/his-ui';\nimport '@aihys/his-ui/styles.css';\n\n" +
    'export function Example() {\n  return ' + (iconOnly ? tag + ' />' : tag + '>{' + JSON.stringify(label) + '}</Button>') + ';\n}';
}

function getCode(component) {
  if (component.id === 'button') return buttonCode();
  const state = settings.state === 'disabled' ? '\n      disabled' :
    settings.state === 'selected' ? "\n      defaultValue={dayjs('2026-12-15')}" :
    settings.state === 'restricted' ? '\n      disabledDate={(date) => date.day() === 0 || date.day() === 6}' :
    settings.state === 'open' ? '\n      open' : '';
  const needsDayjs = settings.state === 'selected';
  return "import { DatePicker } from '@aihys/his-ui';\nimport '@aihys/his-ui/styles.css';\n" +
    (needsDayjs ? "import dayjs from 'dayjs';\n" : '') +
    '\nexport function Example() {\n  return (\n    <DatePicker\n      aria-label="就诊日期"\n      locale="' +
    settings.locale + '"' + state + '\n      onChange={(_, date) => console.log(date)}\n    />\n  );\n}';
}

function previewPanel(component) {
  const stateButtons = component.states.map((state) => '<button type="button" data-state-id="' + state.id +
    '" aria-pressed="' + (settings.state === state.id) + '">' + state.label + '</button>').join('');
  return '<section class="panel"><div class="panel-toolbar"><h2>交互预览</h2><div class="state-list" aria-label="组件状态">' +
    stateButtons + '</div></div><div id="canvas" class="canvas"><div id="demo" class="demo"></div></div>' +
    '<div class="preview-footer"><span id="state-description"></span><a id="state-source" target="_blank" rel="noreferrer">Figma 状态 ↗</a></div></section>' +
    '<div class="controls">' + (component.id === 'button' ?
      buttonControls() :
      '<label class="control">日历语言<select id="control-locale"><option value="zh-CN">简体中文</option><option value="en-US">English</option></select></label>') +
    '</div>' + (component.id === 'button' ? '<dl id="preview-tokens" class="preview-token-list" aria-label="当前按钮变量"></dl>' : '') +
    '<section class="section"><h2>当前示例代码</h2><div id="state-code">' + codeBlock(getCode(component)) + '</div></section>';
}

function componentBreadcrumb(entry) {
  return '<p class="breadcrumb">UI-PC / Components / ' + escapeHtml(entry.group) + '</p>';
}

function renderComponent(component, entry, tab) {
  const tabs = Object.entries(sections).map(([key, label]) => '<a href="#' + entry.name + '/' + key +
    '"' + (key === tab ? ' aria-current="true"' : '') + '>' + label + '</a>').join('');
  const heading = componentBreadcrumb(entry) + '<h1>' + escapeHtml(entry.label) +
    '</h1><p class="intro">' + component.summary + '</p><p class="scope">' + component.scope +
    '</p><a class="source" href="' + figmaLink(component.figmaNode) + '" target="_blank" rel="noreferrer">打开 Figma 组件 ↗</a>' +
    '<nav class="tabs" aria-label="组件文档">' + tabs + '</nav>';
  if (tab === 'usage') return heading + '<div class="rules">' + component.rules.map(([title, body]) =>
    '<article class="rule"><h3>' + title + '</h3><p>' + escapeHtml(body) + '</p></article>').join('') + '</div>';
  if (tab === 'code') return heading + '<h2>React 示例</h2>' + codeBlock(getCode(component)) +
    '<section class="section"><h2>组件 API</h2>' + table(['属性','类型','默认值','说明'], component.props) + '</section>';
  return heading + previewPanel(component);
}

function renderPlaceholder(entry) {
  return componentBreadcrumb(entry) + '<h1>' + escapeHtml(entry.label) +
    '</h1><p class="intro">组件内容待补充。</p>';
}

function buttonControls() {
  const labels = { variant: '样式', theme: '主题', size: '尺寸', shape: '形状', iconPosition: '图标位置' };
  const selectors = Object.keys(labels).map((key) => '<label class="control">' + labels[key] +
    '<select data-button-option="' + key + '"></select></label>').join('');
  return selectors + '<label class="control">按钮文案<input id="control-label" maxlength="40" value="' +
    escapeHtml(settings.label) + '"></label>';
}

function syncButtonControls() {
  const config = settings.button;
  for (const select of document.querySelectorAll('[data-button-option]')) {
    const key = select.dataset.buttonOption;
    const entries = Object.entries(buttonDesign.options[key]).filter(([value]) => {
      if (key === 'theme') return Object.hasOwn(buttonDesign.appearances, config.variant + '/' + value);
      if (key === 'iconPosition') return buttonDesign.layouts.includes([config.size, config.shape, value].join('/'));
      return true;
    });
    const previous = select.value;
    const options = entries.map(([value, label]) => '<option value="' + value + '">' + label + '</option>').join('');
    if (Array.from(select.options, (option) => option.value).join() !== entries.map(([value]) => value).join()) {
      mount(select, options);
    }
    if (previous !== config[key] || select.value !== config[key]) select.value = config[key];
  }
  $('#control-label').disabled = config.shape === 'square' || config.shape === 'circle';
}

function buttonDemoSettings() {
  const svg = demoGlyph();
  const { shape, iconPosition } = settings.button;
  const glyphUrl = svg && 'data:image/svg+xml,' + encodeURIComponent(svg.replace(/ fill-opacity="[^"]+"/g, ''));
  const label = shape === 'square' || shape === 'circle' ? '查' : settings.label.trim() || '保存';
  return { ...settings, label, glyphUrl, iconOnly: iconPosition === 'only' };
}

function renderButton(container, { state, button, label, glyphUrl, iconOnly }) {
  const { variant, theme, shape, size, iconPosition } = button;
  const glyph = glyphUrl ? '<span class="his-button-icon" aria-hidden="true"><span class="demo-glyph" style="mask-image:url(&quot;' +
    escapeHtml(glyphUrl) + '&quot;)"></span></span>' : '';
  const content = iconOnly ? '' : '<span class="his-button-label">' + escapeHtml(label) + '</span>';
  const style = Object.entries(getButtonStyle(button)).map(([name, value]) => name + ':' + value).join(';');
  mount(container, '<div class="button-demo" data-button-preview="' + state + '"><button type="button" class="his-button"' +
    ' data-his-variant="' + variant + '" data-his-theme="' + theme + '" data-his-shape="' + shape + '" data-his-size="' + size +
    '" style="' + escapeHtml(style) + '"' + (iconOnly ? ' aria-label="搜索"' : '') +
    (state === 'disabled' ? ' disabled' : '') + '>' + (iconPosition === 'suffix' ? content + glyph : glyph + content) +
    '</button></div><p class="result" role="status">' + (state === 'disabled' ? '当前操作不可用' : '可点击或通过键盘激活') + '</p>');
  let count = 0;
  $('button', container).onclick = () => { $('.result', container).textContent = '已触发 ' + (++count) + ' 次'; };
}

function renderButtonTokens(state) {
  const css = getButtonStyle(settings.button);
  const surfaceState = state === 'focus' ? 'default' : state;
  const items = [
    ['背景', css['--his-btn-bg-' + surfaceState]], ['边框', css['--his-btn-border-' + surfaceState]],
    ['文字', css['--his-btn-text-' + surfaceState]], ['高度', css['--his-btn-height']], ['圆角', css['--his-btn-radius']],
  ];
  if (state === 'focus') items.push(['焦点环', css['--his-btn-focus']]);
  mount($('#preview-tokens'), items.map(([name, value]) => '<div><dt>' + name + '</dt><dd><code>' +
    escapeHtml(value) + '</code></dd></div>').join(''));
}

function renderDate(container) {
  const english = settings.locale === 'en-US';
  const locale = settings.locale;
  const restricted = settings.state === 'restricted';
  const disabled = settings.state === 'disabled';
  const today = new Date();
  const dateKey = (date) => [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part, i) => String(part).padStart(i === 0 ? 4 : 2, '0')).join('-');
  const label = (date) => date.toLocaleDateString(locale, { month:'long', year:'numeric', day:'numeric' });
  const chosen = new Date(2026, 11, 15);
  let visible = new Date(2026, 11, 1);
  let selected = settings.state === 'selected' ? chosen : null;
  let open = settings.state === 'open' || restricted;
  const isUnselectable = (date) => restricted && (date.getDay() === 0 || date.getDay() === 6);

  function display(focus) {
    const placeholder = english ? 'Select date' : '请选择日期';
    mount(container, '<div class="his-date-field"><button class="his-date-trigger" data-empty="' + !selected + '" aria-expanded="' +
      open + '" aria-controls="calendar-panel" type="button"' + (disabled ? ' disabled' : '') + '><span>' +
      (selected ? dateKey(selected) : placeholder) + '</span><i class="calendar-icon" aria-hidden="true"></i></button></div>' +
      '<div id="calendar-panel"' + (open ? ' class="calendar"' : ' hidden') + '></div>' +
      (selected && !disabled ? '<button type="button" class="date-clear">' + (english ? 'Clear date' : '清空日期') + '</button>' : '') +
      '<p class="result" role="status">' + (selected ? '已选 ' + dateKey(selected) : (restricted ? '周六、周日不可选' : '')) + '</p>');
    $('#canvas').dataset.tall = open;
    const trigger = $('.his-date-trigger', container);
    trigger.onclick = () => { open = !open; display(open ? 'date' : 'trigger'); };
    trigger.onkeydown = (event) => {
      if (event.key === 'ArrowDown' && !disabled) { event.preventDefault(); open = true; display('date'); }
    };
    const clear = $('.date-clear', container);
    if (clear) clear.onclick = () => { selected = null; display('trigger'); };
    if (open) paintCalendar(focus);
    if (focus === 'trigger') trigger.focus();
  }

  function paintCalendar(focus) {
    const year = visible.getFullYear();
    const month = visible.getMonth();
    const monthStart = new Date(year, month, 1);
    const offset = (monthStart.getDay() + (english ? 0 : 6)) % 7;
    const week = english ? ['Su','Mo','Tu','We','Th','Fr','Sa'] : ['一','二','三','四','五','六','日'];
    const monthText = (index) => new Date(year, index).toLocaleDateString(locale, { month:'short' });
    const panel = $('#calendar-panel', container);
    const options = (items, active, naming) => items.map((item) => '<option value="' + item + '"' +
      (active === item ? ' selected' : '') + '>' + escapeHtml(naming(item)) + '</option>').join('');
    const rows = Array.from({ length: 6 }, (_, row) => '<tr>' + Array.from({ length: 7 }, (_, column) => {
      const date = new Date(year, month, row * 7 + column - offset + 1);
      const key = dateKey(date);
      return '<td role="gridcell" aria-selected="' + (selected !== null && dateKey(selected) === key) +
        '"><button type="button" tabindex="-1" class="calendar-day" aria-label="' + label(date) + '" data-date="' + key +
        '" data-outside="' + (date.getMonth() !== month) + '"' + (dateKey(today) === key ? ' aria-current="date"' : '') +
        (isUnselectable(date) ? ' disabled' : '') + '>' + date.getDate() + '</button></td>';
    }).join('') + '</tr>').join('');
    mount(panel, '<div class="calendar-header"><button type="button" data-step="-1" aria-label="' +
      (english ? 'Previous month' : '上个月') + '">‹</button><select data-pick="year" aria-label="' +
      (english ? 'Year' : '年份') + '">' + options(Array.from({ length: 41 }, (_, i) => year - 20 + i), year, String) +
      '</select><select data-pick="month" aria-label="' + (english ? 'Month' : '月份') + '">' +
      options(Array.from({ length: 12 }, (_, i) => i), month, monthText) + '</select><button type="button" data-step="1" aria-label="' +
      (english ? 'Next month' : '下个月') + '">›</button></div><table role="grid" aria-label="' +
      (english ? 'Calendar' : '日历') + '"><thead><tr>' + week.map((day) => '<th scope="col">' + day +
      '</th>').join('') + '</tr></thead><tbody>' + rows + '</tbody></table>');
    const parse = (key) => { const [y, m, d] = key.split('-').map(Number); return new Date(y, m - 1, d); };
    const dateButton = (key) => panel.querySelector('[data-date="' + key + '"]:not(:disabled)');
    const preferred = typeof focus === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(focus) ? dateButton(focus) : null;
    const firstEnabled = preferred || (selected && dateButton(dateKey(selected))) ||
      dateButton(dateKey(today)) || $('.calendar-day[data-outside=false]:not(:disabled)', panel);
    if (firstEnabled) firstEnabled.tabIndex = 0;
    for (const button of panel.querySelectorAll('[data-step]')) {
      button.onclick = () => { visible = new Date(year, month + Number(button.dataset.step), 1); display(button.dataset.step); };
    }
    $('[data-pick=year]', panel).onchange = (event) => { visible = new Date(Number(event.target.value), month, 1); display('year'); };
    $('[data-pick=month]', panel).onchange = (event) => { visible = new Date(year, Number(event.target.value), 1); display('month'); };
    panel.onclick = (event) => {
      const button = event.target.closest('[data-date]');
      if (button && !button.disabled) { selected = parse(button.dataset.date); open = false; display('trigger'); }
    };
    panel.onkeydown = (event) => {
      if (event.key === 'Escape') { open = false; display('trigger'); return; }
      const step = { ArrowLeft:-1, ArrowRight:1, ArrowUp:-7, ArrowDown:7 }[event.key];
      if (!step || !event.target.dataset.date) return;
      event.preventDefault();
      const target = parse(event.target.dataset.date);
      target.setDate(target.getDate() + step);
      for (let i = 0; i < 7 && isUnselectable(target); i++) target.setDate(target.getDate() + Math.sign(step));
      visible = new Date(target.getFullYear(), target.getMonth(), 1);
      display(dateKey(target));
    };
    if (focus === 'date' || preferred) firstEnabled?.focus();
    if (focus === '-1' || focus === '1') $('[data-step="' + focus + '"]', panel)?.focus();
    if (focus === 'year' || focus === 'month') $('[data-pick="' + focus + '"]', panel)?.focus();
  }
  display();
}

function renderDemo(component) {
  unmountLive?.();
  unmountLive = undefined;
  const state = component.states.find((entry) => entry.id === settings.state);
  const isButton = component.id === 'button';
  const node = isButton ? getButtonNode(settings.button, state.id) : state.node;
  const stateSource = $('#state-source');
  $('#state-description').textContent = state.description;
  stateSource.hidden = !node;
  if (node) stateSource.href = figmaLink(node);
  else stateSource.removeAttribute('href');
  $('#canvas').dataset.tall = !isButton && state.id !== 'disabled';
  $('#canvas').dataset.ghost = isButton && settings.button.variant === 'ghost';
  const effectiveSettings = isButton ? buttonDemoSettings() : { ...settings };
  if (isButton) {
    syncButtonControls();
    renderButtonTokens(state.id);
  }
  for (const control of document.querySelectorAll('[data-state-id]')) {
    control.setAttribute('aria-pressed', String(control.dataset.stateId === settings.state));
  }
  if (runtime()) {
    unmountLive = window.HISLiveDemo($('#demo'), component.id, effectiveSettings);
  } else if (isButton) {
    renderButton($('#demo'), effectiveSettings);
  } else {
    renderDate($('#demo'));
  }
  mount($('#state-code'), codeBlock(getCode(component)));
}

function route() {
  unmountLive?.();
  unmountLive = undefined;
  const [requested, active] = location.hash.slice(1).split('/');
  const entry = directoryEntries.get(requested) ??
    directoryEntries.get(components.find((item) => item.id === requested)?.directoryName);
  const component = documented.get(entry?.name);
  const tab = Object.hasOwn(sections, active) ? active : 'states';
  const next = entry?.name ?? (requested === 'tokens' ? 'tokens' : 'start');
  if (next !== page) settings.state = 'default';
  page = next;
  renderNavigation();
  const title = entry ? entry.label + ' · HIS 组件展厅' : 'HIS 组件展厅';
  document.title = title;
  const content = $('#content');
  if (entry) {
    mount(content, component ? renderComponent(component, entry, tab) : renderPlaceholder(entry));
  } else {
    mount(content, page === 'tokens' ? renderTokens() : renderStart());
  }
  if (!component || tab !== 'states') return;
  const locale = $('#control-locale');
  if (locale) locale.value = settings.locale;
  content.querySelector('.state-list').onclick = (event) => {
    const button = event.target.closest('[data-state-id]');
    if (button) { settings.state = button.dataset.stateId; renderDemo(component); }
  };
  $('#control-label')?.addEventListener('input', (event) => { settings.label = event.target.value; renderDemo(component); });
  for (const select of content.querySelectorAll('[data-button-option]')) {
    select.onchange = () => {
      settings.button = getButtonConfig({ ...settings.button, [select.dataset.buttonOption]: select.value });
      renderDemo(component);
    };
  }
  locale?.addEventListener('change', (event) => { settings.locale = event.target.value; renderDemo(component); });
  renderDemo(component);
}

const sidebar = $('#gallery-sidebar');
const sidebarToggle = $('#sidebar-toggle');
const search = $('#search');

function setSidebarExpanded(expanded) {
  const label = expanded ? '收起组件目录' : '展开组件目录';
  sidebar.hidden = !expanded;
  $('.layout').dataset.sidebarCollapsed = String(!expanded);
  sidebarToggle.setAttribute('aria-expanded', String(expanded));
  sidebarToggle.setAttribute('aria-label', label);
  sidebarToggle.title = label;
}

sidebarToggle.addEventListener('click', () => setSidebarExpanded(sidebar.hidden));
search.addEventListener('input', renderNavigation);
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
  const code = button.parentElement.querySelector('code');
  try {
    await navigator.clipboard.writeText(code.textContent);
    button.textContent = '已复制';
    announce('代码已复制');
  } catch {
    const range = document.createRange();
    range.selectNodeContents(code);
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    button.textContent = '已选中';
    announce('代码已选中，可按系统复制快捷键');
  }
});
window.addEventListener('hashchange', route);
window.addEventListener('his-live-ready', route);
route();
