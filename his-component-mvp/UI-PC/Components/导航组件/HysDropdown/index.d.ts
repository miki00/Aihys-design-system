import type { MouseEvent, ReactNode, ReactElement } from 'react';

export interface DropdownOption {
  value: string | number;
  label: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
  divider?: boolean;
  active?: boolean;
  theme?: 'default' | 'error' | 'warning' | 'success';
  children?: DropdownOption[];
}

export interface DropdownProps {
  items: DropdownOption[];
  children: ReactNode;
  disabled?: boolean;
  onSelect?: (value: DropdownOption['value'], item: DropdownOption, event: MouseEvent<HTMLButtonElement>) => void;
}

export declare const Dropdown: (props: DropdownProps) => ReactElement;
