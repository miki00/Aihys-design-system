export const selectOptions = [
  { label: '内科', value: 'internal' }, { label: '外科', value: 'surgery' },
  { label: '儿科', value: 'pediatrics' }, { label: '皮肤科', value: 'dermatology' },
  { label: '眼科', value: 'ophthalmology' },
];
export const selectGroupedOptions = [
  { group: '常用科室', children: [{ label: '停用科室', value: 'unavailable', disabled: true }, ...selectOptions.slice(0, 2)] },
  { group: '专科科室', children: selectOptions.slice(2) },
];
export const selectExamples = [
  { id: 'basic', title: '单选选择器', examples: [
    { label: '基础单选', node: '30477:106258' },
    { label: '已选择', defaultValue: 'surgery', node: '30601:106922' },
  ] },
  { id: 'multiple', title: '多选选择器', examples: [
    { label: '基础多选', multiple: true, node: '30661:107725' },
    { label: '已选标签', multiple: true, defaultValue: ['internal', 'surgery'], node: '30661:107773' },
  ] },
  { id: 'group', title: '分割线分组选择器', examples: [
    { label: '分组与禁用选项', options: selectGroupedOptions, defaultValue: 'surgery', node: '30867:112340' },
  ] },
  { id: 'search', title: '可搜索选择器', examples: [
    { label: '搜索科室', filterable: true, placeholder: '输入科室名称搜索', node: '30477:106258' },
  ] },
  { id: 'clearable', title: '可清空选择器', examples: [
    { label: '清空单选', clearable: true, defaultValue: 'pediatrics', node: '30601:106922' },
    { label: '清空多选', clearable: true, multiple: true, defaultValue: ['internal', 'surgery'], node: '30661:107773' },
  ] },
  { id: 'prefix', title: '前置图标', examples: [
    { label: '前置图标选择器', prefixIcon: 'user', node: '30503:106271' },
  ] },
  { id: 'disabled', title: '禁用状态', examples: [
    { label: '禁用单选', disabled: true, node: '30521:106436' },
    { label: '禁用已选', disabled: true, defaultValue: 'surgery', node: '30601:106928' },
    { label: '禁用多选', disabled: true, multiple: true, defaultValue: ['internal', 'surgery'], node: '30661:107779' },
  ] },
  { id: 'size', title: '不同尺寸', examples: [
    { label: '小尺寸 · 24 px', size: 'small', node: '30887:112873' },
    { label: '中尺寸 · 32 px', node: '30890:112229' },
    { label: '大尺寸 · 40 px', size: 'large', node: '30890:112294' },
  ] },
];
