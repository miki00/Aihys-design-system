import type { ForwardRefExoticComponent, RefAttributes } from 'react';
import type { Dayjs } from 'dayjs';

export { Button } from './UI-PC/Components/通用组件/HysButton/index.js';
export type { ButtonProps } from './UI-PC/Components/通用组件/HysButton/index.js';

export interface DatePickerProps {
  id?: string;
  'aria-label'?: string;
  locale?: 'zh-CN' | 'en-US';
  size?: 'small' | 'medium' | 'large';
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

export interface DatePickerRef {
  focus(): void;
  blur(): void;
}

export declare const DatePicker: ForwardRefExoticComponent<DatePickerProps & RefAttributes<DatePickerRef>>;

export { Switch } from './UI-PC/Components/数据录入/HysSwitch/index.js';
export type { SwitchProps } from './UI-PC/Components/数据录入/HysSwitch/index.js';
export { Dropdown } from './UI-PC/Components/导航组件/HysDropdown/index.js';
export type { DropdownProps, DropdownOption } from './UI-PC/Components/导航组件/HysDropdown/index.js';
export { Pagination } from './UI-PC/Components/导航组件/HysPagination/index.js';
export type { PaginationProps, PaginationPageInfo } from './UI-PC/Components/导航组件/HysPagination/index.js';
export { Cascader } from './UI-PC/Components/数据录入/HysCascader/index.js';
export type { CascaderProps } from './UI-PC/Components/数据录入/HysCascader/index.js';

export { Input, InputGroup, Textarea } from './UI-PC/Components/数据录入/HysInput/index.js';
export type { InputProps, InputGroupProps, TextareaProps, InputRef } from './UI-PC/Components/数据录入/HysInput/index.js';
export { Link } from './UI-PC/Components/通用组件/HysLink/index.js';
export type { LinkProps } from './UI-PC/Components/通用组件/HysLink/index.js';
export { Tabs } from './UI-PC/Components/导航组件/HysTabs/index.js';
export type { TabsProps, TabsItem } from './UI-PC/Components/导航组件/HysTabs/index.js';
export { Select } from './UI-PC/Components/数据录入/HysSelect/index.js';
export type { SelectProps, SelectValue, SelectOption, SelectOptionGroup, SelectRef } from './UI-PC/Components/数据录入/HysSelect/index.js';

export { Table, type TableProps } from './UI-PC/Components/数据展示/HysTable/index.js';
export { Collapse, type CollapseProps, type CollapseItem } from './UI-PC/Components/交互反馈/HysCollapse/index.jsx';
