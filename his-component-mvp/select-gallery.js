const selectSections = [
  ...selectExamples.map(({ id, title }) => ({ id, title, anchor: 'select-example-' + id })),
  { id: 'usage', title: '使用规范', anchor: 'select-usage' },
  { id: 'code', title: '代码与 API', anchor: 'select-code' },
];
const selectImage = (name, className = 'his-select-glyph') => '<img alt="" class="' + className + '" src="' + HIS_SELECT_ASSETS[name] + '">';
const selectImports = "import { Select } from '@aihys/his-ui';\nimport '@aihys/his-ui/styles.css';\n\n";
const selectStyleString = (size) => escapeHtml(Object.entries(getSelectStyle(size)).map(([key, value]) => key + ':' + value).join(';') +
  ';--his-select-checked:url("' + HIS_SELECT_ASSETS.checked + '")');

function selectExampleCode(group) {
  const grouped = group.examples.some(({ options }) => options);
  return selectImports + 'const options = ' + JSON.stringify(grouped ? selectGroupedOptions : selectOptions, null, 2) + ';\n\n' +
    'export function Example() {\n  return (\n    <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>\n' +
    group.examples.map((example) => {
      const attrs = ['aria-label=' + JSON.stringify(example.label), 'options={options}'];
      for (const key of ['multiple', 'disabled', 'clearable', 'filterable']) if (example[key]) attrs.push(key);
      for (const key of ['size', 'placeholder', 'prefixIcon']) if (example[key]) attrs.push(key + '=' + JSON.stringify(example[key]));
      if (example.defaultValue !== undefined) attrs.push('defaultValue={' + JSON.stringify(example.defaultValue) + '}');
      return '      <label style={{ display: "grid", gap: 8 }}>\n        ' + example.label + '\n        <Select ' + attrs.join(' ') + ' />\n      </label>';
    }).join('\n') + '\n    </div>\n  );\n}';
}

function offlineSelectControl(example, id, current = example.defaultValue ?? (example.multiple ? [] : null), query = '', opened = false, activeId = '') {
  const { multiple, disabled, filterable, clearable, prefixIcon, size = 'medium', placeholder = '请选择内容' } = example;
  const options = flattenSelectOptions(example.options || selectOptions);
  const values = multiple ? (Array.isArray(current) ? current : []) : (current === null ? [] : [current]);
  const chosen = values.map((value) => options.find((option) => option.value === value)).filter(Boolean);
  const selectedLabel = chosen.map(({ label }) => label).join('、');
  const tags = multiple && chosen.length ? '<div class="his-select-tags">' + chosen.slice(0, 2).map((option, index) =>
    '<span class="his-select-tag">' + escapeHtml(option.label) + (!disabled ?
      '<button type="button" class="his-select-tag-remove" data-select-remove="' + index + '" aria-label="移除' + escapeHtml(option.label) + '">' + selectImage('tag-close') + '</button>' : '') + '</span>').join('') +
    (chosen.length > 2 ? '<span class="his-select-tag">+' + (chosen.length - 2) + '</span>' : '') + '</div>' : '';
  const text = filterable && opened ? query : multiple ? '' : selectedLabel;
  const hint = multiple && chosen.length ? '' : (filterable && opened && selectedLabel ? selectedLabel : placeholder);
  const arrow = disabled && size === 'medium' ? 'down-disabled' : (opened ? 'up-' : 'down-') + size;
  const clear = clearable && chosen.length && !disabled ? '<button type="button" class="his-select-clear" data-select-clear aria-label="清空选择">' + selectImage('clear') + '</button>' : '';
  return '<div class="his-select-field" style="' + selectStyleString(size) + '" data-size="' + size + '" data-multiple="' + Boolean(multiple) +
    '" data-disabled="' + Boolean(disabled) + '" data-open="' + opened + '"><div class="his-select-control">' +
    (prefixIcon ? selectImage(prefixIcon) : '') + tags +
    '<input id="' + id + '" role="combobox" aria-label="' + escapeHtml(example.label) + '" aria-haspopup="listbox"' +
    ' aria-expanded="' + opened + '" aria-controls="' + id + '-list" aria-autocomplete="' + (filterable ? 'list' : 'none') + '"' +
    (activeId ? ' aria-activedescendant="' + activeId + '"' : '') + (disabled ? ' disabled aria-disabled="true"' : '') +
    (!filterable ? ' readonly' : '') + ' autocomplete="off" placeholder="' + escapeHtml(hint) + '" value="' + escapeHtml(text) + '">' +
    '<span class="his-select-actions">' + clear + selectImage(arrow, 'his-select-glyph his-select-arrow') + '</span></div></div>';
}

