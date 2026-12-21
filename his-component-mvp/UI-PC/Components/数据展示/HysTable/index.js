import { createElement as h } from 'react';
import { Table as TDesignTable } from 'tdesign-react';

function TableFilterIcon() {
  return h('button', { type: 'button', className: 'his-table-filter', 'aria-label': '筛选状态' });
}

/** HIS table appearance over TDesign's selection, sorting and layout behavior. */
export const Table = function Table({ className = '', size = 'medium', ...props }) {
  return h('div', { className: 'his-table', 'data-size': size },
    h(TDesignTable, {
      sortIcon: h('button', { type: 'button', className: 'his-table-sort-button', 'aria-label': '切换排序' }),
      filterIcon: h(TableFilterIcon),
      ...props, size, className: 'his-table-grid ' + className,
    }));
};
