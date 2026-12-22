import type { CSSProperties, ReactNode } from 'react';

export interface CollapseItem {
  value: string | number;
  title: ReactNode;
  content: ReactNode;
  disabled?: boolean;
  defaultExpanded?: boolean;
}

export interface CollapseProps {
  items: CollapseItem[];
  value?: string | string[];
  defaultValue?: string | string[];
  accordion?: boolean;
  placement?: 'left' | 'right' | 'none';
  borderless?: boolean;
  disabled?: boolean;
  onChange?: (value: string | string[]) => void;
  id?: string;
  'aria-label'?: string;
  className?: string;
  style?: CSSProperties;
}

export declare const Collapse: (props: CollapseProps) => ReactNode;
export default Collapse;
