import type { ComponentRef, ForwardRefExoticComponent, MouseEventHandler, ReactNode, RefAttributes } from 'react';
import type { DatePicker as AntDatePicker } from 'antd';
import type { Dayjs } from 'dayjs';

type ButtonTheme = 'primary' | 'default' | 'danger';

type ButtonAppearance =
  | { variant?: 'base' | 'outline' | 'dash' | 'text'; theme?: ButtonTheme }
  | { variant: 'ghost'; theme?: ButtonTheme | 'text' };

type ButtonContent =
  | { children: ReactNode; shape?: 'rectangle' | 'round'; icon?: ReactNode; iconPosition?: 'prefix' | 'suffix' }
  | { children: ReactNode; shape: 'square' | 'circle'; icon?: never; iconPosition?: never }
  | { children?: never; shape?: 'square' | 'circle'; icon: ReactNode; iconPosition: 'only'; 'aria-label': string };

export type ButtonProps = ButtonAppearance & ButtonContent & {
  size?: 'small' | 'medium' | 'large';
  'aria-label'?: string;
  disabled?: boolean;
  htmlType?: 'button' | 'submit' | 'reset';
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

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
