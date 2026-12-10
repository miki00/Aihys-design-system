export const dateSampleDay = '2026-12-15';

export const dateExamples = [
  { id: 'basic', title: '基础用法', examples: [
    { sampleLabel: '默认日期选择器' },
    { sampleLabel: '已填写 · 可清空', defaultValue: dateSampleDay },
  ] },
  { id: 'periods', title: '年、月、周选择', examples: [
    { sampleLabel: '年份选择器', mode: 'year' },
    { sampleLabel: '月份选择器', mode: 'month' },
    { sampleLabel: '周选择器', mode: 'week' },
  ] },
  { id: 'date-time', title: '日期时间选择', examples: [
    { sampleLabel: '日期时间选择器', enableTimePicker: true, defaultTime: '09:00:00' },
  ] },
  { id: 'ranges', title: '区间选择', examples: [
    { sampleLabel: '日期区间选择器', rangePicker: true },
    { sampleLabel: '日期时间区间选择器', rangePicker: true, enableTimePicker: true, defaultTime: ['09:00:00', '17:00:00'] },
  ] },
  { id: 'multiple', title: '多日期选择', examples: [
    { sampleLabel: '点选多个日期，点击标签可移除', multiple: true, defaultValue: ['2026-12-09', dateSampleDay] },
  ] },
  { id: 'calendar', title: '日历面板', examples: [
    { sampleLabel: '单日期面板 · 选择日期或切换年月', panel: true, defaultValue: dateSampleDay },
  ] },
  { id: 'status', title: '禁用与日期限制', examples: [
    { sampleLabel: '禁用输入框', disabled: true },
    { sampleLabel: '仅工作日可选', weekdayOnly: true },
  ] },
  { id: 'size', title: '不同尺寸', examples: [
    { sampleLabel: '小尺寸 · 24 px', size: 'small', defaultValue: dateSampleDay },
    { sampleLabel: '中尺寸 · 32 px', size: 'medium', defaultValue: dateSampleDay },
    { sampleLabel: '大尺寸 · 40 px', size: 'large', defaultValue: dateSampleDay },
  ] },
  { id: 'locale', title: '本地化', examples: [
    { sampleLabel: '简体中文 · 周一开头', locale: 'zh-CN' },
    { sampleLabel: 'English · Sunday first', locale: 'en-US' },
  ] },
];

export function dateExampleCode({ examples }) {
  const components = new Set();
  const vendorComponents = new Set();
  let needsDayjs = false;
  const lines = examples.map(({ sampleLabel, rangePicker, panel, mode, multiple, enableTimePicker, weekdayOnly, defaultValue, ...props }) => {
    const vendor = panel || mode || multiple || rangePicker || enableTimePicker;
    const name = panel ? 'DatePickerPanel' : rangePicker ? 'DateRangePicker' : 'DatePicker';
    const tag = vendor && name === 'DatePicker' ? 'TDesignDatePicker' : name;
    (vendor ? vendorComponents : components).add(tag === name ? name : name + ' as ' + tag);
    const label = JSON.stringify(sampleLabel);
    const placeholder = rangePicker ? 'placeholder={["开始日期", "结束日期"]}' : 'placeholder=' + label;
    const attrs = panel ? [] : [vendor ? placeholder : 'aria-label=' + label];
    if (vendor) attrs.push('firstDayOfWeek={1}');
    if (mode) attrs.push('mode=' + JSON.stringify(mode));
    if (multiple) attrs.push('multiple');
    if (enableTimePicker) attrs.push('enableTimePicker', 'format="YYYY/MM/DD HH:mm:ss"');
    if (weekdayOnly) attrs.push('disabledDate={(date) => date.day() === 0 || date.day() === 6}');
    if (defaultValue) {
      needsDayjs ||= !vendor;
      attrs.push(!vendor ? 'defaultValue={dayjs(' + JSON.stringify(defaultValue) + ')}'
        : 'defaultValue=' + (Array.isArray(defaultValue) ? '{' + JSON.stringify(defaultValue) + '}' : JSON.stringify(defaultValue)));
    }
    for (const [key, value] of Object.entries(props)) {
      if (value === true) attrs.push(key);
      else if (typeof value === 'string') attrs.push(key + '=' + JSON.stringify(value));
      else attrs.push(key + '={' + JSON.stringify(value) + '}');
    }
    return '      <' + tag + ' ' + attrs.join(' ') + ' />';
  });
  const imports = [
    needsDayjs ? "import dayjs from 'dayjs';" : '',
    components.size ? "import { " + [...components].join(', ') + " } from '@aihys/his-ui';" : '',
    vendorComponents.size ? "import { " + [...vendorComponents].join(', ') + " } from 'tdesign-react';" : '',
    "import '@aihys/his-ui/styles.css';",
  ].filter(Boolean).join('\n');
  return imports + '\n\nexport function Example() {\n  return (\n    <>\n' + lines.join('\n') + '\n    </>\n  );\n}';
}
