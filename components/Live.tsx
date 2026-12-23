'use client';

import { useEffect, useState } from 'react';
import { now } from './clock';
import { recitation } from './rings';

function useClock<T>(read: () => T, initial: T) {
  const [value, setValue] = useState(initial);
  useEffect(() => {
    const update = () => setValue(read());
    update();
    const timer = setInterval(update, 100);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return value;
}

/** The verse that's under the hand right now. */
export function Verse() {
  const i = useClock(() => {
    const t = (now() / 1000) % recitation.length;
    return Math.max(0, recitation.verses.findLastIndex((v) => v.start <= t));
  }, 0);
  return (
    <figure className="verse">
      <p lang="ar" dir="rtl">
        {recitation.verses[i].text}
      </p>
      <figcaption>
        Verse {i + 1} of {recitation.verses.length}
      </figcaption>
    </figure>
  );
}

/** The time in Rotterdam. */
export function RotterdamTime() {
  const time = useClock(
    () => new Date(now()).toLocaleTimeString('en-GB', { timeZone: 'Europe/Amsterdam', hour: '2-digit', minute: '2-digit' }),
    '',
  );
  return <>{time && ` It’s ${time} there now, which is where the hand is.`}</>;
}
