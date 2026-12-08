import { createElement, forwardRef, useState } from 'react';
import { Switch as TDesignSwitch } from 'tdesign-react';
import { tokens } from '../../../../tokens.js';

const switchTheme = {
  '--his-brand': tokens.brand,
  '--his-brandActive': tokens.brandActive,
  '--his-brandDisabled': tokens.brandDisabled,
  '--his-border': tokens.border,
  '--his-disabledSurface': tokens.disabledSurface,
  '--his-buttonSurfaceHover': tokens.buttonSurfaceHover,
  '--his-inkInverse': tokens.inkInverse,
  '--his-fontFamily': tokens.fontFamily,
};

export const Switch = forwardRef(function Switch({
  checked, defaultChecked = false, onChange, disabled = false, loading = false,
  size = 'medium', label = 'none', id, 'aria-label': ariaLabel, 'aria-labelledby': labelledBy,
}, ref) {
  const [uncontrolledChecked, setChecked] = useState(defaultChecked);
  const isChecked = checked ?? uncontrolledChecked;

  function change(next) {
    if (disabled || loading) return;
    if (checked === undefined) setChecked(next);
    onChange?.(next);
  }

  return createElement(TDesignSwitch, {
    ref, id, size, disabled, loading, value: isChecked, onChange: change,
    className: 'his-switch', style: switchTheme,
    'data-size': size, 'data-label': label,
    'aria-checked': isChecked, 'aria-busy': loading || undefined,
    'aria-label': ariaLabel, 'aria-labelledby': labelledBy,
  });
});
