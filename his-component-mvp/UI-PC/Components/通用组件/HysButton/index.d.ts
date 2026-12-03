import type { AriaAttributes, ForwardRefExoticComponent, MouseEventHandler, ReactNode, RefAttributes } from 'react';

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
  'aria-haspopup'?: AriaAttributes['aria-haspopup'];
  'aria-expanded'?: AriaAttributes['aria-expanded'];
  'aria-current'?: AriaAttributes['aria-current'];
  disabled?: boolean;
  loading?: boolean;
  htmlType?: 'button' | 'submit' | 'reset';
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

export declare const Button: ForwardRefExoticComponent<ButtonProps & RefAttributes<HTMLButtonElement>>;
