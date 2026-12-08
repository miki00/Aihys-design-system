import type { ForwardRefExoticComponent, RefAttributes } from 'react';

interface SwitchOptions {
  id?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  loading?: boolean;
  size?: 'small' | 'medium' | 'large';
  label?: 'none' | 'text' | 'icon';
}

export type SwitchProps = SwitchOptions & (
  { 'aria-label': string; 'aria-labelledby'?: string } |
  { 'aria-label'?: string; 'aria-labelledby': string }
);

export declare const Switch: ForwardRefExoticComponent<SwitchProps & RefAttributes<HTMLButtonElement>>;
