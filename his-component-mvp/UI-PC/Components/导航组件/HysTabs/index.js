import React, { createElement as h, useCallback, useEffect, useRef, useState } from 'react';

const assets = {
  prefix: new URL('./assets/prefix.svg', import.meta.url).href,
  selected: new URL('./assets/prefix-selected.svg', import.meta.url).href,
  close: new URL('./assets/close.svg', import.meta.url).href,
  add: new URL('./assets/add.svg', import.meta.url).href,
  previous: new URL('./assets/previous.svg', import.meta.url).href,
  next: new URL('./assets/next.svg', import.meta.url).href,
};
const glyph = (name) => h('img', { className: 'his-tabs-icon', src: assets[name], alt: '' });
const emptyItems = [];
let nextId = 0;
const useTabsId = React.useId ?? (() => useState(() => 'his-tabs-' + ++nextId)[0]);

/** Switch between related panels using the HIS default or card tab strip. */
export const Tabs = ({
  id, items = emptyItems, value, defaultValue, onChange, theme = 'normal', placement = 'top',
  size = 'medium', addable = false, onAdd, onRemove, className = '', style, 'aria-label': label = '选项卡',
}) => {
  const autoId = useTabsId();
  const groupId = id ?? autoId;
  const vertical = placement === 'left';
  const [selected, setSelected] = useState(defaultValue);
  const [overflow, setOverflow] = useState(false);
  const [scrollStart, setScrollStart] = useState(true);
  const [scrollEnd, setScrollEnd] = useState(true);
  const selectable = items.filter((item) => !item.disabled);
  const active = selectable.find((item) => item.value === (value ?? selected))?.value ?? selectable[0]?.value;
  const nav = useRef(null);
  const viewport = useRef(null);
  const list = useRef(null);
  const addButton = useRef(null);
  const triggers = useRef(new Map());
  const removedWithFocus = useRef(null);
  const canAdd = addable && Boolean(onAdd);
  const partId = (part, key) => groupId + '-' + part + '-' + encodeURIComponent(key);

  const measure = useCallback(() => {
    const strip = viewport.current;
    const width = list.current?.scrollWidth;
    if (!strip || width == null || !nav.current) return;
    const available = nav.current.clientWidth - (addButton.current?.offsetWidth ?? 0);
    setOverflow(!vertical && width > available + 1);
    setScrollStart(strip.scrollLeft <= 1);
    setScrollEnd(strip.scrollLeft + strip.clientWidth >= width - 1);
  }, [vertical]);

  useEffect(() => {
    measure();
    if (typeof ResizeObserver !== 'function') {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(nav.current);
    observer.observe(viewport.current);
    observer.observe(list.current);
    return () => observer.disconnect();
  }, [measure, canAdd]);

  useEffect(() => {
    const removed = removedWithFocus.current;
    if (removed === null || items.some((item) => item.value === removed)) return;
    removedWithFocus.current = null;
    (triggers.current.get(active) ?? addButton.current)?.focus();
  }, [active, items]);

  useEffect(() => {
    const strip = viewport.current;
    const item = triggers.current.get(active)?.closest('.his-tabs-item');
    if (!strip || !item) return;
    const frame = strip.getBoundingClientRect();
    const tab = item.getBoundingClientRect();
    if (vertical) {
      if (tab.top < frame.top) strip.scrollTop += tab.top - frame.top;
      else if (tab.bottom > frame.bottom) strip.scrollTop += tab.bottom - frame.bottom;
    } else {
      if (tab.left < frame.left) strip.scrollLeft += tab.left - frame.left;
      else if (tab.right > frame.right) strip.scrollLeft += tab.right - frame.right;
    }
  }, [active, overflow, vertical]);

  function select(key) {
    if (key === active) return;
    if (value === undefined) setSelected(key);
    onChange?.(key);
  }

  function remove(item, event) {
    if (event.currentTarget.closest('.his-tabs-item').contains(document.activeElement)) {
      removedWithFocus.current = item.value;
    }
    onRemove(item.value);
  }

  function handleKey(event, item, removable) {
    if (event.key === 'Delete' && removable) {
      event.preventDefault();
      remove(item, event);
      return;
    }
    const previous = vertical ? 'ArrowUp' : 'ArrowLeft';
    const next = vertical ? 'ArrowDown' : 'ArrowRight';
    const index = selectable.indexOf(item);
    let target;
    if (event.key === 'Home') target = selectable[0];
    if (event.key === 'End') target = selectable.at(-1);
    if (event.key === previous) target = selectable[(index - 1 + selectable.length) % selectable.length];
    if (event.key === next) target = selectable[(index + 1) % selectable.length];
    if (!target) return;
    event.preventDefault();
    triggers.current.get(target.value)?.focus();
    select(target.value);
  }

  function scroll(direction) {
    const strip = viewport.current;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    strip.scrollBy({ left: direction * strip.clientWidth * 0.75, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  return h('div', { className: 'his-tabs ' + className, style, 'data-theme': theme, 'data-placement': placement, 'data-size': size },
    h('div', { ref: nav, className: 'his-tabs-nav' },
      overflow && h('button', { type: 'button', className: 'his-tabs-operation his-tabs-previous',
        'aria-label': '向左滚动选项卡', disabled: scrollStart, onClick: () => scroll(-1) }, glyph('previous')),
      h('div', { ref: viewport, className: 'his-tabs-viewport', onScroll: measure },
        h('div', { ref: list, className: 'his-tabs-list', role: 'tablist', 'aria-label': label,
          'aria-orientation': vertical ? 'vertical' : 'horizontal' },
        items.map((item) => {
          const isActive = item.value === active;
          const removable = Boolean(item.removable && !item.disabled && onRemove);
          const name = item.ariaLabel ?? (typeof item.label === 'string' ? item.label : item.value);
          return h('div', { key: item.value, role: 'presentation', className: 'his-tabs-item',
            'data-active': isActive, 'data-disabled': Boolean(item.disabled), 'data-removable': removable },
          h('div', { className: 'his-tabs-face' },
            h('button', { ref: (element) => {
              if (element) triggers.current.set(item.value, element);
              else triggers.current.delete(item.value);
            }, type: 'button', id: partId('tab', item.value), className: 'his-tabs-trigger', role: 'tab',
            'aria-selected': isActive, 'aria-controls': partId('panel', item.value), 'aria-label': item.ariaLabel,
            'aria-keyshortcuts': removable ? 'Delete' : undefined, tabIndex: isActive ? 0 : -1, disabled: item.disabled,
              onClick: () => select(item.value), onKeyDown: (event) => handleKey(event, item, removable) },
            item.icon === true ? glyph(isActive ? 'selected' : 'prefix') : item.icon,
            h('span', { className: 'his-tabs-label' }, item.label)),
            removable && h('button', { type: 'button', tabIndex: -1, className: 'his-tabs-remove',
              'aria-label': '关闭' + name, onClick: (event) => remove(item, event) }, glyph('close'))));
        }))),
      overflow && h('button', { type: 'button', className: 'his-tabs-operation his-tabs-next',
        'aria-label': '向右滚动选项卡', disabled: scrollEnd, onClick: () => scroll(1) }, glyph('next')),
      canAdd && h('button', { ref: addButton, type: 'button', className: 'his-tabs-operation his-tabs-add',
        'aria-label': '添加选项卡', onClick: onAdd }, glyph('add'))),
    h('div', { className: 'his-tabs-panels' },
      items.map((item) => h('div', { key: item.value, id: partId('panel', item.value), role: 'tabpanel',
        'aria-labelledby': partId('tab', item.value), hidden: item.value !== active, tabIndex: 0 }, item.content))));
};
