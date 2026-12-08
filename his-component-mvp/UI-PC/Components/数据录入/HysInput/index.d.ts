import type { ForwardRefExoticComponent, RefAttributes, ReactNode, CSSProperties } from 'react';

export interface InputRef { focus(): void; blur(): void; }
export interface InputProps {
  id?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string, context?: unknown) => void;
  placeholder?: string;
  size?: 'small' | 'medium' | 'large';
  status?: 'default' | 'success' | 'warning' | 'error';
  disabled?: boolean;
  readOnly?: boolean;
  clearable?: boolean;
  borderless?: boolean;
  type?: 'text' | 'password' | 'tel' | 'url' | 'search';
  prefixIcon?: ReactNode | 'user' | 'lock';
  suffixIcon?: ReactNode;
  tips?: string;
  name?: string;
  autocomplete?: string;
  className?: string;
  style?: CSSProperties;
  onFocus?: (value: string, context: unknown) => void;
  onBlur?: (value: string, context: unknown) => void;
}
export interface TextareaProps extends Pick<InputProps, 'id' | 'aria-label' | 'aria-describedby' | 'value' | 'defaultValue' | 'onChange' | 'placeholder' | 'disabled' | 'status' | 'tips' | 'className' | 'style' | 'name' | 'readOnly'> {
  maxLength?: number;
  autosize?: boolean;
}
export interface InputGroupProps {
  separate?: boolean;
  children?: ReactNode;
  'aria-label'?: string;
  className?: string;
  style?: CSSProperties;
}
export declare const Input: ForwardRefExoticComponent<InputProps & RefAttributes<InputRef>>;
export declare const Textarea: ForwardRefExoticComponent<TextareaProps & RefAttributes<InputRef>>;
export declare const InputGroup: ForwardRefExoticComponent<InputGroupProps & RefAttributes<HTMLDivElement>>;
