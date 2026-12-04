import type { CSSProperties, ForwardRefExoticComponent, ReactNode, RefAttributes } from 'react';

export type SelectValue = string | number | Array<string | number> | null;
export interface SelectOption { label: string; value: string | number; disabled?: boolean; }
export interface SelectOptionGroup { group: string; label?: string; divider?: boolean; children: SelectOption[]; }
export interface SelectProps {
  id?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
  options: Array<SelectOption | SelectOptionGroup>;
  value?: SelectValue;
  defaultValue?: SelectValue;
  onChange?: (value: SelectValue, context?: unknown) => void;
  multiple?: boolean;
  disabled?: boolean;
  clearable?: boolean;
  filterable?: boolean;
  placeholder?: string;
  prefixIcon?: ReactNode | 'user';
  size?: 'small' | 'medium' | 'large';
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  style?: CSSProperties;
}
export interface SelectRef { focus(): void; blur(): void; }
export declare const Select: ForwardRefExoticComponent<SelectProps & RefAttributes<SelectRef>>;
