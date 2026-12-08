import type { ReactElement } from 'react';

export interface PaginationPageInfo {
  current: number;
  previous: number;
  pageSize: number;
}

export interface PaginationProps {
  total: number;
  current?: number;
  defaultCurrent?: number;
  pageSize?: number;
  defaultPageSize?: number;
  pageSizeOptions?: number[];
  showTotal?: boolean;
  showPageSize?: boolean;
  showJumper?: boolean;
  size?: 'small' | 'medium';
  theme?: 'default' | 'simple';
  disabled?: boolean;
  'aria-label'?: string;
  onChange?: (page: PaginationPageInfo) => void;
}

export declare const Pagination: (props: PaginationProps) => ReactElement;
