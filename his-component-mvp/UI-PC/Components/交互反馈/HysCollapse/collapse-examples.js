const makeItems = (count, disabledIndex = -1) => Array.from({ length: count }, (_, index) => ({
  value: 'section-' + (index + 1),
  title: ['就诊基本信息', '诊断与处置', '医嘱与用药', '检查与检验', '费用明细', '护理记录', '过敏信息', '历史就诊'][index],
  content: '面板内容示例，可替换为业务数据。',
  ...(index === disabledIndex ? { disabled: true } : {}),
}));

export const collapseExamples = [
  { id: 'borderless', title: '无边框面板 · 图标位置', examples: [
    { sampleLabel: '图标位置', selector: 'placement', placement: 'left', borderless: true, items: makeItems(2) },
  ] },
  { id: 'bordered', title: '有边框面板 · 图标位置', examples: [
    { sampleLabel: '图标位置', selector: 'placement', placement: 'left', borderless: false, items: makeItems(2) },
  ] },
  { id: 'item-count', title: '面板数量', examples: [
    { sampleLabel: '面板数量', selector: 'count', placement: 'right', borderless: false, items: makeItems(8) },
  ] },
  { id: 'accordion', title: '单开与多开', examples: [
    { sampleLabel: '单开模式', placement: 'right', accordion: true, items: makeItems(4) },
    { sampleLabel: '多开模式', placement: 'right', borderless: true, items: makeItems(4) },
  ] },
  { id: 'disabled', title: '禁用面板', examples: [
    { sampleLabel: '单项禁用', placement: 'right', items: makeItems(4, 3) },
    { sampleLabel: '全部禁用', placement: 'left', borderless: true, disabled: true, items: makeItems(2) },
  ] },
];
