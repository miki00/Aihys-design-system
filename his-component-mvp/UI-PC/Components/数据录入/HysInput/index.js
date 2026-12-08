import { createElement as h, forwardRef, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import { Input as TInput, Textarea as TTextarea } from 'tdesign-react';
import { tokens } from '../../../../tokens.js';

let nextFieldId = 0;
const inputTheme = Object.fromEntries(Object.entries(tokens).map(([key, value]) =>
  ['--his-' + key, typeof value === 'number' ? value + 'px' : value]));
const assets = {
  user: new URL('./assets/user.svg', import.meta.url).href,
  lock: new URL('./assets/lock.svg', import.meta.url).href,
  browse: new URL('./assets/browse.svg', import.meta.url).href,
  clear: new URL('./assets/clear.svg', import.meta.url).href,
  resizer: new URL('./assets/resizer.svg', import.meta.url).href,
};
const glyph = (name) => h('img', { src: assets[name], alt: '', className: 'his-input-glyph' });

export const Input = forwardRef(function Input({
  id, 'aria-label': ariaLabel, 'aria-describedby': describedBy, value, defaultValue = '', onChange,
  prefixIcon, suffixIcon, clearable = false, type = 'text', tips, size = 'medium',
  status = 'default', disabled = false, readOnly = false, borderless = false,
  className = '', style, ...props
}, ref) {
  const [internalId] = useState(() => 'his-input-' + ++nextFieldId);
  const fieldId = id || internalId;
  const input = useRef(null);
  const [inner, setInner] = useState(defaultValue);
  const [visible, setVisible] = useState(false);
  const current = value === undefined ? inner : value;
  const change = (next, context) => { if (value === undefined) setInner(next); onChange?.(String(next), context); };
  useImperativeHandle(ref, () => ({ focus: () => input.current?.focus(), blur: () => input.current?.blur() }));
  const action = (name, label, callback, pressed) => h('button', {
    type: 'button', className: 'his-input-action', 'aria-label': label, 'aria-pressed': pressed,
    disabled, onMouseDown: (event) => event.preventDefault(), onClick: callback,
  }, glyph(name));
  const actions = [];
  if (clearable && String(current).length && !disabled && !readOnly) actions.push(
    action('clear', '清空内容', () => { change('', { trigger: 'clear' }); input.current?.focus(); }));
  if (type === 'password') actions.push(action('browse', visible ? '隐藏密码' : '显示密码', () => setVisible(!visible), visible));
  if (suffixIcon) actions.push(suffixIcon);
  const attrs = { id: fieldId, 'aria-label': ariaLabel,
    'aria-describedby': [describedBy, tips && fieldId + '-tips'].filter(Boolean).join(' ') || undefined,
    'aria-invalid': status === 'error' || undefined };
  return h('div', { className: 'his-input-field ' + className, style: { ...inputTheme, ...style }, 'data-size': size, 'data-status': status,
    'data-disabled': disabled, 'data-borderless': borderless },
    h(TInput, { ...props, ref: input, value: current, onChange: change, disabled, readOnly, borderless,
      type: type === 'password' && visible ? 'text' : type, size, status, suffixIcon: null,
      prefixIcon: typeof prefixIcon === 'string' && assets[prefixIcon] ? glyph(prefixIcon) : prefixIcon,
      suffix: actions.length ? h('span', { className: 'his-input-actions' }, ...actions) : undefined,
      // TDesign forwards unknown props to its wrapper. Set native field attributes via its ref.
      onFocus: (...args) => props.onFocus?.(...args),
      inputClass: 'his-input-native',
      onKeyDown: props.onKeyDown,
    }),
    h(NativeAttributes, { input, attrs }),
    tips && h('p', { id: fieldId + '-tips', className: 'his-input-tips' }, tips));
});

// Keep labels on the actual native field, including after controlled rerenders.
function NativeAttributes({ input, attrs }) {
  useLayoutEffect(() => {
    const field = input.current?.inputElement || input.current?.textareaElement;
    if (!field) return;
    for (const [key, value] of Object.entries(attrs)) {
      if (value === undefined) field.removeAttribute(key); else field.setAttribute(key, String(value));
    }
  });
  return null;
}

export const Textarea = forwardRef(function Textarea({
  id, 'aria-label': ariaLabel, 'aria-describedby': describedBy, value, defaultValue = '', onChange,
  maxLength, autosize = false, tips, disabled = false, status = 'default', className = '', style, ...props
}, ref) {
  const [internalId] = useState(() => 'his-textarea-' + ++nextFieldId);
  const fieldId = id || internalId;
  const input = useRef(null);
  const [inner, setInner] = useState(defaultValue);
  const current = value === undefined ? inner : value;
  useImperativeHandle(ref, () => ({ focus: () => input.current?.textareaElement?.focus(), blur: () => input.current?.textareaElement?.blur() }));
  const change = (next, context) => { if (value === undefined) setInner(next); onChange?.(String(next), context); };
  return h('div', { className: 'his-input-field his-textarea-field ' + className, style: { ...inputTheme, ...style }, 'data-status': status,
    'data-disabled': disabled, 'data-autosize': autosize },
    h('div', { className: 'his-textarea-control' },
      h(TTextarea, { ...props, ref: input, value: current, onChange: change, maxlength: maxLength, count: false,
        autosize: autosize ? { minRows: 1 } : false, rows: 2, disabled, status }),
      !autosize && h('img', { src: assets.resizer, alt: '', className: 'his-textarea-resizer' })),
    h(NativeAttributes, { input, attrs: { id: fieldId, 'aria-label': ariaLabel,
      maxlength: maxLength,
      'aria-invalid': status === 'error' || undefined,
      'aria-describedby': [describedBy, (tips || maxLength) && fieldId + '-tips'].filter(Boolean).join(' ') || undefined } }),
    (tips || maxLength) && h('div', { id: fieldId + '-tips', className: 'his-input-meta' },
      tips && h('p', { className: 'his-input-tips' }, tips),
      maxLength && h('span', { className: 'his-input-count' }, String(current).length + '/' + maxLength)));
});

export const InputGroup = forwardRef(function InputGroup({ separate = false, children, className = '', ...props }, ref) {
  return h('div', { ...props, ref, className: 'his-input-group ' + className, 'data-separate': separate, role: 'group' }, children);
});
