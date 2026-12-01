import { useLayoutEffect, useRef, useState } from 'react';
import { CountdownCircleTimer } from 'react-countdown-circle-timer';
import './style.css';

type Countdown = { deadline: number; duration?: number };
type ScreenTimer<T = Countdown | undefined> = { screenKey: string; timer: T };

export function HeaderTimer({
  screenKey,
  transition,
  timer,
  online,
  offset
}: {
  screenKey: string;
  transition: 'turn' | 'results' | 'duplicate';
  timer?: Countdown;
  online: boolean;
  offset: number;
}) {
  const lastScreen = useRef<ScreenTimer>({ screenKey, timer });
  const [fade, setFade] = useState<{
    screenKey: string;
    outgoing?: ScreenTimer<Countdown>;
  }>();

  useLayoutEffect(() => {
    const previous = lastScreen.current;
    lastScreen.current = { screenKey, timer };
    if (previous.screenKey === screenKey) return;

    setFade(
      previous.timer?.duration
        ? {
            screenKey,
            outgoing: { screenKey: previous.screenKey, timer: previous.timer }
          }
        : undefined
    );
  }, [screenKey, timer]);

  const outgoing = fade?.screenKey === screenKey ? fade.outgoing : undefined;

  return (
    <div className='header-timer' data-transition={transition}>
      {outgoing && (
        <Timer
          key={`${outgoing.screenKey}:${outgoing.timer.deadline}:${online}`}
          {...outgoing.timer}
          offset={offset}
          onFadeEnd={() => {
            setFade((current) =>
              current?.outgoing === outgoing ? { screenKey } : current
            );
          }}
        />
      )}
      {timer && (
        <Timer
          key={`${screenKey}:${timer.deadline}:${online}`}
          {...timer}
          offset={offset}
          enteringAfterFade={fade?.screenKey === screenKey}
        />
      )}
    </div>
  );
}

function Timer({
  deadline,
  duration,
  offset,
  onFadeEnd,
  enteringAfterFade = false
}: {
  deadline: number;
  duration?: number;
  offset: number;
  onFadeEnd?: () => void;
  enteringAfterFade?: boolean;
}) {
  if (!duration) return null;
  const seconds = duration / 1000;
  const remaining = Math.min(
    seconds,
    Math.max(0, (deadline - Date.now() - offset) / 1000)
  );
  return (
    <div
      className={onFadeEnd ? 'leaving-timer' : 'timer'}
      data-after-fade={enteringAfterFade || undefined}
      aria-hidden={onFadeEnd ? true : undefined}
      onAnimationEnd={
        onFadeEnd &&
        ((event) => {
          if (event.target === event.currentTarget) onFadeEnd();
        })
      }
    >
      <CountdownCircleTimer
        isPlaying={remaining > 0}
        duration={seconds}
        initialRemainingTime={remaining}
        size={24}
        strokeWidth={5}
        strokeLinecap='butt'
        colors={remaining > 0 ? '#ffffff' : '#211c1b'}
        trailColor='#211c1b'
      >
        {({ remainingTime }) => (
          <span
            role='timer'
            aria-label={`${remaining > 0 ? remainingTime : 0} seconds remaining`}
          />
        )}
      </CountdownCircleTimer>
    </div>
  );
}
