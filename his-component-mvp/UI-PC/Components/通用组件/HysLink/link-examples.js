export const linkExamples = [
  { id: 'basic', title: '基础文字链接', examples: [
    { label: '主要链接', node: '69051:220386' },
    { label: '默认链接', theme: 'default', node: '69051:220388' },
  ] },
  { id: 'underline', title: '下划线文字链接', examples: [
    { label: '主要链接', underline: true, node: '69051:220392' },
    { label: '默认链接', theme: 'default', underline: true, node: '69051:220393' },
  ] },
  { id: 'prefix', title: '前置图标链接', examples: [
    { label: '跳转链接', prefixIcon: 'link', node: '69051:220399' },
    { label: '跳转链接', theme: 'default', prefixIcon: 'link', node: '69051:220400' },
  ] },
  { id: 'suffix', title: '后置图标链接', examples: [
    { label: '跳转链接', suffixIcon: 'jump', node: '69051:220416' },
    { label: '跳转链接', theme: 'default', suffixIcon: 'jump', node: '69051:220417' },
  ] },
  { id: 'theme', title: '不同主题', examples: [
    { label: '主要链接', node: '22709:33763' },
    { label: '默认链接', theme: 'default', node: '22709:33765' },
    { label: '危险链接', theme: 'danger', node: '22709:33767' },
    { label: '警告链接', theme: 'warning', node: '69051:218878' },
    { label: '成功链接', theme: 'success', node: '69051:219646' },
  ] },
  { id: 'disabled', title: '禁用状态', examples: [
    { label: '主要链接', disabled: true, node: '22709:36447' },
    { label: '默认链接', theme: 'default', disabled: true, node: '22709:36449' },
    { label: '危险链接', theme: 'danger', disabled: true, node: '22709:36451' },
    { label: '警告链接', theme: 'warning', disabled: true, node: '69051:218872' },
    { label: '成功链接', theme: 'success', disabled: true, node: '69051:219640' },
  ] },
  { id: 'size', title: '不同尺寸', examples: [
    { label: '跳转链接', size: 'large', suffixIcon: 'jump', caption: '大尺寸 · 16 / 24 px', node: '22709:34268' },
    { label: '跳转链接', suffixIcon: 'jump', caption: '中尺寸 · 14 / 22 px', node: '22709:34157' },
    { label: '跳转链接', size: 'small', suffixIcon: 'jump', caption: '小尺寸 · 12 / 20 px', node: '22709:34046' },
  ] },
];
