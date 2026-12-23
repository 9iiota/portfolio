'use client';

import { useEffect, useRef, useState } from 'react';
import { stopwatch } from './clock';

type State = 'idle' | 'waiting' | 'open' | 'sold' | 'early';

const text: Record<State, string> = {
  idle: 'Start a drop',
  waiting: 'Wait for it',
  open: 'Buy',
  sold: 'Try again',
  early: 'Try again',
};

/** A sneaker drop: be faster than a one-line bot, which is really running. */
export default function Drop() {
  const [state, setState] = useState<State>('idle');
  const [times, setTimes] = useState({ you: 0, bot: 0 });
  const button = useRef<HTMLButtonElement>(null);
  const openedAt = useRef(0);
  const bot = useRef<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pressed = useRef(false);

  useEffect(() => {
    const drop = button.current!;
    const buy = () => {
      if ('open' in drop.dataset) bot.current ??= performance.now() - openedAt.current;
    };
    const observer = new MutationObserver(buy);
    observer.observe(drop, { attributes: true });
    return () => {
      observer.disconnect();
      clearTimeout(timer.current);
      stopwatch.startedAt = stopwatch.time = null;
    };
  }, []);

  function start() {
    delete button.current!.dataset.open;
    bot.current = null;
    stopwatch.time = null;
    stopwatch.startedAt = 0;
    setState('waiting');
    timer.current = setTimeout(() => {
      openedAt.current = performance.now();
      button.current!.dataset.open = '';
      stopwatch.startedAt = openedAt.current;
      setState('open');
    }, 1500 + Math.random() * 2500);
  }

  function press() {
    if (state === 'waiting') {
      clearTimeout(timer.current);
      stopwatch.startedAt = null;
      setState('early');
    } else if (state === 'open') {
      const you = performance.now() - openedAt.current;
      stopwatch.startedAt = null;
      stopwatch.time = you;
      setTimes({ you, bot: bot.current ?? 0 });
      setState('sold');
    } else {
      start();
    }
  }

  return (
    <div className="drop">
      <button
        ref={button}
        type="button"
        className={state}
        // A click only counts once the finger comes back up, which isn't fair in a race.
        onPointerDown={() => {
          pressed.current = state === 'waiting' || state === 'open';
          if (pressed.current) press();
        }}
        onClick={() => {
          if (!pressed.current) press();
          pressed.current = false;
        }}
      >
        {text[state]}
      </button>
      <p role="status">
        {state === 'idle' && 'It opens at a random moment. Press Buy as soon as it does.'}
        {state === 'waiting' && 'Not open yet.'}
        {state === 'open' && 'It’s open!'}
        {state === 'early' && 'Too early, it wasn’t open yet.'}
        {state === 'sold' && (
          <>
            Sold out. You took <strong>{Math.round(times.you).toLocaleString('en')} ms</strong>, the bot{' '}
            <strong>{times.bot < 1 ? 'less than 1' : Math.round(times.bot)} ms</strong>.
          </>
        )}
      </p>
    </div>
  );
}
