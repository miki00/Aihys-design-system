import React, { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { Dropdown } from './UI-PC/Components/导航组件/HysDropdown/index.js';
import { Pagination } from './UI-PC/Components/导航组件/HysPagination/index.js';
import { Cascader } from './UI-PC/Components/数据录入/HysCascader/index.js';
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
    if (active === value) setActive(next[index]?.value ?? next.at(-1)?.value);
  }

  return <Tabs {...props} items={items} value={active} addable
    onChange={setActive} onAdd={addTab} onRemove={removeTab} />;
}

const components = { dropdown: DropdownSample, pagination: Pagination, cascader: CascaderSample, tabs: TabsSample, 'date-picker': DatePickerSample, table: TableSample };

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
