import type { ReactElement } from 'react';
import type { TdCascaderProps } from 'tdesign-react/es/cascader/interface.js';

export interface CascaderProps extends Pick<TdCascaderProps,
  'options' | 'value' | 'defaultValue' | 'onChange' | 'multiple' | 'disabled' |
  'size' | 'clearable' | 'filterable' | 'placeholder' | 'prefixIcon'> {
  options: NonNullable<TdCascaderProps['options']>;
  'aria-label'?: string;
  'aria-labelledby'?: string;
}

export declare const Cascader: (props: CascaderProps) => ReactElement;
