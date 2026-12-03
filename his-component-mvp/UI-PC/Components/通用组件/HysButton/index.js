import { createElement, forwardRef } from 'react';
import { Button as TDesignButton, ConfigProvider } from 'tdesign-react';
import { getButtonConfig, getButtonStyle } from './button-design.js';

const buttonConfig = { animation: { include: [], exclude: ['ripple'] } };
const variants = { base: 'base', outline: 'outline', ghost: 'outline', dash: 'dashed', text: 'text' };

export const Button = forwardRef(function Button({
  children, disabled, loading = false, htmlType = 'button', onClick, variant, theme, size, shape,
  icon, iconPosition = 'prefix', 'aria-label': ariaLabel,
  'aria-haspopup': hasPopup, 'aria-expanded': expanded, 'aria-current': current,
}, ref) {
  const config = getButtonConfig({ variant, theme, size, shape, iconPosition: icon ? iconPosition : 'none' });
  const position = config.iconPosition;
  const glyph = loading
    ? createElement('span', { className: 'his-button-icon his-button-spinner', 'aria-hidden': true })
    : position !== 'none' && createElement('span', { className: 'his-button-icon', 'aria-hidden': true }, icon);
  const label = position !== 'only' && createElement('span', { className: 'his-button-label' }, children);
  const suffix = !loading && position === 'suffix';
  const handleClick = loading ? (event) => {
    event.preventDefault();
    event.stopPropagation();
  } : onClick;

  return createElement(ConfigProvider, { globalConfig: buttonConfig, notSet: true },
    createElement(TDesignButton, {
      ref, tag: 'button', disabled, type: loading ? 'button' : htmlType, onClick: handleClick,
      'aria-label': ariaLabel, 'aria-haspopup': hasPopup, 'aria-expanded': expanded, 'aria-current': current,
      'aria-busy': loading || undefined, 'aria-disabled': loading || undefined,
      variant: variants[config.variant], theme: config.theme === 'text' ? 'default' : config.theme,
      ghost: config.variant === 'ghost', size: config.size, shape: config.shape,
      className: 'his-button', style: getButtonStyle(config),
      icon: suffix ? undefined : glyph, suffix: suffix ? glyph : undefined,
      'data-his-variant': config.variant, 'data-his-theme': config.theme,
      'data-his-shape': config.shape, 'data-his-size': config.size,
    }, label));
});
