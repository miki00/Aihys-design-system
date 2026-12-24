import React, { createElement as h, useState } from 'react';
import { Collapse as TCollapse } from 'tdesign-react';

let nextId = 0;
const useCollapseId = React.useId ?? (() => useState(() => 'his-collapse-' + ++nextId)[0]);
const asKeys = (value) => value == null ? [] : (Array.isArray(value) ? value : [value]).map(String);

export const Collapse = function Collapse({
  items = [], value, defaultValue, accordion = false, placement = 'right', borderless = false,
  disabled = false, onChange, id, 'aria-label': ariaLabel = '折叠面板', className = '', style,
}) {
  const generatedId = useCollapseId();
  const rootId = id || 'his-collapse-' + generatedId.replace(/:/g, '');
  const [internal, setInternal] = useState(() => {
    const keys = defaultValue === undefined
      ? items.flatMap((item, index) => item.defaultExpanded ? [String(item.value ?? index)] : [])
      : asKeys(defaultValue);
    return accordion ? keys.slice(0, 1) : keys;
  });
  const controlled = value !== undefined;
  const expanded = asKeys(controlled ? value : internal);
  const active = accordion ? expanded.slice(0, 1) : expanded;
  function change(next) {
    const keys = asKeys(next);
    const result = accordion ? (keys.length ? keys[keys.length - 1] : '') : keys;
    if (!controlled) setInternal(accordion ? (result ? [result] : []) : keys);
    onChange?.(result);
  }
  return h('div', {
    id: rootId,
    className: 'his-collapse' + (borderless ? ' his-collapse--borderless' : '') + (className ? ' ' + className : ''),
    style,
    role: 'group',
    'aria-label': ariaLabel,
    'data-icon-placement': placement,
  }, h(TCollapse, {
    expandIconPlacement: placement === 'left' ? 'left' : 'right',
    expandIcon: placement !== 'none',
    expandOnRowClick: true,
    borderless,
    expandMutex: accordion,
    value: active,
    onChange: change,
  }, items.map((item, index) => {
    const key = String(item.value ?? index);
    const panelId = rootId + '-panel-' + index;
    const buttonId = rootId + '-button-' + index;
    const itemDisabled = disabled || item.disabled;
    const isActive = active.includes(key);
    return h(TCollapse.Panel, {
      key,
      value: key,
      disabled: itemDisabled,
      header: h('button', {
        type: 'button',
        className: 'his-collapse__trigger',
        id: buttonId,
        'aria-expanded': isActive,
        'aria-controls': panelId,
        disabled: itemDisabled,
      }, item.title),
    }, h('div', {
      id: panelId,
      role: 'region',
      'aria-labelledby': buttonId,
      hidden: !isActive,
    }, item.content));
  })));
};

export default Collapse;
