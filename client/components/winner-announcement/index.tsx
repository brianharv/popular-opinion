import { useId, useLayoutEffect, useRef } from 'react';
import { useTimedVisibility } from '../../hooks/use-timed-visibility';
import './style.css';

export function WinnerAnnouncement({ name }: { name: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const visible = useTimedVisibility('winner', { delay: 3000, duration: 3000 });

  useLayoutEffect(() => {
    const modal = dialog.current;
    if (!visible || !modal) return;
    modal.showModal();
    return () => modal.close();
  }, [visible]);

  if (!visible) return null;

  return (
    <dialog
      ref={dialog}
      className='card room-menu winner-announcement'
      aria-labelledby={titleId}
    >
      <h1 id={titleId}>{name} wins!</h1>
    </dialog>
  );
}
