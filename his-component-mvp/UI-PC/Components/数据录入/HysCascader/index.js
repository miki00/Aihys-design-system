import { createElement as h, useEffect, useRef } from 'react';
import { Cascader as TDesignCascader } from 'tdesign-react';

export const Cascader = function Cascader({
  options, value, defaultValue, onChange, multiple = false, disabled = false,
  size = 'medium', clearable = true, filterable = false, placeholder = '请选择内容',
  'aria-label': ariaLabel, 'aria-labelledby': labelledBy, prefixIcon,
}) {
  const field = useRef(null);

  useEffect(() => {
    // TDesign Input spreads inputProps onto its wrapper, so label the native field.
    const input = field.current?.querySelector('input:not([type="hidden"])');
    if (!input) return;
    for (const [attribute, label] of [['aria-label', ariaLabel], ['aria-labelledby', labelledBy]]) {
      if (label) input.setAttribute(attribute, label);
      else input.removeAttribute(attribute);
    }
  }, [ariaLabel, labelledBy, multiple]);

  return h('div', { ref: field }, h(TDesignCascader, {
    options, onChange, multiple, disabled, size, clearable, filterable, placeholder, label: prefixIcon,
    ...(value === undefined ? { defaultValue: defaultValue ?? (multiple ? [] : '') } : { value }),
    showAllLevels: !multiple,
    className: 'his-cascader',
    popupProps: { overlayClassName: 'his-cascader-popup his-cascader-popup-' + size },
  }));
};
