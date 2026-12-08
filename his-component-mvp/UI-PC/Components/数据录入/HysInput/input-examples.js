export const inputExamples = [
  { id: 'basic', title: '基础用法', examples: [
    { label: '默认输入框', placeholder: '请输入内容', node: '25406:43065' },
    { label: '已填写', defaultValue: '示例内容', node: '26871:84583' },
  ] },
  { id: 'disabled', title: '禁用状态', examples: [
    { label: '禁用输入框', placeholder: '当前不可编辑', disabled: true, node: '25406:43106' },
    { label: '禁用已填写', defaultValue: '示例内容', disabled: true, node: '25406:43106' },
  ] },
  { id: 'clearable', title: '可清空输入框', examples: [
    { label: '可清空内容', defaultValue: '点击右侧图标清空', clearable: true, node: '25412:43101' },
  ] },
  { id: 'icon', title: '带图标输入框', examples: [
    { label: '前置图标', placeholder: '请输入用户名', prefixIcon: 'user', node: '25406:43116' },
    { label: '图标与清空', defaultValue: '示例用户', prefixIcon: 'user', clearable: true, node: '25412:43119' },
  ] },
  { id: 'password', title: '密码输入框', examples: [
    { label: '密码输入', placeholder: '请输入密码', type: 'password', prefixIcon: 'lock', node: '27143:84489' },
    { label: '密码显隐', defaultValue: 'Demo1234', type: 'password', prefixIcon: 'lock', node: '27143:84489' },
  ] },
  { id: 'group', title: '组合输入框', examples: [
    { label: '分隔组合', kind: 'group', separate: true, fields: ['区号', '电话号码'], node: '27023:85134' },
  ] },
  { id: 'textarea', title: '多行文本框', examples: [
    { label: '多行输入', kind: 'textarea', placeholder: '请输入内容', node: '26786:74741' },
    { label: '字数限制', kind: 'textarea', placeholder: '最多输入 150 字', maxLength: 150, node: '26786:74749' },
    { label: '自动高度', kind: 'textarea', placeholder: '输入多行内容，高度自动调整', autosize: true, node: '26786:74748' },
  ] },
  { id: 'borderless', title: '无边框输入框', examples: [
    { label: '无边框', placeholder: '请输入内容', borderless: true, node: '97918:157376' },
  ] },
  { id: 'status', title: '提示与主题状态', examples: [
    { label: '默认提示', placeholder: '请输入内容', tips: '额外提示语，文字过多时随输入框宽度折行。', node: '27023:84659' },
    { label: '成功', defaultValue: '示例内容', status: 'success', tips: '内容已填写。', node: '27023:84660' },
    { label: '警告', defaultValue: '示例内容', status: 'warning', tips: '请核对输入内容。', node: '27023:84661' },
    { label: '错误', defaultValue: '示例内容', status: 'error', tips: '格式不符合要求，请修改。', node: '27023:84662' },
  ] },
  { id: 'size', title: '不同尺寸', examples: [
    { label: '大尺寸 · 40 px', placeholder: '大尺寸输入框', size: 'large', node: '25406:43066' },
    { label: '中尺寸 · 32 px', placeholder: '中尺寸输入框', node: '25406:43065' },
    { label: '小尺寸 · 24 px', placeholder: '小尺寸输入框', size: 'small', node: '25406:43069' },
  ] },
];
