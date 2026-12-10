const cellClass = 't-date-picker__cell';
const disabledClass = cellClass + '--disabled';
const defaultCell = [
  '[tabindex="0"]:focus',
  '.' + cellClass + '--active',
  '.' + cellClass + '--now',
  '.' + cellClass + ':not(.' + cellClass + '--additional)',
];

export function focusDateGrid(panel) {
  panel?.querySelector('.' + cellClass + '[tabindex="0"]')?.focus({ preventScroll: true });
}

/** Give the rendered TDesign calendar table a single keyboard entry point. */
export function connectDateGrid(panel, onEscape, onCommit) {
  function update() {
    const table = panel.querySelector('.t-date-picker__table table');
    if (!table) return;
    table.setAttribute('role', 'grid');
    const cells = [...table.querySelectorAll('.' + cellClass)];
    const day = defaultCell.map((selector) => cells.find((cell) =>
      cell.matches(selector) && !cell.classList.contains(disabledClass))).find(Boolean);
    for (const cell of cells) {
      const disabled = cell.classList.contains(disabledClass);
      cell.tabIndex = cell === day ? 0 : -1;
      cell.setAttribute('aria-disabled', String(disabled));
      cell.setAttribute('aria-selected', String(cell.classList.contains(cellClass + '--active')));
    }
  }

  function onKey(event) {
    if (event.key === 'Escape' && onEscape) {
      event.preventDefault();
      event.stopPropagation();
      onEscape();
      return;
    }
    const current = event.target.closest('.' + cellClass);
    if (!current || current.classList.contains(disabledClass)) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      current.click();
      onCommit?.();
      return;
    }
    const columns = current.parentElement.cells.length;
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -columns, ArrowDown: columns }[event.key];
    if (!step) return;
    event.preventDefault();
    const cells = [...current.closest('table').querySelectorAll('.' + cellClass)];
    for (let index = cells.indexOf(current) + step; cells[index]; index += Math.sign(step)) {
      const target = cells[index];
      if (target.classList.contains(disabledClass)) continue;
      current.tabIndex = -1;
      target.tabIndex = 0;
      target.focus({ preventScroll: true });
      break;
    }
  }

  update();
  const observer = new MutationObserver(update);
  observer.observe(panel, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
  panel.addEventListener('keydown', onKey);
  return () => {
    observer.disconnect();
    panel.removeEventListener('keydown', onKey);
  };
}
