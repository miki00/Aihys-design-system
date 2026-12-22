import { createElement, forwardRef, useCallback, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import dayjs from 'dayjs';
import { ConfigProvider, DatePicker as TDesignDatePicker } from 'tdesign-react';
import enUSModule from 'tdesign-react/cjs/locale/en_US.js';
import { dateCalendar, dateIcons, dateTheme } from './UI-PC/Components/数据录入/HysDatePicker/date-appearance.js';
import { connectDateGrid, focusDateGrid } from './UI-PC/Components/数据录入/HysDatePicker/date-grid.js';

export { Button } from './UI-PC/Components/通用组件/HysButton/index.js';

const dateFormat = 'YYYY-MM-DD';
let nextDateCalendar = 0;
const useClientLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const enUS = enUSModule.default || enUSModule;
const dateLocales = {
  'zh-CN': { firstDayOfWeek: 1, placeholder: '请选择日期' },
  'en-US': { firstDayOfWeek: 7, placeholder: 'Select date', globalConfig: enUS },
};
export const DatePicker = forwardRef(function DatePicker({
  locale = 'zh-CN', id, 'aria-label': ariaLabel, value, defaultValue, defaultPickerValue, onChange,
  disabled, disabledDate, allowClear = true, placeholder, open, onOpenChange, size = 'medium',
}, ref) {
  const root = useRef(null);
  const focusOnOpen = useRef(false);
  const [calendarClass] = useState(() => 'his-date-calendar-' + ++nextDateCalendar);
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

  const changeOpen = useCallback((next) => {
    if (next === requestedOpen || (disabled && next)) return;
    if (open === undefined) setOpened(next);
    if (onOpenChange) onOpenChange(next);
  }, [disabled, onOpenChange, open, requestedOpen]);

  useClientLayoutEffect(() => {
    if (!visible) return;
    let disconnect;
    function focusInput() {
      root.current?.querySelector('input')?.focus();
    }
    function attachGrid() {
      const panel = document.querySelector('.' + calendarClass);
      if (!panel?.querySelector('table')) return;
      observer.disconnect();
      disconnect = connectDateGrid(panel, () => {
        changeOpen(false);
        focusInput();
      }, focusInput);
      if (focusOnOpen.current) focusDateGrid(panel);
      focusOnOpen.current = false;
    }
    const observer = new MutationObserver(attachGrid);
    attachGrid();
    if (!disconnect) observer.observe(document.body, { subtree: true, childList: true });
    return () => {
      observer.disconnect();
      disconnect?.();
    };
  }, [calendarClass, changeOpen, visible]);

  function changeDate(next) {
    const date = next === '' || next == null ? null : dayjs(next);
    if (date && (!date.isValid() || (disabledDate && disabledDate(date)))) return;
    if (!controlled) setSelected(date);
    if (onChange) onChange(date, date ? date.format(dateFormat) : '');
  }

  function onKeydown(_value, { e }) {
    if (e.key === 'Escape' && visible) changeOpen(false);
    if (e.key !== 'ArrowDown' || disabled) return;
    e.preventDefault();
    if (visible) focusDateGrid(document.querySelector('.' + calendarClass));
    else {
      focusOnOpen.current = true;
      changeOpen(true);
    }
  }

  return createElement(ConfigProvider, { globalConfig: { ...language.globalConfig, icon: dateIcons }, notSet: true },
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
      className: 'his-date-input his-date-input--' + size,
      size,
      suffixIcon: dateCalendar(size, visible, disabled),
      style: dateTheme,
      popupProps: {
        overlayClassName: 'his-date-popup ' + calendarClass,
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
export { Tabs } from './UI-PC/Components/导航组件/HysTabs/index.js';
export { Select } from './UI-PC/Components/数据录入/HysSelect/index.js';

export { Table } from './UI-PC/Components/数据展示/HysTable/index.js';
export { Collapse } from './UI-PC/Components/交互反馈/HysCollapse/index.jsx';
