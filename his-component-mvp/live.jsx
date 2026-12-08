import { mountGalleryExamples } from './gallery-components.jsx';
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { createRoot } from 'react-dom/client';
import dayjs from 'dayjs';
import './styles.css';
import { Button, DatePicker, Switch, Input, InputGroup, Textarea, Link, Select } from './components.js';
import { selectOptions } from './UI-PC/Components/数据录入/HysSelect/select-examples.js';
import { buttonLoadingDemoDuration } from './UI-PC/Components/通用组件/HysButton/button-examples.js';

function LiveButton({ label, button, glyphUrl, iconOnly, disabled, loading, demoLoad }) {
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setRunning(false), buttonLoadingDemoDuration);
    return () => clearTimeout(timer);
  }, [running]);
  const icon = glyphUrl ? <span className="demo-glyph" style={{ maskImage: 'url("' + glyphUrl + '")' }} /> : undefined;
  return <Button {...button} icon={icon} aria-label={iconOnly ? label : undefined}
    disabled={disabled} loading={loading || running} onClick={demoLoad ? () => setRunning(true) : undefined}>
    {iconOnly ? undefined : running ? '加载中' : label}
  </Button>;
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

window.HISLiveDemo = (container, _id, settings) => {
  const root = createRoot(container);
  root.render(<LiveDate {...settings} />);
  return () => root.unmount();
};

window.HISLiveButtonExamples = (container, samples) => {
  const hosts = Array.from(container.querySelectorAll('[data-button-sample]'));
  const root = createRoot(document.createElement('div'));
  const portals = hosts.map((host, index) => {
    host.replaceChildren();
    return createPortal(<LiveButton {...samples[index]} />, host, String(index));
  });
  root.render(portals);
  return () => root.unmount();
};
window.HISLiveSwitchExamples = (container, samples) => {
  const hosts = Array.from(container.querySelectorAll('[data-switch-sample]'));
  const root = createRoot(document.createElement('div'));
  const portals = hosts.map((host, index) => {
    const { name, ...props } = samples[index];
    host.replaceChildren();
    return createPortal(<Switch {...props} aria-label={name} />, host, String(index));
  });
  root.render(portals);
  return () => root.unmount();
};
window.HISLiveGalleryExamples = mountGalleryExamples;
function LiveInput({ example, id }) {
  const { label, kind, node, fields, separate, ...props } = example;
  if (kind === 'group') return <InputGroup separate={separate} aria-label={label}>
    {fields.map((field, index) => <Input key={field} id={id + '-' + index} aria-label={field} placeholder={field} />)}
  </InputGroup>;
  const Field = kind === 'textarea' ? Textarea : Input;
  return <Field {...props} id={id} aria-label={label} />;
}

window.HISLiveInputExamples = (container, samples) => {
  const hosts = Array.from(container.querySelectorAll('[data-input-sample]'));
  const root = createRoot(document.createElement('div'));
  const portals = hosts.map((host, index) => {
    const id = host.dataset.inputId;
    host.replaceChildren();
    return createPortal(<LiveInput example={samples[index]} id={id} />, host, String(index));
  });
  root.render(portals);
  return () => root.unmount();
};
window.HISLiveLinkExamples = (container, samples) => {
  const hosts = Array.from(container.querySelectorAll('[data-link-sample]'));
  const root = createRoot(document.createElement('div'));
  const portals = hosts.map((host, index) => {
    const { label, caption, node, ...props } = samples[index];
    host.replaceChildren();
    return createPortal(<Link {...props} href="#HysLink/usage">{label}</Link>, host, String(index));
  });
  root.render(portals);
  return () => root.unmount();
};
window.HISLiveSelectExamples = (container, samples) => {
  const hosts = Array.from(container.querySelectorAll('[data-select-sample]'));
  const root = createRoot(document.createElement('div'));
  const portals = hosts.map((host, index) => {
    const { label, node, options = selectOptions, ...props } = samples[index];
    const id = host.dataset.selectId;
    host.replaceChildren();
    return createPortal(<Select {...props} id={id} aria-label={label} options={options} />, host, String(index));
  });
  root.render(portals);
  return () => root.unmount();
};
window.dispatchEvent(new Event('his-live-ready'));
