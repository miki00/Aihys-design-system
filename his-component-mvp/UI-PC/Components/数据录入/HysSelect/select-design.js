import { tokens } from '../../../../tokens.js';

export const selectDesign = {
  figmaNode: '30450:105768',
  geometry: {
    small: { width: 240, height: 24, fontSize: 12, lineHeight: 20, iconSize: 14, padding: 8, menuPadding: 4, optionHeight: 22, node: '30887:112873' },
    medium: { width: 280, height: 32, fontSize: 14, lineHeight: 22, iconSize: 16, padding: 8, menuPadding: 6, optionHeight: 28, node: '30890:112229' },
    large: { width: 320, height: 40, fontSize: 16, lineHeight: 24, iconSize: 18, padding: 12, menuPadding: 8, optionHeight: 36, node: '30890:112294' },
  },
  states: { default: '30477:106258', filled: '30601:106922', hover: '30510:106338', open: '30829:112821', disabled: '30521:106436' },
  optionStates: { default: '30818:108972', hover: '30818:108975', active: '30818:108978', selected: '30829:115242', disabled: '30818:108981' },
};

export function getSelectStyle(size = 'medium') {
  const geometry = selectDesign.geometry[size] || selectDesign.geometry.medium;
  const theme = Object.fromEntries(Object.entries(tokens).map(([key, value]) =>
    ['--his-' + key, typeof value === 'number' ? value + 'px' : value]));
  const dimensions = Object.fromEntries(Object.entries(geometry).filter(([, value]) => typeof value === 'number')
    .map(([key, value]) => ['--his-select-' + key, value + 'px']));
  return { ...theme, ...dimensions,
    '--td-brand-color': tokens.brand, '--td-brand-color-hover': tokens.brandHover,
    '--td-brand-color-active': tokens.brandActive, '--td-brand-color-light': tokens.brandLight,
    '--td-text-color-primary': tokens.ink, '--td-text-color-placeholder': tokens.placeholder,
    '--td-text-color-disabled': tokens.inkDisabled, '--td-border-level-2-color': tokens.border,
    '--td-border-level-1-color': tokens.buttonNeutral, '--td-bg-color-container': tokens.surface,
    '--td-bg-color-container-hover': tokens.buttonSurfaceHover, '--td-bg-color-container-active': tokens.buttonNeutral,
    '--td-bg-color-container-disabled': tokens.disabledSurface, '--td-bg-color-specialcomponent': tokens.surface,
    '--td-radius-default': '6px', '--td-radius-medium': '8px',
  };
}

export function flattenSelectOptions(options = []) {
  return options.flatMap((option, groupIndex) => Array.isArray(option.children) ?
    option.children.map((child, index) => ({ ...child, dividerBefore: groupIndex > 0 && index === 0 && option.divider !== false })) : [option]);
}
