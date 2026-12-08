import { createElement as h, forwardRef } from 'react';
import { Link as TDesignLink } from 'tdesign-react';
import { getLinkConfig, getLinkStyle } from './link-design.js';

const linkIcons = {
  small: { link: new URL('./assets/link-small.svg', import.meta.url).href, jump: new URL('./assets/jump-small.svg', import.meta.url).href },
  medium: { link: new URL('./assets/link-medium.svg', import.meta.url).href, jump: new URL('./assets/jump-medium.svg', import.meta.url).href },
  large: { link: new URL('./assets/link-large.svg', import.meta.url).href, jump: new URL('./assets/jump-large.svg', import.meta.url).href },
};

export const Link = forwardRef(function Link({
  children, href, target, rel, theme = 'primary', size = 'medium', underline = false, disabled = false,
  prefixIcon, suffixIcon, onClick, onAuxClick, tabIndex, className = '', style, ...props
}, ref) {
  const config = getLinkConfig({ theme, size });
  const icon = (value) => typeof value === 'string' && Object.hasOwn(linkIcons[config.size], value) ?
    h('span', { className: 'his-link-glyph', 'aria-hidden': true,
      style: { maskImage: 'url("' + linkIcons[config.size][value] + '")' } }) : value;
  const blocked = (event) => { event.preventDefault(); event.stopPropagation(); };
  const safeRel = target === '_blank' ? [...new Set((rel || '').split(/\s+/).filter(Boolean).concat('noopener', 'noreferrer'))].join(' ') : rel;
  return h(TDesignLink, {
    ...props, ref, href: disabled ? undefined : href, target, rel: safeRel,
    theme: config.theme, size: config.size, hover: 'color', underline: false, disabled,
    prefixIcon: icon(prefixIcon), suffixIcon: icon(suffixIcon),
    className: 'his-link ' + className, style: { ...getLinkStyle(config), ...style },
    'data-his-theme': config.theme, 'data-his-size': config.size,
    'data-his-underline': underline, 'aria-disabled': disabled || undefined,
    role: disabled || !href ? 'link' : undefined, tabIndex: disabled ? -1 : tabIndex,
    onClick: disabled ? blocked : onClick, onAuxClick: disabled ? blocked : onAuxClick,
  }, h('span', { className: 'his-link-label' }, children));
});
