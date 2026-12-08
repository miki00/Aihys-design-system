import { createElement, forwardRef, useCallback, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import dayjs from 'dayjs';
import { ConfigProvider, DatePicker as TDesignDatePicker } from 'tdesign-react';
import enUSModule from 'tdesign-react/cjs/locale/en_US.js';
import { tokens } from './tokens.js';

export { Button } from './UI-PC/Components/通用组件/HysButton/index.js';

const dateFormat = 'YYYY-MM-DD';
const useClientLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const enUS = enUSModule.default || enUSModule;
const dateLocales = {
  'zh-CN': { firstDayOfWeek: 1, placeholder: '请选择日期' },
  'en-US': { firstDayOfWeek: 7, placeholder: 'Select date', globalConfig: enUS },
};
const dateTheme = {
  '--td-brand-color': tokens.brand,
  '--td-brand-color-hover': tokens.brandHover,
  '--td-brand-color-active': tokens.brandActive,
  '--td-brand-color-light': tokens.brandLight,
  '--td-text-color-primary': tokens.ink,
  '--td-text-color-secondary': tokens.secondary,
  '--td-text-color-placeholder': tokens.placeholder,
  '--td-text-color-disabled': tokens.inkDisabled,
  '--td-border-level-2-color': tokens.border,
  '--td-bg-color-container': tokens.surface,
  '--td-bg-color-container-disabled': tokens.disabledSurface,
  '--td-radius-default': tokens.radius + 'px',
  '--td-radius-medium': tokens.popupRadius + 'px',
  '--td-comp-size-m': tokens.controlHeight + 'px',
  '--td-font-body-medium': tokens.fontSize + 'px/' + tokens.lineHeight + 'px ' + tokens.fontFamily,
};

export const DatePicker = forwardRef(function DatePicker({
  locale = 'zh-CN', id, 'aria-label': ariaLabel, value, defaultValue, defaultPickerValue, onChange,
  disabled, disabledDate, allowClear = true, placeholder, open, onOpenChange,
}, ref) {
  const root = useRef(null);
  const [selected, setSelected] = useState(() => defaultValue || null);
  const [opened, setOpened] = useState(false);
  const [initialPanelDate, clearInitialPanelDate] = useState(() => (
    typeof window !== 'undefined' && open && defaultPickerValue ? defaultPickerValue : null
  ));
  const controlled = value !== undefined;
  const dateValue = controlled ? value : selected;
  const requestedOpen = open === undefined ? opened : open;
  const visible = !disabled && requestedOpen;
  const language = dateLocales[locale] || dateLocales['zh-CN'];
  const pickerValue = dateValue || initialPanelDate;

  // A picker opened via popupProps.visible does not run TDesign's trigger handler.
  // Seed its initial panel month before paint, then clear the seed on an empty field.
  useClientLayoutEffect(() => {
    if (initialPanelDate) clearInitialPanelDate(null);
  }, [initialPanelDate]);
  useEffect(() => {
    if (disabled && open === undefined) setOpened(false);
  }, [disabled, open]);

  // TDesign's picker ref is a wrapper and its Input forwards attributes to that wrapper.
  // Keep the HIS field label and focus methods on the native input.
  const attachRoot = useCallback((element) => {
    root.current = element;
    const input = element && element.querySelector('input');
    if (!input) return;
    if (id) input.setAttribute('id', id);
    else input.removeAttribute('id');
    if (ariaLabel) input.setAttribute('aria-label', ariaLabel);
    else input.removeAttribute('aria-label');
  }, [id, ariaLabel]);
  useImperativeHandle(ref, () => ({
    focus() {
      const input = root.current && root.current.querySelector('input');
      if (input) input.focus();
    },
    blur() {
      const input = root.current && root.current.querySelector('input');
      if (input) input.blur();
    },
  }), []);

  function changeOpen(next) {
    if (next === requestedOpen || (disabled && next)) return;
    if (open === undefined) setOpened(next);
    if (onOpenChange) onOpenChange(next);
  }

  function changeDate(next) {
    const date = next === '' || next == null ? null : dayjs(next);
    if (date && (!date.isValid() || (disabledDate && disabledDate(date)))) return;
    if (!controlled) setSelected(date);
    if (onChange) onChange(date, date ? date.format(dateFormat) : '');
  }

  function onKeydown(_value, { e }) {
    if (e.key === 'Escape' && visible) changeOpen(false);
    if (e.key === 'ArrowDown' && !visible) {
      e.preventDefault();
      changeOpen(true);
    }
  }

  return createElement(ConfigProvider, { globalConfig: language.globalConfig, notSet: true },
    createElement(TDesignDatePicker, {
      ref: attachRoot,
      mode: 'date',
      format: dateFormat,
      valueType: dateFormat,
      value: pickerValue ? pickerValue.format(dateFormat) : '',
      panelActiveDate: defaultPickerValue && {
        year: defaultPickerValue.year(), month: defaultPickerValue.month() + 1,
      },
      firstDayOfWeek: language.firstDayOfWeek,
      onChange: changeDate,
      disabled,
      disableDate: disabledDate && ((date) => disabledDate(dayjs(date))),
      placeholder: placeholder == null ? language.placeholder : placeholder,
      clearable: allowClear,
      allowInput: true,
      inputProps: { onKeydown },
      className: 'his-date-input',
      style: dateTheme,
      popupProps: {
        overlayClassName: 'his-date-popup',
        overlayStyle: dateTheme,
        visible,
        onVisibleChange: changeOpen,
      },
    }));
});

export { Switch } from './UI-PC/Components/数据录入/HysSwitch/index.js';
export { Dropdown } from './UI-PC/Components/导航组件/HysDropdown/index.js';
export { Pagination } from './UI-PC/Components/导航组件/HysPagination/index.js';
export { Cascader } from './UI-PC/Components/数据录入/HysCascader/index.js';

export { Input, InputGroup, Textarea } from './UI-PC/Components/数据录入/HysInput/index.js';
export { Link } from './UI-PC/Components/通用组件/HysLink/index.js';
export { Select } from './UI-PC/Components/数据录入/HysSelect/index.js';
