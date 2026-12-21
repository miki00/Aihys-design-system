import React, { useState } from 'react';
import { Checkbox, Dialog } from 'tdesign-react';
import { Table } from './index.js';
import { tableRows } from './table-examples.js';
import { Link } from '../../通用组件/HysLink/index.js';
import { Button } from '../../通用组件/HysButton/index.js';
import { Input } from '../../数据录入/HysInput/index.js';
import { Dropdown } from '../../导航组件/HysDropdown/index.js';
import { Pagination } from '../../导航组件/HysPagination/index.js';

const settingIcon = new URL('./assets/setting.svg', import.meta.url).href;
const expandIcon = new URL('./assets/expand.svg', import.meta.url).href;
const collapseIcon = new URL('./assets/collapse.svg', import.meta.url).href;
const dragIcon = new URL('./assets/row-drag.svg', import.meta.url).href;
const columnLabels = { name: '项目名称', status: '状态', department: '所属科室', price: '费用（元）', actions: '操作' };
const initialKeys = Object.keys(columnLabels);
const statusOptions = ['已启用', '待处理', '已停用'].map(value => ({ label: value, value }));

export function TableSample({ kind = 'basic', size = 'medium', sampleLabel }) {
  const [rows, setRows] = useState(tableRows);
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [selected, setSelected] = useState([]);
  const [sort, setSort] = useState();
  const [filters, setFilters] = useState({});
  const [message, setMessage] = useState('');
  const [expanded, setExpanded] = useState(['item-2']);
  const [visible, setVisible] = useState(initialKeys);
  const [draftColumns, setDraftColumns] = useState(initialKeys);
  const [dialog, setDialog] = useState(false);
  const [columnOrder, setColumnOrder] = useState(initialKeys);
  const [loading, setLoading] = useState(kind === 'loading');
  const selection = kind === 'radio' || kind === 'multiple';
  const fixed = kind === 'fixed-columns';
  const data = rows.filter(row => !filters.status?.length || filters.status.includes(row.status));
  if (sort) data.sort((a, b) => (a.price - b.price) * (sort.descending ? -1 : 1));
  const pageCount = Math.max(1, Math.ceil(data.length / pageSize));
  const page = Math.min(current, pageCount);
  const allColumns = [
    { colKey: 'name', title: '项目名称', width: 220, fixed: fixed ? 'left' : undefined,
      cell: kind === 'merge' ? ({ row, rowIndex }) => rowIndex === Math.min(pageSize, data.length - (page - 1) * pageSize) - 1 ? row.name + ' · ' + row.status : row.name : undefined },
    { colKey: 'status', title: '状态', width: 130,
      filter: kind === 'filter' ? { type: 'multiple', list: statusOptions, resetValue: [], showConfirmAndReset: true,
        popupProps: { overlayClassName: 'his-table-popup' } } : undefined,
      cell: ({ row }) => <span className="his-table-tag" data-status={row.status}>{row.status}</span> },
    { colKey: 'department', title: '所属科室', width: 160,
      cell: kind === 'cells' ? ({ row }) => <Input className="his-table-inline-input" aria-label={row.name + '所属科室'}
        value={row.department} onChange={value => setRows(rows.map(item => item.id === row.id ? { ...item, department: value } : item))} /> : undefined },
    { colKey: 'price', title: '费用（元）', width: 130, align: 'right', sorter: kind === 'sort',
      cell: ({ row }) => row.price.toFixed(2) },
    { colKey: 'actions', title: '操作', width: 160, fixed: fixed ? 'right' : undefined,
      cell: ({ row }) => <span className="his-table-actions">
        <Link size={size} onClick={() => setMessage('正在管理 ' + row.name)}>管理</Link>
        {kind === 'operations'
          ? <Dropdown label="更多" items={[{ value: 'copy', label: '复制记录' }, { value: 'archive', label: '归档记录' }]}
            onSelect={value => setMessage((value === 'copy' ? '已复制 ' : '已归档 ') + row.name)}>更多</Dropdown>
          : <Link size={size} disabled={row.status === '已停用'} onClick={() => {
            setRows(rows.map(item => item.id === row.id ? { ...item, status: '已停用' } : item));
            setMessage('已停用 ' + row.name);
          }}>停用</Link>}
      </span> },
  ];
  let columns = columnOrder.map(key => allColumns.find(col => col.colKey === key));
  if (kind === 'columns') columns = columns.filter(col => visible.includes(col.colKey));
  if (selection) columns.unshift({ colKey: 'row-select', type: kind === 'radio' ? 'single' : 'multiple', width: 46,
    disabled: ({ row }) => row.status === '已停用' });
  if (kind === 'group') columns = [allColumns[0], { colKey: 'details', title: '项目资料', children: [allColumns[1], allColumns[2]] }, allColumns[3], allColumns[4]];
  if (kind === 'drag-row') columns.unshift({ colKey: 'drag', title: '', width: 46,
    cell: () => <img className="his-table-drag" src={dragIcon} alt="拖动调整行顺序" /> });
  if (['ellipsis', 'multiline'].includes(kind)) columns = [allColumns[0], allColumns[1], {
    colKey: 'remark', title: '项目说明', width: 230, ellipsis: kind === 'ellipsis',
    cell: kind === 'multiline' ? ({ row }) => <span className="his-table-multiline" title={row.remark}>{row.remark}</span> : undefined,
  }, allColumns[4]];
  const pageRows = data.slice((page - 1) * pageSize, page * pageSize);
  const shownRows = pageRows;
  const label = sampleLabel || kind + ' 表格';

  function dragSort(context) {
    if (kind === 'drag-row') {
      const offset = (page - 1) * pageSize;
      setRows([...rows.slice(0, offset), ...context.newData, ...rows.slice(offset + pageSize)]);
      setMessage('已更新当前页数据顺序');
    } else {
      setColumnOrder(context.newData.map(col => col.colKey));
      setMessage('已更新数据列顺序');
    }
  }

  return <div className="his-table-demo" role="region" aria-label={label}>
    {kind === 'columns' && <div className="his-table-toolbar"><Button variant="outline" theme="default" size="small"
      icon={<img className="his-table-setting" src={settingIcon} alt="" />} onClick={() => { setDraftColumns(visible); setDialog(true); }}>自定义列</Button></div>}
    {kind === 'loading' && <div className="his-table-toolbar"><Button size="small" variant="outline"
      onClick={() => setLoading(!loading)}>{loading ? '显示数据' : '加载数据'}</Button></div>}
    <Table rowKey="id" columns={columns} data={kind === 'empty' || loading ? [] : shownRows} size={size}
      bordered={['border', 'merge', 'resize', 'group', 'sort', 'filter', 'columns'].includes(kind)}
      stripe={kind === 'stripe'} hover
      tableContentWidth={fixed ? '1200px' : undefined}
      height={kind === 'fixed-header' ? 184 : undefined}
      resizable={kind === 'resize'}
      selectedRowKeys={selection ? selected : undefined}
      onSelectChange={selection ? keys => { setSelected(keys); setMessage('已选择 ' + keys.length + ' 项'); } : undefined}
      sort={sort} onSortChange={kind === 'sort' ? setSort : undefined}
      filterValue={filters} onFilterChange={kind === 'filter' ? value => { setFilters(value); setCurrent(1); } : undefined}
      expandedRow={kind === 'expand' ? ({ row }) => <div className="his-table-details"><strong>{row.name}</strong><p className="his-table-text">{row.remark}</p><span>所属科室 · {row.department}</span></div> : undefined}
      expandedRowKeys={expanded} onExpandChange={setExpanded}
      expandIcon={kind === 'expand' ? ({ row }) => <button type="button" className="his-table-expand-button" aria-label={(expanded.includes(row.id) ? '收起' : '展开') + row.name} aria-expanded={expanded.includes(row.id)}><img className="his-table-expand" src={expanded.includes(row.id) ? collapseIcon : expandIcon} alt="" /></button> : undefined}
      rowspanAndColspan={kind === 'merge' ? ({ col, rowIndex }) => {
        if (rowIndex === pageRows.length - 1 && col.colKey === 'name') return { rowspan: 1, colspan: 2 };
        if (rowIndex === pageRows.length - 1 && col.colKey === 'status') return { rowspan: 0, colspan: 0 };
        if (pageRows[0]?.department !== pageRows[1]?.department) return;
        if (col.colKey === 'department' && rowIndex === 0) return { rowspan: 2, colspan: 1 };
        if (col.colKey === 'department' && rowIndex === 1) return { rowspan: 0, colspan: 0 };
      } : undefined}
      dragSort={kind === 'drag-row' ? 'row-handler' : kind === 'drag-column' ? 'col' : undefined}
      onDragSort={kind.startsWith('drag-') ? dragSort : undefined}
      empty={loading ? <div className="his-table-loading">正在加载中，请稍等</div> : '暂无数据'} />
    {!loading && kind !== 'empty' && <div className="his-table"><Pagination total={data.length} current={page} pageSize={pageSize}
      pageSizeOptions={[5, 10, 20]} showTotal showPageSize showJumper size={size === 'small' ? 'small' : 'medium'}
      aria-label={label + '分页'} onChange={next => { setCurrent(next.current); setPageSize(next.pageSize); }} /></div>}
    {kind === 'filter' && <output className="his-table-result" aria-live="polite">{filters.status?.length ? '当前筛选 · ' + filters.status.join('、') + '，共 ' + data.length + ' 项' : '当前展示全部状态'}</output>}
    <output className="his-table-result" aria-live="polite">{message}</output>
    {kind === 'columns' && <Dialog className="his-table-popup" header="自定义设置表格列" visible={dialog}
      onClose={() => setDialog(false)} onConfirm={() => { setVisible(draftColumns); setDialog(false); }}
      confirmBtn="确定" cancelBtn="取消">
      <p>选择需要展示的列，项目名称始终显示。</p>
      <Checkbox.Group className="his-table-columns" value={draftColumns} onChange={setDraftColumns}
        options={initialKeys.map(key => ({ value: key, label: columnLabels[key], disabled: key === 'name' }))} />
    </Dialog>}
  </div>;
}
