import type { ComponentRef, ForwardRefExoticComponent, MouseEventHandler, RefAttributes } from 'react';
import type { DatePicker as AntDatePicker } from 'antd';
import type { Dayjs } from 'dayjs';

export interface ButtonProps {
  children: string;
  disabled?: boolean;
  htmlType?: 'button' | 'submit' | 'reset';
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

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

export declare const Button: ForwardRefExoticComponent<ButtonProps & RefAttributes<HTMLButtonElement>>;
export declare const DatePicker: ForwardRefExoticComponent<DatePickerProps & RefAttributes<ComponentRef<typeof AntDatePicker>>>;
