export const tableRows = [
  { id: 'item-1', name: '血常规检验', status: '已启用', department: '检验科', price: 25, remark: '用于门诊及住院常规检验，采样后由检验科统一处理并回传结果。' },
  { id: 'item-2', name: '肝功能检查', status: '已启用', department: '检验科', price: 68, remark: '包含多项肝功能指标，按检验项目要求采样并核对标本信息。' },
  { id: 'item-3', name: '心电图检查', status: '待处理', department: '功能科', price: 30, remark: '记录静息心电图，检查结果完成审核后可在工作站查看。' },
  { id: 'item-4', name: '胸部影像检查', status: '已启用', department: '放射科', price: 120, remark: '检查前核对申请单和患者身份，完成后由放射科审核并发布报告。' },
  { id: 'item-5', name: '尿常规检验', status: '已停用', department: '检验科', price: 15, remark: '项目当前已停用，示例用于展示禁用选择及业务状态。' },
  { id: 'item-6', name: '肾功能检查', status: '已启用', department: '检验科', price: 48, remark: '根据检验申请进行采样与结果审核。' },
  { id: 'item-7', name: '腹部超声检查', status: '待处理', department: '超声科', price: 90, remark: '预约后按检查项目要求完成准备。' },
  { id: 'item-8', name: '血糖测定', status: '已启用', department: '检验科', price: 10, remark: '按申请要求安排采样。' },
  { id: 'item-9', name: '电解质检查', status: '已启用', department: '检验科', price: 38, remark: '检验结果由检验科审核发布。' },
  { id: 'item-10', name: '甲状腺功能检查', status: '待处理', department: '检验科', price: 160, remark: '按项目组合完成检验与审核。' },
  { id: 'item-11', name: '肺功能检查', status: '已启用', department: '功能科', price: 80, remark: '预约后完成检查准备。' },
  { id: 'item-12', name: '凝血功能检查', status: '已启用', department: '检验科', price: 65, remark: '采样后按流程送检并审核结果。' },
];

export const tableExamples = [
  { id: 'basic', title: '基础表格', examples: [{ kind: 'basic' }] },
  { id: 'appearance', title: '边框与斑马纹', examples: [
    { kind: 'border', sampleLabel: '边框线表格' }, { kind: 'stripe', sampleLabel: '斑马纹表格' },
  ] },
  { id: 'fixed', title: '固定表头与固定列', examples: [
    { kind: 'fixed-header', sampleLabel: '固定表头 · 纵向滚动查看' },
    { kind: 'fixed-columns', sampleLabel: '固定首尾列 · 横向滚动查看' },
  ] },
  { id: 'expand', title: '展开收起表格', examples: [{ kind: 'expand', sampleLabel: '点击行首图标查看项目详情' }] },
  { id: 'merge', title: '行列合并表格', examples: [{ kind: 'merge' }] },
  { id: 'resize', title: '可调整列宽表格', examples: [{ kind: 'resize', sampleLabel: '拖动表头右侧分隔线调整列宽' }] },
  { id: 'group', title: '多级表格表头', examples: [{ kind: 'group' }] },
  { id: 'drag', title: '拖动排序', examples: [
    { kind: 'drag-row', sampleLabel: '拖动行首手柄调整数据顺序' },
    { kind: 'drag-column', sampleLabel: '拖动表头调整数据列顺序' },
  ] },
  { id: 'columns', title: '自定义设置表格列', examples: [{ kind: 'columns', sampleLabel: '通过自定义列选择要展示的字段' }] },
  { id: 'size', title: '不同尺寸', examples: [
    { kind: 'size', size: 'small', sampleLabel: '小尺寸 · 行高 36 px' },
    { kind: 'size', size: 'medium', sampleLabel: '中尺寸 · 行高 46 px' },
    { kind: 'size', size: 'large', sampleLabel: '大尺寸 · 行高 54 px' },
  ] },
  { id: 'hover', title: '行悬浮与操作反馈', examples: [{ kind: 'hover', sampleLabel: '悬浮高亮数据行，点击管理查看操作反馈' }] },
  { id: 'overflow', title: '内容溢出处理', examples: [
    { kind: 'ellipsis', sampleLabel: '单行截断 · 悬浮查看完整内容' },
    { kind: 'multiline', sampleLabel: '多行截断 · 最多显示两行' },
  ] },
  { id: 'operations', title: '收起部分操作', examples: [{ kind: 'operations', sampleLabel: '低频操作收纳至更多菜单' }] },
  { id: 'cells', title: '单元格嵌套组件', examples: [{ kind: 'cells', sampleLabel: '状态标签、输入框与操作按钮' }] },
  { id: 'selection', title: '单选与多选', examples: [
    { kind: 'radio', sampleLabel: '单选 · 已停用项目不可选' },
    { kind: 'multiple', sampleLabel: '多选 · 支持当前页全选' },
  ] },
  { id: 'sort', title: '升降序', examples: [{ kind: 'sort', sampleLabel: '点击费用列图标切换升序、降序和默认顺序' }] },
  { id: 'filter', title: '筛选条件展示', examples: [{ kind: 'filter', sampleLabel: '点击状态列筛选，确认后更新数据' }] },
  { id: 'status', title: '加载与空状态', examples: [
    { kind: 'loading', sampleLabel: '加载状态 · 点击按钮切换数据与加载提示' },
    { kind: 'empty', sampleLabel: '空状态' },
  ] },
];

