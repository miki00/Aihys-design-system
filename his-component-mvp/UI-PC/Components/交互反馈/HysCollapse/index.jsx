import React, { useId, useState } from 'react';
import { Collapse as TCollapse } from 'tdesign-react';
import './collapse.css';

const asKeys = (value) => value == null ? [] : (Array.isArray(value) ? value : [value]).map(String);

export const Collapse = function Collapse({
  items = [], value, defaultValue, accordion = false, placement = 'right', borderless = false,
  disabled = false, onChange, id, 'aria-label': ariaLabel = '折叠面板', className = '', style,
}) {
  const generatedId = useId();
  const rootId = id || 'his-collapse-' + generatedId.replace(/:/g, '');
  const [internal, setInternal] = useState(() => {
    const keys = defaultValue === undefined
      ? items.flatMap((item, index) => item.defaultExpanded ? [String(item.value ?? index)] : [])
      : asKeys(defaultValue);
    return accordion ? keys.slice(0, 1) : keys;
  });
  const controlled = value !== undefined;
  const expanded = asKeys(controlled ? value : internal);
  const active = accordion ? expanded.slice(0, 1) : expanded;
  function change(next) {
    const keys = asKeys(next);
    const result = accordion ? (keys.length ? keys.at(-1) : '') : keys;
    if (!controlled) setInternal(accordion ? (result ? [result] : []) : keys);
    onChange?.(result);
  }
  return <div id={rootId} className={'his-collapse' + (borderless ? ' his-collapse--borderless' : '') + ' ' + className}
    style={style} role="group" aria-label={ariaLabel} data-icon-placement={placement}>
    <TCollapse
      expandIconPlacement={placement === 'left' ? 'left' : 'right'}
      expandIcon={placement !== 'none'}
      expandOnRowClick
      borderless={borderless}
      expandMutex={accordion}
      value={active}
      onChange={change}
    >
      {items.map((item, index) => {
        const key = String(item.value ?? index);
        const panelId = rootId + '-panel-' + index;
        const buttonId = rootId + '-button-' + index;
        return <TCollapse.Panel key={key} value={key} disabled={disabled || item.disabled}
          header={<button type="button" className="his-collapse__trigger" id={buttonId}
            aria-expanded={active.includes(key)} aria-controls={panelId} disabled={disabled || item.disabled}>{item.title}</button>}>
          <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!active.includes(key)}>{item.content}</div>
        </TCollapse.Panel>;
      })}
    </TCollapse>
  </div>;
}

export default Collapse;
