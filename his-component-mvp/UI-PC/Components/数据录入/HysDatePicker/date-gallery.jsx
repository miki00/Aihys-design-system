import React, { useCallback, useEffect, useRef, useState } from 'react';
import dayjs from 'dayjs';
import { ConfigProvider, DatePicker as TDesignDatePicker, DatePickerPanel, DateRangePicker } from 'tdesign-react';
import { DatePicker } from '../../../../components.js';
import { dateCalendar, dateChevron, dateIcons, dateTheme } from './date-appearance.js';
import { connectDateGrid } from './date-grid.js';
import { dateSampleDay } from './date-examples.js';

const demoDay = dayjs(dateSampleDay);
const [demoMonth, followingMonth] = [demoDay, demoDay.add(1, 'month')]
  .map((date) => ({ year: date.year(), month: date.month() + 1 }));
const rangeMonths = [demoMonth, followingMonth];

export function DatePickerSample({ sampleLabel, rangePicker, panel, mode, multiple, enableTimePicker, weekdayOnly, defaultValue, ...props }) {
  const [expanded, setExpanded] = useState(false);
  const [result, setResult] = useState('');
  const panelRoot = useRef(null);
  useEffect(() => {
    if (panelRoot.current) return connectDateGrid(panelRoot.current);
  }, []);
  const attachLabel = useCallback((root) => {
    const inputs = root?.querySelectorAll('input') ?? [];
    inputs.forEach((input, index) => input.setAttribute('aria-label',
      rangePicker ? sampleLabel + (index === 0 ? ' 开始' : ' 结束') : sampleLabel));
  }, [rangePicker, sampleLabel]);

  function onChange(value) {
    setResult(Array.isArray(value) ? value.filter(Boolean).join('、') : value || '');
  }

  if (panel) {
    return <ConfigProvider globalConfig={{ icon: dateIcons }} notSet>
      <div ref={panelRoot} className="his-date-popup his-date-inline-panel" style={dateTheme}>
        <DatePickerPanel defaultValue={defaultValue} firstDayOfWeek={1} onChange={onChange} />
      </div>
      {result && <p className="date-example-result" role="status">已选 {result}</p>}
    </ConfigProvider>;
  }

  if (!mode && !multiple && !rangePicker && !enableTimePicker) {
    return <DatePicker {...props} aria-label={sampleLabel} defaultPickerValue={demoDay}
      defaultValue={defaultValue ? dayjs(defaultValue) : undefined}
      disabledDate={weekdayOnly ? (date) => [0, 6].includes(date.day()) : undefined} />;
  }

  const Picker = rangePicker ? DateRangePicker : TDesignDatePicker;
  const wide = rangePicker || enableTimePicker;
  const layout = rangePicker && enableTimePicker ? { mode: 'parallel' } : enableTimePicker;
  const format = enableTimePicker ? 'YYYY/MM/DD HH:mm:ss' : !mode ? 'YYYY/MM/DD' : undefined;
  return <ConfigProvider globalConfig={{ icon: dateIcons }} notSet>
    <div ref={attachLabel}>
      <Picker {...props} mode={mode} multiple={multiple} enableTimePicker={layout} defaultValue={defaultValue}
        firstDayOfWeek={1} panelActiveDate={rangePicker ? rangeMonths : demoMonth} format={format}
        placeholder={rangePicker ? ['开始日期', '结束日期'] : multiple ? '请选择日期' : undefined}
        className={'his-date-input' + (rangePicker && enableTimePicker ? ' his-date-input--time-range' : '')
          + (multiple ? ' his-date-input--multiple' : '')}
        style={dateTheme} clearable suffixIcon={multiple ? dateChevron(expanded) : dateCalendar('medium', expanded, false)}
        popupProps={{ overlayStyle: dateTheme, overlayClassName: 'his-date-popup' + (wide ? ' his-date-popup--wide' : ''),
          onVisibleChange: setExpanded }}
        onChange={onChange} />
    </div>
    {result && <p className="date-example-result" role="status">已选 {result}</p>}
  </ConfigProvider>;
}
