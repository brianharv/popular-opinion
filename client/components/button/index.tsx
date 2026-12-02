import type { ComponentPropsWithRef } from 'react';
import './style.css';

type ButtonVariant = 'default' | 'outline' | 'success' | 'danger' | 'danger-outline' | 'link';

export function Button({
  variant = 'default',
  type = 'button',
  ...props
}: ComponentPropsWithRef<'button'> & { variant?: ButtonVariant }) {
  return <button {...props} type={type} data-variant={variant} />;
}
