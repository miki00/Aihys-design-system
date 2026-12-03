import { getButtonConfig } from './button-design.js';

function example(label, options, flags = {}) {
  return { label, button: getButtonConfig(options), ...flags };
}

export const buttonLoadingDemoDuration = 1200;

export const buttonExamples = [
  {
    id: 'basic',
    title: '基础用法',
    examples: [
      example('默认按钮', { theme: 'default' }),
      example('主要按钮', { theme: 'primary' }),
      example('危险按钮', { theme: 'danger' }),
      example('描边按钮', { variant: 'outline' }),
      example('虚线按钮', { variant: 'dash' }),
    ],
  },
  {
    id: 'disabled',
    title: '禁用状态',
    examples: [
      example('默认按钮', { theme: 'default' }, { disabled: true }),
      example('主要按钮', { theme: 'primary' }, { disabled: true }),
      example('危险按钮', { theme: 'danger' }, { disabled: true }),
    ],
  },
  {
    id: 'text',
    title: '文字按钮',
    examples: [
      example('查看详情', { variant: 'text', theme: 'primary' }),
      example('取消', { variant: 'text', theme: 'default' }),
      example('删除', { variant: 'text', theme: 'danger' }),
      example('禁用文字按钮', { variant: 'text' }, { disabled: true }),
    ],
  },
  {
    id: 'icon',
    title: '图标按钮',
    examples: [
      example('下载', { iconPosition: 'prefix' }),
      example('展开', { variant: 'outline', iconPosition: 'suffix' }),
      example('搜索', { shape: 'square', iconPosition: 'only' }),
    ],
  },
  {
    id: 'loading',
    title: '加载中',
    examples: [
      example('加载中', undefined, { loading: true }),
      example('点击加载', { variant: 'outline' }, { demoLoad: true }),
    ],
  },
  {
    id: 'size',
    title: '不同尺寸',
    examples: [
      example('大尺寸 · 40px', { size: 'large' }),
      example('中尺寸 · 32px', { size: 'medium' }),
      example('小尺寸 · 24px', { size: 'small' }),
    ],
  },
];
