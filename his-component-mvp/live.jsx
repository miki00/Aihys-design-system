import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import dayjs from 'dayjs';
import { Button, DatePicker } from './components.js';

function LiveButton({ state, label, button, glyphUrl, iconOnly }) {
  const [count, setCount] = useState(0);
  const icon = glyphUrl ? <span className="demo-glyph" style={{ maskImage: 'url("' + glyphUrl + '")' }} /> : undefined;
  return <>
    <div className="button-demo" data-button-preview={state}>
      <Button {...button} icon={icon} aria-label={iconOnly ? '搜索' : undefined}
        disabled={state === 'disabled'} onClick={() => setCount((value) => value + 1)}>
        {iconOnly ? undefined : label}
      </Button>
    </div>
    <p role="status" className="result">{state === 'disabled' ? '当前操作不可用' : count ? '已触发 ' + count + ' 次' : '可点击或通过键盘激活'}</p>
  </>;
}

function LiveDate({ state, locale }) {
  const initialDate = dayjs('2026-12-15');
  const [value, setValue] = useState(state === 'selected' ? initialDate : null);
  const [open, setOpen] = useState(state === 'open' || state === 'restricted');
  const disabled = state === 'disabled';
  const restricted = state === 'restricted';
  return <>
    <DatePicker
      aria-label={locale === 'en-US' ? 'Appointment date' : '就诊日期'}
      locale={locale}
      value={value}
      defaultPickerValue={initialDate}
      disabled={disabled}
      disabledDate={restricted ? (date) => date.day() === 0 || date.day() === 6 : undefined}
      open={open}
      onOpenChange={setOpen}
      onChange={setValue}
    />
    <p role="status" className="result">{value ? '已选 ' + value.format('YYYY-MM-DD') : restricted ? '周六、周日不可选' : ''}</p>
  </>;
}

window.HISLiveDemo = (container, id, settings) => {
  const root = createRoot(container);
  root.render(id === 'button' ? <LiveButton {...settings} /> : <LiveDate {...settings} />);
  return () => root.unmount();
};
window.dispatchEvent(new Event('his-live-ready'));