function renderSelectPage(component, heading, source) {
  const outline = '<nav class="button-outline" aria-label="Select 页面目录"><ul>' + selectSections.map(({ id, title }) =>
    '<li><a href="#HysSelect/' + id + '" data-select-section="' + id + '">' + title + '</a></li>').join('') + '</ul></nav>';
  const examples = selectExamples.map((group) => '<section class="section button-example" aria-labelledby="select-example-' + group.id + '">' +
    '<h2 id="select-example-' + group.id + '" tabindex="-1">' + group.title + '</h2><div class="button-example-panel">' +
    '<div class="button-example-preview select-example-preview">' + group.examples.map((example, index) => {
      const id = 'select-' + group.id + '-' + index;
      return '<div class="select-specimen"><label class="select-sample-label" for="' + id + '">' + escapeHtml(example.label) +
        '</label><div data-select-sample data-select-id="' + id + '">' + offlineSelectControl(example, id) + '</div></div>';
    }).join('') + '</div><details class="button-example-code"><summary>代码<span class="code-chevron" aria-hidden="true"></span></summary>' +
    codeBlock(selectExampleCode(group)) + '</details></div></section>').join('');
  return '<div class="button-page select-page"><div class="button-page-intro">' + heading + '<p class="intro button-intro">' +
    component.summary + source + '</p></div>' + outline + '<div class="button-page-content">' + examples +
    '<section class="section button-doc-section"><h2 id="select-usage" tabindex="-1">使用规范</h2>' + renderRules(component) + '</section>' +
    '<section class="section button-doc-section"><h2 id="select-code" tabindex="-1">代码与 API</h2><h3>React 示例</h3>' +
    codeBlock(selectExampleCode(selectExamples[0])) + '<h3 class="button-api-title">组件 API</h3>' + renderComponentApi(component) +
    '</section></div></div>';
}

