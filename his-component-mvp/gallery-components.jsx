import React, { useRef, useState } from 'react';

let nextGalleryId = 0;
const useGalleryId = React.useId ?? (() => useState(() => 'his-gallery-' + ++nextGalleryId)[0]);
import { createPortal } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { Dropdown } from './UI-PC/Components/导航组件/HysDropdown/index.js';
import { Pagination } from './UI-PC/Components/导航组件/HysPagination/index.js';
import { Cascader } from './UI-PC/Components/数据录入/HysCascader/index.js';
import { Collapse } from './UI-PC/Components/交互反馈/HysCollapse/index.js';
import { Tabs } from './UI-PC/Components/导航组件/HysTabs/index.js';
import { DatePickerSample } from './UI-PC/Components/数据录入/HysDatePicker/date-gallery.jsx';
import { TableSample } from './UI-PC/Components/数据展示/HysTable/table-gallery.jsx';
import './styles.css';

function DropdownSample({ label, items, withIcon, ...props }) {
  const [selected, setSelected] = useState('');
  return <>
    <Dropdown {...props}
      items={withIcon ? items.map((item) => ({ ...item, icon: <span className="his-dropdown-home" /> })) : items}
      onSelect={(_value, item) => setSelected(item.label)}
    >{label}</Dropdown>
    <output className="gallery-dropdown-result" aria-live="polite">{selected && '已选择：' + selected}</output>
  </>;
}

function CascaderSample({ withPrefix, ...props }) {
  return <Cascader {...props} prefixIcon={withPrefix ? <span className="his-cascader-user" /> : undefined} />;
}

function TabsSample({ items: initialItems, addable, defaultValue, ...props }) {
  const [items, setItems] = useState(initialItems);
  const [active, setActive] = useState(defaultValue);
  const nextId = useRef(initialItems.length);

  if (!addable) return <Tabs {...props} items={initialItems} defaultValue={defaultValue} />;

  function addTab() {
    const value = 'tab-' + ++nextId.current;
    const label = '新选项 ' + nextId.current;
    setItems([...items, { value, label, content: label + '内容', removable: true }]);
    setActive(value);
  }

  function removeTab(value) {
    const index = items.findIndex((item) => item.value === value);
    const next = items.filter((item) => item.value !== value);
    setItems(next);
    if (active === value) setActive(next[index]?.value ?? next[next.length - 1]?.value);
  }

  return <Tabs {...props} items={items} value={active} addable
    onChange={setActive} onAdd={addTab} onRemove={removeTab} />;
}

const collapseDetails = [
  [['就诊状态', '待医生接诊'], ['接诊科室', '全科门诊'], ['就诊日期', '示例日期']],
  [['初步诊断', '上呼吸道感染'], ['处置建议', '休息并观察']],
  [['医嘱', '遵医嘱用药'], ['用药状态', '待执行']],
  [['检查项目', '血常规'], ['结果状态', '待报告']],
  [['费用状态', '待结算'], ['支付方式', '待选择']],
  [['护理级别', '常规护理'], ['记录状态', '已登记']],
  [['药物过敏', '未发现'], ['食物过敏', '未发现']],
  [['最近就诊', '示例记录'], ['就诊科室', '全科门诊']],
];

function CollapseSample({ items = [], disabled = false, accordion = false, selector, placement: initialPlacement = 'right', ...props }) {
  const radioName = useGalleryId();
  const [placement, setPlacement] = useState(initialPlacement);
  const [count, setCount] = useState(2);
  const options = selector === 'placement'
    ? [['left', '左侧图标'], ['right', '右侧图标'], ['none', '无图标']]
    : [['2', '2 个面板'], ['4', '4 个面板'], ['6', '6 个面板'], ['8', '8 个面板']];
  const enrichedItems = items.slice(0, selector === 'count' ? count : items.length).map((item, index) => ({
    ...item,
    defaultExpanded: false,
    content: <div data-collapse-content>{collapseDetails[index].map(([label, detail]) =>
      <dl className="collapse-data" key={label}><dt>{label}</dt><dd>{detail}</dd></dl>)}</div>,
  }));
  return <>
    {selector && <fieldset className="collapse-sample-selector">
      <legend>{selector === 'placement' ? '图标位置' : '面板数量'}</legend>
      <div className="collapse-sample-options">{options.map(([value, label]) =>
        <label className="collapse-sample-option" key={value}>
          <input type="radio" name={radioName} value={value}
            checked={selector === 'placement' ? placement === value : count === Number(value)}
            onChange={() => selector === 'placement' ? setPlacement(value) : setCount(Number(value))} />
          <span>{label}</span>
        </label>)}</div>
    </fieldset>}
    <Collapse key={selector === 'count' ? count : undefined} {...props} disabled={disabled} accordion={accordion}
      placement={placement} defaultValue={[]} items={enrichedItems} />
  </>;
}

const components = { collapse: CollapseSample, dropdown: DropdownSample, pagination: Pagination, cascader: CascaderSample, tabs: TabsSample, 'date-picker': DatePickerSample, table: TableSample };

export function mountGalleryExamples(container, id, samples) {
  const hosts = Array.from(container.querySelectorAll('[data-gallery-sample]'));
  const root = createRoot(document.createElement('div'));
  const Component = components[id];
  root.render(hosts.map((host, index) => {
    const { sampleLabel, ...props } = samples[index];
    if (id === 'date-picker' || id === 'table') props.sampleLabel = sampleLabel;
    return createPortal(<Component {...props} />, host, String(index));
  }));
  return () => root.unmount();
}
