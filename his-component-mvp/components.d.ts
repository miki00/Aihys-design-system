import type { ComponentRef, ForwardRefExoticComponent, RefAttributes } from 'react';
import type { DatePicker as AntDatePicker } from 'antd';
import type { Dayjs } from 'dayjs';

export { Button } from './UI-PC/Components/通用组件/HysButton/index.js';
export type { ButtonProps } from './UI-PC/Components/通用组件/HysButton/index.js';

export interface DatePickerProps {
  id?: string;
  'aria-label'?: string;
  locale?: 'zh-CN' | 'en-US';
  value?: Dayjs | null;
  defaultValue?: Dayjs;
  defaultPickerValue?: Dayjs;
  onChange?: (value: Dayjs | null, dateString: string) => void;
  disabled?: boolean;
  disabledDate?: (date: Dayjs) => boolean;
  allowClear?: boolean;
  placeholder?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export declare const DatePicker: ForwardRefExoticComponent<DatePickerProps & RefAttributes<ComponentRef<typeof AntDatePicker>>>;
