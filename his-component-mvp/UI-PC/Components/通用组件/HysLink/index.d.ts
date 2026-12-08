import type { AnchorHTMLAttributes, ForwardRefExoticComponent, ReactNode, RefAttributes } from 'react';

export interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'prefix' | 'children'> {
  children?: ReactNode;
  theme?: 'primary' | 'default' | 'danger' | 'warning' | 'success';
  size?: 'small' | 'medium' | 'large';
  underline?: boolean;
  disabled?: boolean;
  prefixIcon?: ReactNode | 'link' | 'jump';
  suffixIcon?: ReactNode | 'link' | 'jump';
}
export declare const Link: ForwardRefExoticComponent<LinkProps & RefAttributes<HTMLAnchorElement>>;
