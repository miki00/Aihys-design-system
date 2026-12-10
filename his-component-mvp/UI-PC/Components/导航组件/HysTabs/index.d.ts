import type { CSSProperties, ReactElement, ReactNode } from 'react';

export interface TabsItem {
  value: string;
  label: ReactNode;
  ariaLabel?: string;
  icon?: ReactNode | true;
  content?: ReactNode;
  disabled?: boolean;
  removable?: boolean;
}

export interface TabsProps {
  id?: string;
  items: readonly TabsItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  theme?: 'normal' | 'card';
  placement?: 'top' | 'left';
  size?: 'medium' | 'large';
  addable?: boolean;
  onAdd?: () => void;
  onRemove?: (value: string) => void;
  className?: string;
  style?: CSSProperties;
  'aria-label'?: string;
}

/** HIS panel navigation with keyboard selection and optional add and remove actions. */
export declare const Tabs: (props: TabsProps) => ReactElement;
