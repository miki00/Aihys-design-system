function switchPair(name, options = {}) {
  return [false, true].map((defaultChecked) => ({
    ...options,
    defaultChecked,
    name: name + (defaultChecked ? '（初始开启）' : '（初始关闭）'),
  }));
}

export const switchExamples = [
  { id: 'basic', title: '基础开关', examples: switchPair('消息提醒') },
  { id: 'disabled', title: '禁用状态', examples: switchPair('自动提醒', { disabled: true }) },
  { id: 'text', title: '带文字开关', examples: switchPair('文字提醒', { label: 'text' }) },
  { id: 'icon', title: '带图标开关', examples: switchPair('图标提醒', { label: 'icon' }) },
  { id: 'loading', title: '加载状态', examples: switchPair('同步设置', { loading: true }) },
  { id: 'size', title: '不同尺寸', examples: [
    ...switchPair('小尺寸开关', { size: 'small' }),
    ...switchPair('中尺寸开关', { size: 'medium' }),
    ...switchPair('大尺寸开关', { size: 'large' }),
  ] },
];
