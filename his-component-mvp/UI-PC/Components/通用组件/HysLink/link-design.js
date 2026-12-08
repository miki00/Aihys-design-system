import { tokens } from '../../../../tokens.js';

export const linkDesign = {
  figmaNode: '69043:216869',
  states: ['default', 'hover', 'active', 'disabled'],
  geometry: {
    small: { fontSize: 12, lineHeight: 20, iconSize: 14, iconGap: 4, node: '69046:216999' },
    medium: { fontSize: 14, lineHeight: 22, iconSize: 16, iconGap: 8, node: '69046:217011' },
    large: { fontSize: 16, lineHeight: 24, iconSize: 18, iconGap: 12, node: '69046:217023' },
  },
  palettes: {
    primary: ['brand', 'brandHover', 'brandActive', 'brandDisabled'],
    default: ['ink', 'brandHover', 'brandActive', 'inkDisabled'],
    danger: ['buttonDanger', 'buttonDangerHover', 'buttonDangerActive', 'buttonDangerDisabled'],
    warning: ['inputWarning', 'linkWarningHover', 'linkWarningActive', 'linkWarningDisabled'],
    success: ['inputSuccess', 'linkSuccessHover', 'linkSuccessActive', 'linkSuccessDisabled'],
  },
  // Medium, text-only, no underline: default / hover / active / disabled.
  nodes: {
    primary: ['22709:33763', '22709:35669', '22709:36059', '22709:36447'],
    default: ['22709:33765', '22709:35671', '22709:36061', '22709:36449'],
    danger: ['22709:33767', '22709:35673', '22709:36063', '22709:36451'],
    warning: ['69051:218878', '69051:218876', '69051:218874', '69051:218872'],
    success: ['69051:219646', '69051:219644', '69051:219642', '69051:219640'],
  },
};

export function getLinkConfig({ theme = 'primary', size = 'medium' } = {}) {
  return { theme: Object.hasOwn(linkDesign.palettes, theme) ? theme : 'primary',
    size: Object.hasOwn(linkDesign.geometry, size) ? size : 'medium' };
}

export function getLinkStyle(options) {
  const { theme, size } = getLinkConfig(options);
  const { fontSize, lineHeight, iconSize, iconGap } = linkDesign.geometry[size];
  const colors = Object.fromEntries(linkDesign.states.map((state, index) =>
    ['--his-link-' + state, tokens[linkDesign.palettes[theme][index]]]));
  return { ...colors, '--his-link-font': fontSize + 'px', '--his-link-line': lineHeight + 'px',
    '--his-link-icon': iconSize + 'px', '--his-link-gap': iconGap + 'px',
    '--his-link-family': tokens.fontFamily, '--his-link-focus': tokens.brandActive };
}
