import { tableExamples } from './UI-PC/Components/数据展示/HysTable/table-examples.js';
import { tabsExamples } from './UI-PC/Components/导航组件/HysTabs/tabs-examples.js';
import { dateExamples } from './UI-PC/Components/数据录入/HysDatePicker/date-examples.js';
import { collapseExamples } from './UI-PC/Components/交互反馈/HysCollapse/collapse-examples.js';

const dropdownItems = [
  { value: 'detail', label: '查看详情' },
  { value: 'edit', label: '编辑记录' },
  { value: 'copy', label: '复制记录' },
];

const dropdownNestedItems = [
  { value: 'detail', label: '查看详情' },
  { value: 'export', label: '导出记录', children: [
    { value: 'csv', label: '导出 CSV' },
    { value: 'pdf', label: '导出 PDF', children: [
      { value: 'summary', label: '摘要版' },
      { value: 'full', label: '完整版' },
    ] },
  ] },
  { value: 'edit', label: '编辑记录' },
];

const cascaderOptions = [
  { value: 'outpatient', label: '门诊', children: [
    { value: 'general', label: '全科门诊' },
    { value: 'internal', label: '内科门诊' },
    { value: 'surgery', label: '外科门诊', disabled: true },
  ] },
  { value: 'inpatient', label: '住院', children: [
    { value: 'ward-a', label: '一病区' }, { value: 'ward-b', label: '二病区' },
  ] },
];

const cascaderDepth = [
  [{ value: 'clinic', label: '门诊' }, { value: 'ward', label: '住院' }],
  cascaderOptions,
  [{ value: 'main', label: '主院区', children: cascaderOptions }],
  [{ value: 'network', label: '医疗集团', children: [{ value: 'main', label: '主院区', children: cascaderOptions }] }],
];

export const galleryComponentExamples = {
  'date-picker': dateExamples,
  collapse: collapseExamples,
  table: tableExamples,
  dropdown: [
    { id: 'basic', title: '基础下拉菜单', examples: [{ items: dropdownItems, label: '更多操作' }] },
    { id: 'icon', title: '图标下拉菜单', examples: [{ items: dropdownItems, withIcon: true, label: '工作台操作' }] },
    { id: 'divider', title: '带分割线的下拉菜单', examples: [{ items: [...dropdownItems, { value: 'archive', label: '归档记录', divider: true }], label: '管理记录' }] },
    { id: 'nested', title: '多层下拉菜单', examples: [{ items: dropdownNestedItems, label: '导出与编辑' }] },
    { id: 'status', title: '主题与选项状态', examples: [{ items: [
      { value: 'current', label: '当前视图', active: true }, { value: 'success', label: '标记完成', theme: 'success' },
      { value: 'warning', label: '暂停处理', theme: 'warning' }, { value: 'danger', label: '移除记录', theme: 'error', divider: true },
      { value: 'disabled', label: '编辑锁定记录', disabled: true },
    ], label: '记录操作' }, { items: dropdownItems, label: '禁用菜单', disabled: true }] },
  ],
  tabs: tabsExamples,
  pagination: [
    { id: 'basic', title: '基础分页', examples: [{ total: 101, 'aria-label': '基础分页' }] },
    { id: 'total', title: '带数据总量的分页', examples: [{ total: 101, showTotal: true, 'aria-label': '带数据总量的分页' }] },
    { id: 'page-size', title: '每页条数', examples: [{ total: 201, showPageSize: true, defaultPageSize: 20, 'aria-label': '每页条数示例' }] },
    { id: 'jumper', title: '快速跳转', examples: [{ total: 399, showPageSize: true, showJumper: true, defaultPageSize: 20, 'aria-label': '快速跳转示例' }] },
    { id: 'simple', title: '极简分页', examples: [{ total: 399, showTotal: true, showPageSize: true, theme: 'simple', defaultPageSize: 20, 'aria-label': '极简分页' }] },
    { id: 'size', title: '不同尺寸', examples: ['medium', 'small'].map((size) => ({ total: 101, size, showTotal: true, showPageSize: true, showJumper: true, 'aria-label': size === 'medium' ? '正常尺寸分页' : '小尺寸分页' })) },
    { id: 'disabled', title: '禁用状态', examples: [{ total: 101, disabled: true, showJumper: true, showPageSize: true, 'aria-label': '禁用分页' }] },
  ],
  cascader: [
    { id: 'basic', title: '单选级联选择器', examples: [
      { options: cascaderOptions, 'aria-label': '单选科室' }, { options: cascaderOptions, withPrefix: true, 'aria-label': '带图标的单选科室' },
    ] },
    { id: 'multiple', title: '多选级联选择器', examples: [
      { options: cascaderOptions, multiple: true, defaultValue: ['general'], 'aria-label': '多选科室' },
      { options: cascaderOptions, multiple: true, withPrefix: true, defaultValue: ['general', 'internal'], 'aria-label': '带图标的多选科室' },
    ] },
    { id: 'status', title: '输入框与选项状态', examples: [
      { options: cascaderOptions, 'aria-label': '未选择科室' }, { options: cascaderOptions, defaultValue: 'internal', 'aria-label': '已选择科室' },
      { options: cascaderOptions, disabled: true, defaultValue: 'internal', 'aria-label': '禁用科室选择' },
    ] },
    { id: 'depth', title: '菜单层级数量', examples: cascaderDepth.map((options, index) => ({ options, sampleLabel: '层级 ' + (index + 1), 'aria-label': '层级 ' + (index + 1) })) },
    { id: 'size', title: '不同尺寸', examples: ['small', 'medium', 'large'].map((size, index) => ({ options: cascaderOptions, size, defaultValue: 'internal', sampleLabel: ['小尺寸', '中尺寸', '大尺寸'][index], 'aria-label': ['小尺寸科室选择', '中尺寸科室选择', '大尺寸科室选择'][index] })) },
  ],
};
