import { createElement } from 'react';
import { tokens } from '../../../../tokens.js';

const calendar = new URL('./assets/calendar.svg', import.meta.url).href;
const activeCalendar = new URL('./assets/calendar-active.svg', import.meta.url).href;
const disabledCalendar = new URL('./assets/calendar-disabled.svg', import.meta.url).href;
const calendars = {
  small: [new URL('./assets/calendar-small-idle.svg', import.meta.url).href, new URL('./assets/calendar-small.svg', import.meta.url).href],
  medium: [calendar, activeCalendar],
  large: [new URL('./assets/calendar-large-idle.svg', import.meta.url).href, new URL('./assets/calendar-large.svg', import.meta.url).href],
};
const down = new URL('./assets/down.svg', import.meta.url).href;
const up = new URL('./assets/up.svg', import.meta.url).href;

function image(src, className = '', props = {}) {
  return createElement('img', { ...props, src, alt: '', 'aria-hidden': true, className: ('his-date-glyph ' + className).trim() });
}

function icon(src) {
  return function DateIcon({ className, size: _size, ...props }) {
    return image(src, className, props);
  };
}

export function dateCalendar(size, open, disabled) {
  const source = calendars[size] ?? calendars.medium;
  return image(disabled && size === 'medium' ? disabledCalendar : source[Number(open)], 'his-date-calendar-icon');
}

export const dateChevron = (open) => image(open ? up : down);

export const dateIcons = {
  ChevronDownIcon: icon(down),
  ChevronUpIcon: icon(up),
  ChevronLeftIcon: icon(new URL('./assets/previous.svg', import.meta.url).href),
  ChevronRightIcon: icon(new URL('./assets/next.svg', import.meta.url).href),
  CloseIcon: icon(new URL('./assets/tag-close.svg', import.meta.url).href),
};

export const dateTheme = {
  '--td-brand-color': tokens.brand,
  '--td-brand-color-hover': tokens.brandHover,
  '--td-brand-color-active': tokens.brandActive,
  '--td-brand-color-light': tokens.brandLight,
  '--td-brand-color-focus': tokens.inputFocus,
  '--td-text-color-primary': tokens.ink,
  '--td-text-color-secondary': tokens.secondary,
  '--td-text-color-placeholder': tokens.placeholder,
  '--td-text-color-disabled': tokens.inkDisabled,
  '--td-border-level-2-color': tokens.border,
  '--td-component-stroke': tokens.buttonNeutral,
  '--td-bg-color-container': tokens.surface,
  '--td-bg-color-container-disabled': tokens.disabledSurface,
  '--td-radius-default': tokens.radius + 'px',
  '--td-radius-medium': tokens.popupRadius + 'px',
  '--td-comp-size-m': tokens.controlHeight + 'px',
  '--td-font-body-medium': tokens.fontSize + 'px/' + tokens.lineHeight + 'px ' + tokens.fontFamily,
};
