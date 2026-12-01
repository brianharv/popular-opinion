import { useEffect, useState } from 'react';

export function useTimedVisibility(
  key: string | undefined,
  { delay = 0, duration }: { delay?: number; duration: number }
) {
  const [status, setStatus] = useState<{ key: string; visible: boolean }>();

  useEffect(() => {
    if (key === undefined) return;

    let dismiss: ReturnType<typeof setTimeout>;
    const scheduleDismissal = () => {
      dismiss = setTimeout(() => setStatus({ key, visible: false }), duration);
    };
    let show: ReturnType<typeof setTimeout> | undefined;
    if (delay > 0) {
      show = setTimeout(() => {
        setStatus({ key, visible: true });
        scheduleDismissal();
      }, delay);
    } else {
      scheduleDismissal();
    }

    return () => {
      clearTimeout(show);
      clearTimeout(dismiss);
    };
  }, [key, delay, duration]);

  if (key === undefined) return false;
  return status?.key === key ? status.visible : delay === 0;
}
