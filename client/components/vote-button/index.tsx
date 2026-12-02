import type { ReactNode } from 'react';
import { Button } from '../button';
import './style.css';

export function VoteButton({
  children,
  label,
  pressed,
  disabled,
  onClick
}: {
  children: ReactNode;
  label?: string;
  pressed: boolean;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <Button
      className='vote-button'
      aria-label={label}
      aria-pressed={pressed}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </Button>
  );
}
