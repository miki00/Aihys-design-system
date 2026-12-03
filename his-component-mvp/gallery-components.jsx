import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { Dropdown } from './UI-PC/Components/导航组件/HysDropdown/index.js';
import { Pagination } from './UI-PC/Components/导航组件/HysPagination/index.js';
import { Cascader } from './UI-PC/Components/数据录入/HysCascader/index.js';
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

const components = { dropdown: DropdownSample, pagination: Pagination, cascader: CascaderSample };

export function mountGalleryExamples(container, id, samples) {
  const hosts = Array.from(container.querySelectorAll('[data-gallery-sample]'));
  const root = createRoot(document.createElement('div'));
  const Component = components[id];
  root.render(hosts.map((host, index) => {
    const { sampleLabel, ...props } = samples[index];
    return createPortal(<Component {...props} />, host, String(index));
  }));
  return () => root.unmount();
}
