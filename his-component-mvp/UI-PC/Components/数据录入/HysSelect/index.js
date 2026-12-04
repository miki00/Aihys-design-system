import { createElement as h, forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import { ConfigProvider, Select as TSelect } from 'tdesign-react';
import { getSelectStyle, selectDesign } from './select-design.js';

const assets = {
  'down-small': new URL('./assets/down-small.svg', import.meta.url).href,
  'down-medium': new URL('./assets/down-medium.svg', import.meta.url).href,
  'down-large': new URL('./assets/down-large.svg', import.meta.url).href,
  'up-small': new URL('./assets/up-small.svg', import.meta.url).href,
  'up-medium': new URL('./assets/up-medium.svg', import.meta.url).href,
  'up-large': new URL('./assets/up-large.svg', import.meta.url).href,
  'down-disabled': new URL('./assets/down-disabled.svg', import.meta.url).href,
  'tag-close': new URL('./assets/tag-close.svg', import.meta.url).href,
  checked: new URL('./assets/checked.svg', import.meta.url).href,
  user: new URL('./assets/user.svg', import.meta.url).href,
  clear: new URL('./assets/clear.svg', import.meta.url).href,
};
const glyph = (name, className = 'his-select-glyph') => h('img', { src: assets[name], alt: '', className });
const ClearIcon = ({ className = '', ...props }) => h('button', { ...props, type: 'button',
  className: 'his-select-clear ' + className, 'aria-label': '清空选择' }, glyph('clear'));
const selectConfig = { animation: { include: [], exclude: ['ripple'] },
  icon: { CloseCircleFilledIcon: ClearIcon },
  tag: { closeIcon: h('button', { type: 'button', className: 'his-select-tag-remove', 'aria-label': '移除选项' }, glyph('tag-close')) },
};
let nextSelectId = 0;

export const Select = forwardRef(function Select({
  id, 'aria-label': ariaLabel, 'aria-describedby': describedBy, options = [], value, defaultValue,
  onChange, multiple = false, disabled = false, clearable = false, filterable = false,
  placeholder = '请选择内容', prefixIcon, size = 'medium', open, defaultOpen = false, onOpenChange,
  className = '', style,
}, ref) {
  const [instanceId] = useState(() => 'his-select-' + ++nextSelectId);
  const fieldId = id || instanceId;
  const root = useRef(null);
  const [inner, setInner] = useState(defaultValue ?? (multiple ? [] : null));
  const [opened, setOpened] = useState(defaultOpen);
  const [query, setQuery] = useState('');
  const selected = value === undefined ? inner : value;
  const visible = !disabled && (open === undefined ? opened : open);
  const actualSize = Object.hasOwn(selectDesign.geometry, size) ? size : 'medium';
  const theme = { ...getSelectStyle(actualSize), '--his-select-checked': 'url("' + assets.checked + '")' };
  const nativeInput = () => root.current?.querySelector('input:not([type=checkbox])');
  useImperativeHandle(ref, () => ({ focus: () => nativeInput()?.focus(), blur: () => nativeInput()?.blur() }));
  useEffect(() => { if (disabled) setOpened(false); }, [disabled]);
  const change = (next, context) => {
    if (disabled) return;
    const normalized = multiple ? (Array.isArray(next) ? next : []) : (next === undefined || next === '' ? null : next);
    if (value === undefined) setInner(normalized);
    onChange?.(normalized, context);
  };
  const changeOpen = (next) => {
    const allowed = !disabled && next;
    if (open === undefined) setOpened(allowed);
    onOpenChange?.(allowed);
  };

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (event) => {
      const popup = document.querySelector('.' + instanceId + '-popup');
      if (!root.current?.contains(event.target) && !popup?.contains(event.target)) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        nativeInput()?.focus();
        changeOpen(false);
      } else if (event.key === 'Tab') changeOpen(false);
    };
    document.addEventListener('keydown', onKeyDown, true);
    return () => document.removeEventListener('keydown', onKeyDown, true);
  }, [visible, open, onOpenChange]);

  useLayoutEffect(() => {
    const input = nativeInput();
    if (!input) return;
    const attrs = { id: fieldId, role: 'combobox', 'aria-label': ariaLabel,
      'aria-describedby': describedBy, 'aria-haspopup': 'listbox',
      'aria-expanded': String(visible), 'aria-controls': instanceId + '-list',
      'aria-autocomplete': filterable ? 'list' : 'none', 'aria-disabled': disabled ? 'true' : undefined };
    for (const [name, val] of Object.entries(attrs)) {
      if (val === undefined) input.removeAttribute(name); else input.setAttribute(name, val);
    }
    const sync = () => {
      const popup = document.querySelector('.' + instanceId + '-popup');
      if (popup) {
        const list = popup.querySelector('.t-select__list');
        if (list) {
          list.id = instanceId + '-list';
          list.setAttribute('role', 'listbox');
          list.setAttribute('aria-label', ariaLabel || '选择列表');
          if (multiple) list.setAttribute('aria-multiselectable', 'true');
          for (const nested of list.querySelectorAll('ul')) nested.setAttribute('role', 'presentation');
          for (const group of list.querySelectorAll('.t-select-option-group')) group.setAttribute('role', 'group');
        }
        for (const [index, option] of [...popup.querySelectorAll('.t-select-option')].entries()) {
          option.id = instanceId + '-option-' + index;
          option.setAttribute('role', 'option');
          option.setAttribute('aria-selected', String(option.classList.contains('t-is-selected')));
          option.setAttribute('aria-disabled', String(option.classList.contains('t-is-disabled')));
          for (const checkbox of option.querySelectorAll('input[type=checkbox]')) checkbox.tabIndex = -1;
        }
        const active = popup.querySelector('.t-select-option__hover');
        if (active && visible) input.setAttribute('aria-activedescendant', active.id);
        else input.removeAttribute('aria-activedescendant');
      } else input.removeAttribute('aria-activedescendant');
      for (const button of root.current?.querySelectorAll('.his-select-tag-remove') || []) {
        button.setAttribute('aria-label', '移除' + button.closest('.t-tag').textContent.trim());
      }
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(visible ? document.body : root.current, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  });

  const arrow = disabled && actualSize === 'medium' ? 'down-disabled' : (visible ? 'up-' : 'down-') + actualSize;
  const prefix = prefixIcon === 'user' ? glyph('user') : prefixIcon;
  return h('div', { ref: root, className: 'his-select-field ' + className, style: { ...theme, ...style },
    'data-size': actualSize, 'data-disabled': disabled, 'data-multiple': multiple, 'data-open': visible },
    h(ConfigProvider, { globalConfig: selectConfig, notSet: true }, h(TSelect, {
      options, value: selected ?? '', onChange: change, multiple, disabled, clearable, filterable,
      inputValue: query, onInputChange: setQuery, placeholder, prefixIcon: prefix,
      suffixIcon: glyph(arrow, 'his-select-glyph his-select-arrow'), size: actualSize,
      popupVisible: visible, onPopupVisibleChange: changeOpen,
      popupProps: { overlayClassName: ['his-select-popup', 'his-select-popup--' + actualSize, instanceId + '-popup'],
        overlayStyle: theme, placement: 'bottom-left', destroyOnClose: true,
        overlayInnerStyle: { margin: '8px 0 0' } },
      empty: '暂无匹配项', tagProps: { size: 'small' }, minCollapsedNum: 2,
    })));
});