function mountOfflineSelects(container, samples) {
  let active;
  const cleanups = [];
  const popup = document.createElement('div');
  popup.className = 'his-select-popup his-select-popup--offline';
  popup.hidden = true;
  document.body.append(popup);
  const hosts = [...container.querySelectorAll('[data-select-sample]')];

  for (const [sampleIndex, host] of hosts.entries()) {
    const example = samples[sampleIndex];
    const id = host.dataset.selectId;
    const all = flattenSelectOptions(example.options || selectOptions);
    let current = example.defaultValue ?? (example.multiple ? [] : null);
    let query = '';
    let opened = false;
    let activeIndex = -1;
    const input = () => host.querySelector('input');
    const filtered = () => all.filter(({ label }) => !example.filterable || label.toLowerCase().includes(query.toLowerCase()));
    const selected = (option) => example.multiple ? current.includes(option.value) : current === option.value;
    const focus = () => input()?.focus({ preventScroll: true });
    const enabled = () => filtered().map((option, index) => option.disabled ? -1 : index).filter((index) => index >= 0);

    function paint(restoreFocus = false) {
      mount(host, offlineSelectControl(example, id, current, query, opened,
        opened && activeIndex >= 0 ? id + '-option-' + activeIndex : ''));
      if (restoreFocus) focus();
      if (opened) paintMenu();
    }
    function position() {
      if (!opened) return;
      const rect = host.querySelector('.his-select-control').getBoundingClientRect();
      const width = Math.min(rect.width, window.innerWidth - 16);
      const height = popup.getBoundingClientRect().height;
      popup.style.width = width + 'px';
      popup.style.left = Math.max(8, Math.min(rect.left, window.innerWidth - width - 8)) + 'px';
      popup.style.top = (rect.bottom + height + 8 <= window.innerHeight ? rect.bottom + 8 : Math.max(8, rect.top - height - 8)) + 'px';
    }
    function paintMenu() {
      const options = filtered();
      popup.id = id + '-list';
      popup.setAttribute('role', 'listbox');
      popup.setAttribute('aria-label', example.label + '选项');
      if (example.multiple) popup.setAttribute('aria-multiselectable', 'true'); else popup.removeAttribute('aria-multiselectable');
      for (const [key, value] of Object.entries(getSelectStyle(example.size))) popup.style.setProperty(key, value);
      popup.style.setProperty('--his-select-checked', 'url("' + HIS_SELECT_ASSETS.checked + '")');
      mount(popup, options.length ? options.map((option, index) =>
        (option.dividerBefore && index ? '<div role="separator" class="his-select-divider"></div>' : '') +
        '<div id="' + id + '-option-' + index + '" class="his-select-option" role="option" data-select-option="' + index +
        '" data-active="' + (index === activeIndex) + '" aria-selected="' + selected(option) + '" aria-disabled="' + Boolean(option.disabled) + '">' +
        (example.multiple ? '<span aria-hidden="true" class="his-select-check" data-checked="' + selected(option) + '"></span>' : '') +
        escapeHtml(option.label) + '</div>').join('') : '<div class="his-select-empty" role="status">暂无匹配项</div>');
      popup.hidden = false;
      position();
      popup.querySelector('[data-active=true]')?.scrollIntoView({ block: 'nearest' });
    }
    function close(restoreFocus = false) {
      if (!opened) return;
      opened = false;
      query = '';
      if (active?.host === host) { active = undefined; popup.hidden = true; popup.replaceChildren(); }
      paint(restoreFocus);
    }
    function open(restoreFocus = true) {
      if (example.disabled || opened) return;
      active?.close();
      opened = true;
      query = '';
      const options = filtered();
      activeIndex = options.findIndex((option) => selected(option) && !option.disabled);
      if (activeIndex < 0) activeIndex = enabled()[0] ?? -1;
      active = { host, close, position, choose };
      paint(restoreFocus);
    }
    function choose(index) {
      const option = filtered()[index];
      if (!option || option.disabled) return;
      if (example.multiple) current = selected(option) ? current.filter((value) => value !== option.value) : [...current, option.value];
      else current = option.value;
      announce('已选择' + option.label);
      if (!example.multiple) close(true); else { query = ''; activeIndex = filtered().findIndex((item) => item.value === option.value); paint(true); }
    }
    const onClick = (event) => {
      const remove = event.target.closest('[data-select-remove]');
      if (remove) {
        current = current.filter((_, index) => index !== Number(remove.dataset.selectRemove));
        announce('已移除选项'); paint(true); return;
      }
      if (event.target.closest('[data-select-clear]')) {
        current = example.multiple ? [] : null; query = ''; announce('选择已清空'); paint(true); return;
      }
      if (!event.target.closest('.his-select-control') || example.disabled) return;
      if (opened && !example.filterable) close(true); else open();
    };
    const onInput = (event) => {
      if (!example.filterable) return;
      const text = event.target.value;
      if (!opened) open(false);
      query = text;
      input().value = query;
      focus();
      activeIndex = enabled()[0] ?? -1;
      input().setAttribute('aria-expanded', 'true');
      host.querySelector('.his-select-field').dataset.open = 'true';
      paintMenu();
      if (activeIndex >= 0) input().setAttribute('aria-activedescendant', id + '-option-' + activeIndex);
      else input().removeAttribute('aria-activedescendant');
    };
    const onKeydown = (event) => {
      if (event.target.tagName !== 'INPUT' || example.disabled) return;
      if (event.key === 'Tab') { close(true); return; }
      if (event.key === 'Escape') { event.preventDefault(); close(true); return; }
      if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
        event.preventDefault();
        if (!opened) { open(); return; }
        const indexes = enabled();
        const direction = event.key === 'ArrowUp' ? -1 : 1;
        const at = indexes.indexOf(activeIndex);
        activeIndex = event.key === 'Home' ? indexes[0] : event.key === 'End' ? indexes.at(-1) : indexes[(at + direction + indexes.length) % indexes.length];
        paintMenu();
        if (activeIndex !== undefined) input().setAttribute('aria-activedescendant', id + '-option-' + activeIndex);
      } else if (event.key === 'Enter' || (event.key === ' ' && !example.filterable)) {
        event.preventDefault();
        if (opened) choose(activeIndex); else open();
      } else if (event.key === 'Backspace' && example.multiple && !query) {
        current = current.slice(0, -1); paint(true);
      }
    };
    host.addEventListener('click', onClick);
    host.addEventListener('input', onInput);
    host.addEventListener('keydown', onKeydown);
    cleanups.push(() => { host.removeEventListener('click', onClick); host.removeEventListener('input', onInput); host.removeEventListener('keydown', onKeydown); });
  }
  const onOptionMouseDown = (event) => event.preventDefault();
  const onOptionClick = (event) => { const option = event.target.closest('[data-select-option]'); if (option) active?.choose(Number(option.dataset.selectOption)); };
  const outside = (event) => { if (active && !active.host.contains(event.target) && !popup.contains(event.target)) active.close(); };
  const reposition = () => active?.position();
  popup.addEventListener('mousedown', onOptionMouseDown);
  popup.addEventListener('click', onOptionClick);
  document.addEventListener('pointerdown', outside);
  document.addEventListener('focusin', outside);
  window.addEventListener('resize', reposition);
  window.addEventListener('scroll', reposition, true);
  return () => {
    cleanups.forEach((cleanup) => cleanup()); popup.remove();
    document.removeEventListener('pointerdown', outside); document.removeEventListener('focusin', outside);
    window.removeEventListener('resize', reposition); window.removeEventListener('scroll', reposition, true);
  };
}
