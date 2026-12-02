import { createElement, forwardRef } from 'react';
import { Button as AntButton, ConfigProvider } from 'antd';
import { tokens } from '../../../../tokens.js';
import { getButtonConfig, getButtonStyle } from './button-design.js';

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
