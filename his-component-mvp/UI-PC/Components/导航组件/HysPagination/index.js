import { createElement as h, useState } from 'react';
import { Select } from 'tdesign-react';
import { Button } from '../../通用组件/HysButton/index.js';

function pageItems(current, count) {
  if (count < 8) return Array.from({ length: count }, (_, index) => index + 1);
  if (current <= 4) return [1, 2, 3, 4, 5, 'next', count];
  if (current >= count - 3) return [1, 'prev', count - 4, count - 3, count - 2, count - 1, count];
  return [1, 'prev', current - 1, current, current + 1, 'next', count];
}

export const Pagination = function Pagination({
  total, current, defaultCurrent = 1, pageSize, defaultPageSize = 10,
  pageSizeOptions = [10, 20, 50, 100], showTotal = false, showPageSize = false,
  showJumper = false, size = 'medium', theme = 'default', disabled = false,
  onChange, 'aria-label': ariaLabel = '分页',
}) {
  const [localPage, setLocalPage] = useState(defaultCurrent);
  const [localSize, setLocalSize] = useState(defaultPageSize);
  const [draft, setDraft] = useState(null);
  const sizeValue = Math.max(1, Math.trunc(pageSize ?? localSize) || 1);
  const totalItems = Math.max(0, Math.trunc(total) || 0);
  const count = Math.max(1, Math.ceil(totalItems / sizeValue));
  const page = Math.min(count, Math.max(1, Math.trunc(current ?? localPage) || 1));

  function change(next, nextSize = sizeValue) {
    if (disabled) return;
    const nextCount = Math.max(1, Math.ceil(totalItems / nextSize));
    const nextPage = Math.min(nextCount, Math.max(1, next));
    if (nextPage === page && nextSize === sizeValue) return;
    if (current === undefined) setLocalPage(nextPage);
    if (pageSize === undefined) setLocalSize(nextSize);
    onChange?.({ current: nextPage, previous: page, pageSize: nextSize });
  }

  function jump(value) {
    setDraft(null);
    if (/^\d+$/.test(value) && Number.isFinite(Number(value))) change(Number(value));
  }

  function control(label, icon, next, inactive) {
    return h(Button, {
      variant: 'text', theme: 'default', iconPosition: 'only', size,
      'aria-label': label, disabled: disabled || inactive,
      icon: h('span', { className: 'his-pagination-icon', 'data-icon': icon }),
      onClick: () => change(next),
    });
  }

  const jumper = h('label', { className: 'his-pagination-jump' }, '跳至',
    h('input', {
      'aria-label': '跳至页码', inputMode: 'numeric', disabled, value: draft ?? String(page),
      onChange: (event) => setDraft(event.target.value),
      onBlur: (event) => jump(event.target.value.trim()),
      onKeyDown: (event) => {
        if (event.key === 'Enter') { event.preventDefault(); jump(event.currentTarget.value.trim()); }
        if (event.key === 'Escape') setDraft(null);
      },
    }),
    h('span', null, '/ ' + count + ' 页'));
  const options = [...new Set([sizeValue, ...pageSizeOptions])].filter((value) =>
    Number.isInteger(value) && value > 0).sort((a, b) => a - b);

  return h('nav', { className: 'his-pagination', 'data-size': size, 'aria-label': ariaLabel },
    showTotal && h('span', { className: 'his-pagination-total' }, '共 ' + totalItems + ' 项数据'),
    h('div', { className: 'his-pagination-controls' },
      showPageSize && h(Select, {
        className: 'his-pagination-select', size, disabled, value: sizeValue,
        options: options.map((value) => ({ value, label: value + ' 条/页' })),
        suffixIcon: h('span', { className: 'his-pagination-icon', 'data-icon': 'down' }),
        popupProps: { overlayClassName: 'his-pagination-popup' },
        inputProps: { 'aria-label': '每页条数' },
        onChange: (value) => { setDraft(null); change(1, value); },
      }),
      control('上一页', 'prev', page - 1, page === 1),
      theme === 'simple' ? jumper : h('div', { className: 'his-pagination-pages' },
        pageItems(page, count).map((item) => typeof item === 'number'
          ? h(Button, {
            key: item, variant: item === page ? 'base' : 'outline', theme: item === page ? 'primary' : 'default',
            size, shape: 'rectangle', disabled, 'aria-label': '第 ' + item + ' 页',
            'aria-current': item === page ? 'page' : undefined, onClick: () => change(item),
          }, item)
          : h('span', { key: item, 'aria-hidden': true, className: 'his-pagination-icon', 'data-icon': 'ellipsis' }))),
      control('下一页', 'next', page + 1, page >= count),
      theme !== 'simple' && showJumper && jumper));
};
