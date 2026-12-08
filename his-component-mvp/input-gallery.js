const inputImage = (name, className = 'his-input-glyph') => '<img alt="" class="' + className + '" src="' + HIS_INPUT_ASSETS[name] + '">';
const inputImports = "import { Input, InputGroup, Textarea } from '@aihys/his-ui';\nimport '@aihys/his-ui/styles.css';\n\n";

function inputExampleJSX(example, label = example.label) {
  if (example.kind === 'group') return '<InputGroup aria-label="' + example.label + '"' + (example.separate ? ' separate' : '') + '>\n' +
    example.fields.map((field) => '        <Input aria-label="' + field + '" placeholder="' + field + '" />').join('\n') + '\n      </InputGroup>';
  const attrs = ['aria-label=' + JSON.stringify(label)];
  for (const key of ['placeholder', 'defaultValue', 'size', 'type', 'status', 'tips', 'prefixIcon']) {
    if (example[key]) attrs.push(key + '=' + JSON.stringify(example[key]));
  }
  for (const key of ['disabled', 'clearable', 'borderless', 'autosize']) if (example[key]) attrs.push(key);
  if (example.maxLength) attrs.push('maxLength={' + example.maxLength + '}');
  return '<' + (example.kind === 'textarea' ? 'Textarea' : 'Input') + ' ' + attrs.join(' ') + ' />';
}

function inputExampleCode(group) {
  return inputImports + 'export function Example() {\n  return (\n    <>\n' +
    group.examples.map((example) => example.kind === 'group' ? '      <div>\n        <p>' + example.label + '</p>\n        ' +
      inputExampleJSX(example) + '\n      </div>' : '      <label style={{ display: "grid", gap: 8 }}>\n        ' + example.label + '\n        ' +
      inputExampleJSX(example) + '\n      </label>').join('\n') + '\n    </>\n  );\n}';
}

function inputSpecimen(example, id) {
  const { kind, size = 'medium', status = 'default', disabled, borderless, tips, defaultValue = '', placeholder = '请输入内容' } = example;
  const hintId = id + '-tips';
  const attrs = ' id="' + id + '" aria-label="' + escapeHtml(example.label) + '"' +
    (disabled ? ' disabled' : '') + (status === 'error' ? ' aria-invalid="true"' : '') +
    (tips || example.maxLength ? ' aria-describedby="' + hintId + '"' : '');
  const field = (body, extra = '', attrs = '') => '<div class="his-input-field' + extra + '" data-size="' + size +
    '" data-status="' + status + '" data-disabled="' + Boolean(disabled) + '" data-borderless="' + Boolean(borderless) + '"' + attrs + '>' + body + '</div>';
  const hint = tips ? '<p class="his-input-tips">' + escapeHtml(tips) + '</p>' : '';
  if (kind === 'group') return '<div class="his-input-group" data-separate="' + Boolean(example.separate) +
    '" role="group" aria-label="' + escapeHtml(example.label) + '">' + example.fields.map((label, index) =>
      inputSpecimen({ label, placeholder: label }, id + '-' + index)).join('') + '</div>';
  if (kind === 'textarea') return field('<div class="his-textarea-control"><textarea' + attrs +
    ' placeholder="' + escapeHtml(placeholder) + '" rows="' + (example.autosize ? 1 : 2) + '"' +
    (example.maxLength ? ' maxlength="' + example.maxLength + '"' : '') + (example.autosize ? ' data-autosize' : '') + '>' +
    escapeHtml(defaultValue) + '</textarea>' + (example.autosize ? '' : inputImage('resizer', 'his-textarea-resizer')) + '</div>' +
    (tips || example.maxLength ? '<div class="his-input-meta" id="' + hintId + '">' + hint +
      (example.maxLength ? '<span class="his-input-count" data-count>' + defaultValue.length + '/' + example.maxLength + '</span>' : '') + '</div>' : ''),
    ' his-textarea-field', ' data-autosize="' + Boolean(example.autosize) + '"');
  const action = (name, label, data, hidden = false) => '<button type="button" class="his-input-action" aria-label="' + label + '"' +
    ' data-' + data + (hidden ? ' hidden' : '') + (disabled ? ' disabled' : '') +
    (data === 'password' ? ' aria-pressed="false"' : '') + '>' + inputImage(name) + '</button>';
  const actions = (example.clearable ? action('clear', '清空内容', 'clear', !defaultValue.length || disabled) : '') +
    (example.type === 'password' ? action('browse', '显示密码', 'password') : '');
  return field('<div class="his-input-control">' + (example.prefixIcon ? inputImage(example.prefixIcon) : '') +
    '<input' + attrs + ' type="' + (example.type || 'text') + '" autocomplete="' +
    (example.type === 'password' ? 'new-password' : 'off') + '" placeholder="' + escapeHtml(placeholder) +
    '" value="' + escapeHtml(defaultValue) + '">' + (actions ? '<span class="his-input-actions">' + actions + '</span>' : '') +
    '</div>' + (tips ? '<div id="' + hintId + '">' + hint + '</div>' : ''));
}

