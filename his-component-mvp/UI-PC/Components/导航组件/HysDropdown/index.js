import { createElement as h, useEffect, useRef, useState } from 'react';
import { Popup } from 'tdesign-react';
import { Button } from '../../通用组件/HysButton/index.js';

function MenuList({ items, depth, path, setPath, close, onSelect, focus, requestFocus }) {
  const list = useRef(null);
  const expandedIndex = path[depth];

  useEffect(() => {
    if (focus?.depth !== depth) return;
    let frame;
    const deadline = performance.now() + 300;
    function focusItem() {
      const buttons = list.current?.querySelectorAll(':scope > li > button:not(:disabled)');
      if (!buttons?.length) return;
      const button = buttons[focus.edge === 'last' ? buttons.length - 1 : 0];
      button.focus();
      // The portal can still be hidden during the first animation frame.
      if (button.ownerDocument.activeElement !== button && performance.now() < deadline) {
        frame = requestAnimationFrame(focusItem);
      }
    }
    frame = requestAnimationFrame(focusItem);
    return () => cancelAnimationFrame(frame);
  }, [depth, focus]);

  function handleKeys(event) {
    if (event.defaultPrevented) return;
    const buttons = Array.from(list.current.querySelectorAll(':scope > li > button:not(:disabled)'));
    const index = buttons.indexOf(event.target);
    if (index < 0) return;
    const { key } = event;
    if (key === 'Escape' || (depth > 0 && key === 'ArrowLeft')) {
      event.preventDefault();
      if (depth === 0) close(true);
      else {
        const parent = list.current.closest('li');
        parent?.querySelector(':scope > button')?.focus();
        setPath(path.slice(0, depth - 1));
      }
      return;
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(key)) return;
    event.preventDefault();
    const target = key === 'Home' ? 0 : key === 'End' ? buttons.length - 1
      : (index + (key === 'ArrowDown' ? 1 : -1) + buttons.length) % buttons.length;
    buttons[target].focus();
  }

  return h('ul', { className: 'his-dropdown-menu', role: 'menu', ref: list, onKeyDown: handleKeys },
    items.map((item, index) => {
      const nested = Boolean(item.children?.length);
      const expanded = nested && expandedIndex === index && !item.disabled;
      const expand = () => setPath([...path.slice(0, depth), index]);
      const openChild = () => { expand(); requestFocus({ depth: depth + 1 }); };
      return h('li', {
        key: item.value, role: 'none', className: item.divider ? 'his-dropdown-divider' : undefined,
        onMouseEnter: () => { if (!item.disabled) expand(); },
      }, h('button', {
        type: 'button', role: 'menuitem', tabIndex: -1, disabled: item.disabled,
        'data-theme': item.theme ?? 'default', 'data-active': item.active || expanded,
        'aria-haspopup': nested ? 'menu' : undefined, 'aria-expanded': nested ? expanded : undefined,
        onKeyDown: (event) => {
          if (nested && event.key === 'ArrowRight') { event.preventDefault(); openChild(); }
          if (event.key === 'Tab') close(true);
        },
        onClick: (event) => {
          if (nested) openChild();
          else { close(true); onSelect?.(item.value, item, event); }
        },
      }, item.icon && h('span', { className: 'his-dropdown-item-icon', 'aria-hidden': true }, item.icon),
      h('span', { className: 'his-dropdown-item-label' }, item.label),
      nested && h('span', { className: 'his-dropdown-item-arrow', 'aria-hidden': true })),
      expanded && h(MenuList, { items: item.children, depth: depth + 1, path, setPath, close, onSelect, focus, requestFocus }));
    }));
}

export const Dropdown = function Dropdown({ items, children, disabled = false, onSelect }) {
  const [visible, setVisible] = useState(false);
  const [path, setPath] = useState([]);
  const [focus, requestFocus] = useState(null);
  const trigger = useRef(null);
  const available = !disabled && items.length > 0;

  function close(restoreFocus) {
    setVisible(false);
    setPath([]);
    requestFocus(null);
    if (restoreFocus) trigger.current?.focus();
  }

  return h(Popup, {
    placement: 'bottom-left', trigger: 'click', destroyOnClose: true,
    visible: available && visible, disabled: !available, showArrow: false,
    overlayClassName: 'his-dropdown-popup',
    onVisibleChange: (open) => {
      if (open && available) {
        setVisible(true);
        requestFocus({ depth: 0 });
      } else close(false);
    },
    content: h(MenuList, { items, depth: 0, path, setPath, close, onSelect, focus, requestFocus }),
  }, h('span', {
    className: 'his-dropdown-trigger',
    onKeyDown: (event) => {
      if (!available || !['ArrowDown', 'ArrowUp'].includes(event.key)) return;
      event.preventDefault();
      setVisible(true);
      requestFocus({ depth: 0, edge: event.key === 'ArrowUp' ? 'last' : 'first' });
    },
  }, h(Button, {
    ref: trigger, theme: 'default', shape: 'rectangle', disabled: !available,
    'aria-haspopup': 'menu', 'aria-expanded': available && visible,
    icon: h('span', { className: 'his-dropdown-trigger-arrow' }), iconPosition: 'suffix',
  }, children)));
};
