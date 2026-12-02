import { createElement, forwardRef } from 'react';
import { Button as AntButton, ConfigProvider, DatePicker as AntDatePicker } from 'antd';
import zhCNModule from 'antd/lib/locale/zh_CN.js';
import enUSModule from 'antd/lib/locale/en_US.js';
import 'dayjs/locale/zh-cn.js';
import { tokens } from './tokens.js';
import { getButtonConfig, getButtonStyle } from './button-design.js';

const zhCN = zhCNModule.default ?? zhCNModule;
const enUS = enUSModule.default ?? enUSModule;
const dateLocale = {
  'zh-CN': { ...zhCN.DatePicker, lang: { ...zhCN.DatePicker.lang, shortWeekDays: ['日', '一', '二', '三', '四', '五', '六'] } },
  'en-US': enUS.DatePicker,
};

const typography = {
  fontFamily: tokens.fontFamily,
  fontSize: tokens.fontSize,
  lineHeight: tokens.lineHeight / tokens.fontSize,
};
const buttonTheme = {
  components: { Button: {
    ...typography,
    colorPrimary: tokens.brand,
    colorPrimaryHover: tokens.brandHover,
    colorPrimaryActive: tokens.brandActive,
    primaryColor: tokens.inkInverse,
    primaryShadow: 'none',
    colorBgContainerDisabled: tokens.brandDisabled,
    borderColorDisabled: tokens.brandDisabled,
    colorTextDisabled: tokens.inkInverse,
    controlHeight: tokens.controlHeight,
    borderRadius: tokens.radius,
    fontWeight: 400,
    contentFontSize: tokens.fontSize,
    contentLineHeight: tokens.lineHeight / tokens.fontSize,
    paddingInline: tokens.buttonPaddingInline - 1,
  } },
};
const dateTheme = {
  components: { DatePicker: {
    ...typography,
    colorPrimary: tokens.brand,
    colorPrimaryHover: tokens.brand,
    colorPrimaryBorder: tokens.brand,
    colorPrimaryText: tokens.brand,
    colorText: tokens.ink,
    colorTextPlaceholder: tokens.placeholder,
    colorTextDisabled: tokens.inkDisabled,
    colorBorder: tokens.border,
    colorBgContainer: tokens.surface,
    colorBgContainerDisabled: tokens.disabledSurface,
    controlHeight: tokens.controlHeight,
    borderRadius: tokens.radius,
    borderRadiusLG: tokens.popupRadius,
    activeBorderColor: tokens.brand,
    hoverBorderColor: tokens.brand,
    cellHeight: 30,
    cellWidth: 36,
    textHeight: tokens.daySize,
    cellHoverBg: 'transparent',
  } },
};

export const Button = forwardRef(function Button({
  children, disabled, htmlType = 'button', onClick, variant, theme, size, shape,
  icon, iconPosition = 'prefix', 'aria-label': ariaLabel,
}, ref) {
  const config = getButtonConfig({ variant, theme, size, shape, iconPosition: icon ? iconPosition : 'none' });
  const position = config.iconPosition;
  const glyph = position !== 'none' && createElement('span', { className: 'his-button-icon', 'aria-hidden': true }, icon);
  const label = position !== 'only' && createElement('span', { className: 'his-button-label' }, children);
  const primary = config.variant === 'base' && config.theme === 'primary';
  return createElement(ConfigProvider, { theme: buttonTheme, wave: { disabled: true } },
    createElement(AntButton, {
      ref, disabled, htmlType, onClick, 'aria-label': ariaLabel, autoInsertSpace: false,
      type: primary ? 'primary' : 'default', size: 'middle',
      className: 'his-button', style: getButtonStyle(config),
      'data-his-variant': config.variant, 'data-his-theme': config.theme,
      'data-his-shape': config.shape, 'data-his-size': config.size,
    }, position === 'suffix' ? label : glyph, position === 'suffix' ? glyph : label));
});

export const DatePicker = forwardRef(function DatePicker({
  locale = 'zh-CN', id, 'aria-label': ariaLabel, value, defaultValue, defaultPickerValue, onChange,
  disabled, disabledDate, allowClear = true, placeholder, open, onOpenChange,
}, ref) {
  const localeConfig = dateLocale[locale] ?? dateLocale['zh-CN'];
  return createElement(ConfigProvider, { theme: dateTheme }, createElement(AntDatePicker, {
    ref, id, 'aria-label': ariaLabel, value, defaultValue, defaultPickerValue, onChange,
    disabled, disabledDate, allowClear, placeholder, open, onOpenChange,
    locale: localeConfig, format: 'YYYY-MM-DD', picker: 'date', showToday: false, size: 'middle',
    className: 'his-date-input', popupClassName: 'his-date-popup',
  }));
});