function renderInputPage(component, heading, source) {
  const examples = inputExamples.map((group) => '<section class="section button-example" aria-labelledby="input-example-' + group.id + '">' +
    '<h2 id="input-example-' + group.id + '" tabindex="-1">' + group.title + '</h2><div class="button-example-panel">' +
    '<div class="button-example-preview input-example-preview">' + group.examples.map((example, index) => {
      const id = 'input-' + group.id + '-' + index;
      return '<div class="input-specimen"><label class="input-sample-label" for="' + (example.kind === 'group' ? id + '-0' : id) + '">' +
        escapeHtml(example.label) + '</label><div data-input-sample data-input-id="' + id + '">' + inputSpecimen(example, id) + '</div></div>';
    }).join('') + '</div><details class="button-example-code"><summary>代码<span class="code-chevron" aria-hidden="true"></span></summary>' +
    codeBlock(inputExampleCode(group)) + '</details></div></section>').join('');
  const outline = renderComponentOutline(component);
  return '<div class="button-page input-page"><div class="button-page-intro">' + heading + '<p class="intro button-intro">' +
    component.summary + source + '</p></div>' + outline + '<div class="button-page-content">' + examples +
    '<section class="section button-doc-section"><h2 id="input-usage" tabindex="-1">使用规范</h2>' + renderRules(component) + '</section>' +
    '<section class="section button-doc-section"><h2 id="input-code" tabindex="-1">代码与 API</h2><h3>React 示例</h3>' +
    codeBlock(inputExampleCode(inputExamples[0])) + '<h3 class="button-api-title">Input API</h3>' + renderComponentApi(component) +
    '<h3 class="button-api-title">组合与多行文本 API</h3>' + table(['组件', '属性', '说明'], [
      ['InputGroup', 'separate / children', '设置 separate 展示间距 8 px 的分隔组合。组内字段各自绑定值和标签。'],
      ['Textarea', 'value / defaultValue / onChange', '与 Input 一致，onChange 返回输入字符串。'],
      ['Textarea', 'maxLength / autosize', '限制字符数并显示计数；自动高度按内容增长。'],
      ['Textarea', 'id / aria-label / tips / disabled / status', '关联标签与提示；支持禁用和主题状态。'],
    ]) + '</section></div></div>';
}

function mountOfflineInputs(container) {
  const update = (input) => {
    const root = input.closest('.his-input-field');
    if (!root) return;
    const clear = root.querySelector('[data-clear]');
    if (clear) clear.hidden = !input.value.length || input.disabled;
    const count = root.querySelector('[data-count]');
    if (count) count.textContent = input.value.length + '/' + input.maxLength;
    if (input.hasAttribute('data-autosize')) {
      input.style.height = 'auto';
      input.style.height = Math.max(32, input.scrollHeight + 2) + 'px';
    }
  };
  const onInput = (event) => update(event.target);
  const onClick = (event) => {
    const button = event.target.closest('[data-clear], [data-password]');
    if (!button || button.disabled) return;
    const input = button.closest('.his-input-field').querySelector('input');
    if (button.hasAttribute('data-clear')) { input.value = ''; update(input); announce('内容已清空'); }
    else {
      const visible = input.type === 'password';
      input.type = visible ? 'text' : 'password';
      button.setAttribute('aria-label', visible ? '隐藏密码' : '显示密码');
      button.setAttribute('aria-pressed', String(visible));
    }
    input.focus();
  };
  container.addEventListener('input', onInput);
  container.addEventListener('click', onClick);
  return () => { container.removeEventListener('input', onInput); container.removeEventListener('click', onClick); };
}