export function tableExampleCode(group) {
  const data = JSON.stringify(tableRows, null, 2);
  const snippets = group.examples.map((sample, index) => {
    const { kind, size = 'medium' } = sample;
    const setup = [
      'const [records, setRecords] = useState(rows);',
      'const [current, setCurrent] = useState(1);',
      'const [pageSize, setPageSize] = useState(5);',
      "const [message, setMessage] = useState('');",
    ];
    const attrs = ['rowKey="id"', 'data={pageData}', 'columns={columns}', 'size="' + size + '"'];
    let columns = [
      "{ colKey: 'name', title: '项目名称', width: 220 }",
      "{ colKey: 'status', title: '状态', width: 130, cell: ({ row }) => <span className=\"his-table-tag\" data-status={row.status}>{row.status}</span> }",
      "{ colKey: 'department', title: '所属科室', width: 160 }",
      "{ colKey: 'price', title: '费用（元）', width: 130, align: 'right', cell: ({ row }) => row.price.toFixed(2) }",
      "{ colKey: 'actions', title: '操作', width: 160, cell: ({ row }) => <span className=\"his-table-actions\"><Link onClick={() => setMessage('正在管理 ' + row.name)}>管理</Link><Link disabled={row.status === '已停用'} onClick={() => setRecords(previous => previous.map(item => item.id === row.id ? { ...item, status: '已停用' } : item))}>停用</Link></span> }",
    ];
    if (kind === 'border' || ['merge', 'group', 'resize', 'sort', 'filter', 'columns'].includes(kind)) attrs.push('bordered');
    if (kind === 'stripe') attrs.push('stripe');
    if (kind === 'hover') attrs.push('hover');
    if (kind === 'resize') attrs.push('resizable');
    if (kind === 'fixed-header') attrs.push('height={184}');
    if (kind === 'fixed-columns') {
      attrs.push('tableContentWidth="1200px"');
      columns[0] = "{ colKey: 'name', title: '项目名称', width: 240, fixed: 'left' }";
      columns[4] = columns[4].replace("width: 160", "width: 180, fixed: 'right'");
    }
    if (kind === 'expand') attrs.push('expandedRow={({ row }) => <p>{row.remark}</p>}');
    if (kind === 'merge') attrs.push("rowspanAndColspan={({ col, rowIndex }) => {\n      if (pageData[0]?.department !== pageData[1]?.department) return;\n      if (col.colKey === 'department' && rowIndex === 0) return { rowspan: 2, colspan: 1 };\n      if (col.colKey === 'department' && rowIndex === 1) return { rowspan: 0, colspan: 0 };\n    }}");
    if (kind === 'group') columns = [columns[0], "{ colKey: 'details', title: '项目资料', children: [" + columns[1] + ', ' + columns[2] + '] }', columns[3], columns[4]];
    if (kind === 'radio' || kind === 'multiple') {
      setup.push('const [selected, setSelected] = useState([]);');
      columns.unshift("{ colKey: 'row-select', type: '" + (kind === 'radio' ? 'single' : 'multiple') + "', width: 46, disabled: ({ row }) => row.status === '已停用' }");
      attrs.push('selectedRowKeys={selected}', 'onSelectChange={setSelected}');
    }
    if (kind === 'sort') {
      setup.push('const [sort, setSort] = useState();', "const data = sort ? [...records].sort((a, b) => (a.price - b.price) * (sort.descending ? -1 : 1)) : records;");
      columns[3] = "{ colKey: 'price', title: '费用（元）', width: 130, sorter: true }";
      attrs.push('sort={sort}', 'onSortChange={setSort}');
    }
    if (kind === 'filter') {
      setup.push('const [filters, setFilters] = useState({});', 'const data = records.filter(row => !filters.status?.length || filters.status.includes(row.status));');
      columns[1] = "{ colKey: 'status', title: '状态', filter: { type: 'multiple', showConfirmAndReset: true, list: ['已启用', '待处理', '已停用'].map(value => ({ label: value, value })) } }";
      attrs.push('filterValue={filters}', 'onFilterChange={next => { setFilters(next); setCurrent(1); }}');
    }
    if (kind.startsWith('drag-')) {
      setup.push('const data = records;');
      attrs.push('dragSort="' + (kind === 'drag-row' ? 'row' : 'col') + '"');
      if (kind === 'drag-row') attrs.push('onDragSort={({ newData }) => { const offset = (current - 1) * pageSize; setRecords(previous => [...previous.slice(0, offset), ...newData, ...previous.slice(offset + pageSize)]); }}');
      else {
        setup.push('const [columns, setColumns] = useState(initialColumns);');
        attrs.push('onDragSort={({ newData }) => setColumns(newData)}');
      }
    }
    if (['ellipsis', 'multiline'].includes(kind)) columns.push(kind === 'ellipsis'
      ? "{ colKey: 'remark', title: '项目说明', width: 220, ellipsis: true }"
      : "{ colKey: 'remark', title: '项目说明', width: 220, cell: ({ row }) => <div title={row.remark} style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{row.remark}</div> }");
    if (kind === 'operations') columns[4] = "{ colKey: 'actions', title: '操作', width: 160, cell: ({ row }) => <Dropdown items={[{ value: 'copy', label: '复制记录' }]} onSelect={() => setMessage('已复制 ' + row.name)}>更多操作</Dropdown> }";
    if (kind === 'cells') columns[2] = "{ colKey: 'department', title: '所属科室', width: 180, cell: ({ row }) => <Input aria-label={row.name + '所属科室'} value={row.department} onChange={value => setRecords(previous => previous.map(item => item.id === row.id ? { ...item, department: value } : item))} /> }";
    if (kind === 'empty') attrs[1] = 'data={[]}';
    if (kind === 'loading') { setup.push('const [loading, setLoading] = useState(true);'); attrs[1] = 'data={loading ? [] : pageData}'; attrs.push('empty="正在加载中，请稍等"'); }
    if (kind === 'columns') {
      setup.push("const [visible, setVisible] = useState(['name', 'status', 'department', 'price', 'actions']);");
      attrs[2] = 'columns={columns.filter(col => visible.includes(col.colKey))}';
    }
    if (!setup.some(line => line.startsWith('const data ') || line.startsWith('const [data,'))) setup.push('const data = records;');
    setup.push('const pageData = data.slice((current - 1) * pageSize, current * pageSize);');
    setup.unshift('const ' + (kind === 'drag-column' ? 'initialColumns' : 'columns') + ' = [\n    ' + columns.join(',\n    ') + ',\n  ];');
    let controls = kind === 'columns' ? '\n      <Checkbox.Group value={visible} onChange={setVisible} options={columns.map(col => ({ label: col.title, value: col.colKey, disabled: col.colKey === "name" }))} />' : '';
    if (kind === 'loading') controls = '\n      <Button onClick={() => setLoading(!loading)}>{loading ? \"显示数据\" : \"加载数据\"}</Button>';
    let after = '\n      <Pagination total={data.length} current={current} pageSize={pageSize} showTotal showPageSize showJumper onChange={next => { setCurrent(next.current); setPageSize(next.pageSize); }} />\n      <output aria-live="polite">{message}</output>';
    if (kind === 'empty' || kind === 'loading') after = '';
    return '// ' + (sample.sampleLabel || group.title) + '\nexport function Example' + (index + 1) + '() {\n  ' + setup.join('\n  ') + '\n  return (\n    <div className="his-table-demo">' + controls + '\n      <Table ' + attrs.join('\n        ') + ' />' + after + '\n    </div>\n  );\n}';
  });
  return "import { useState } from 'react';\nimport { Table, Input, Dropdown, Link, Pagination, Button } from '@aihys/his-ui';\nimport { Checkbox } from 'tdesign-react';\nimport '@aihys/his-ui/styles.css';\n\nconst rows = " + data + ';\n\n' + snippets.join('\n\n');
}
