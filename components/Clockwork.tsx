'use client';

import { useEffect, useState } from 'react';
import { now, setRunning, stopwatch } from './clock';
import { firstYear, recitation, years } from './rings';

const DAY = 86_400_000;

// How far Rotterdam's wall clock is ahead of UTC, in milliseconds.
function rotterdamOffset(time: number) {
  const parts = new Intl.DateTimeFormat('en', {
    timeZone: 'Europe/Amsterdam',
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
  }).formatToParts(time);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  const wall = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second'));
  return wall - Math.floor(time / 1000) * 1000;
}

function yearsPassed(wall: number) {
  const year = new Date(wall).getUTCFullYear();
  const start = Date.UTC(year, 0);
  return year - firstYear + (wall - start) / (Date.UTC(year + 1, 0) - start);
}

const smooth = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};

/** Turns the rings, and zooms the dial to the ring you're reading about. */
export default function Clockwork() {
  const [running, setIsRunning] = useState(true);

  useEffect(() => {
    const dial = document.getElementById('dial')!;
    const ring = (id: string) => document.getElementById(`ring-${id}`)!;
    const rings = { recitation: ring('recitation'), day: ring('day'), days: ring('days'), week: ring('week'), years: ring('years') };
    const secondHand = document.getElementById('second-hand')!;
    const lap = document.getElementById('lap')!;
    const stages = [...document.querySelectorAll<HTMLElement>('[data-radius]')];
    const phone = matchMedia('(max-width: 899px)');
    const calm = matchMedia('(prefers-reduced-motion: reduce)');

    if (calm.matches) {
      setRunning(false);
      setIsRunning(false);
    }

    const last = new Map<Element, string>();
    const set = (el: Element, attribute: string, value: string) => {
      if (last.get(el) === value) return;
      last.set(el, value);
      el.setAttribute(attribute, value);
    };
    // Rings start at the top; the hand points in from the left.
    const turn = (el: Element, fraction: number) =>
      set(el, 'transform', `rotate(${(-90 - 360 * (fraction % 1)).toFixed(2)})`);

    let offset = 0;
    let offsetAt = -Infinity;
    let zoom = 0;
    let top = NaN;

    // Sizes are only measured when the layout changes.
    let tops: number[] = [];
    let height = 0;
    let introEnd = 0;
    let pageEnd = 0;
    let size = 0;
    const measure = () => {
      tops = stages.map((s) => s.getBoundingClientRect().top + scrollY);
      height = innerHeight;
      size = dial.offsetHeight;
      introEnd = document.getElementById('intro')!.getBoundingClientRect().bottom + scrollY;
      pageEnd = document.documentElement.scrollHeight;
    };
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    addEventListener('resize', measure);
    measure();

    let frame = 0;
    const draw = () => {
      frame = requestAnimationFrame(draw);
      const time = now();

      if (Math.abs(time - offsetAt) > 60_000) {
        offset = rotterdamOffset(time);
        offsetAt = time;
      }
      const wall = time + offset;
      turn(rings.recitation, time / 1000 / recitation.length);
      turn(rings.day, wall / DAY);
      turn(rings.days, wall / DAY / 5);
      turn(rings.week, (wall / DAY + 3) / 7); // 1 January 1970 was a Thursday
      turn(rings.years, Math.min(yearsPassed(wall) / years, 0.9999));

      // During a drop the small hand is a stopwatch.
      const { startedAt, time: result } = stopwatch;
      const playing = startedAt !== null || result !== null;
      const ms = result ?? (startedAt === null ? time : startedAt === 0 ? 0 : performance.now() - startedAt);
      const second = playing ? Math.min(ms / 1000, 0.9999) : (ms / 1000) % 1;
      set(secondHand, 'transform', `rotate(${(360 * second).toFixed(1)})`);
      set(lap, 'stroke-dasharray', playing ? `${second.toFixed(4)} 1` : '0 1');

      // Zoom from one ring to the next while its section scrolls in.
      let next = Math.log(1000 / Number(stages[0].dataset.radius));
      for (let i = 1; i < stages.length; i++) {
        const progress = (scrollY + height * 0.9 - tops[i]) / (height * 0.6);
        const target = Math.log(1000 / Number(stages[i].dataset.radius));
        next += (target - next) * (calm.matches ? Number(progress > 0.5) : smooth(progress));
      }
      if (Math.abs(next - zoom) > 0.0005) {
        zoom = next;
        dial.style.setProperty('--zoom', Math.exp(zoom).toFixed(4));
      }

      // On a phone the dial sets like the sun, stays on the horizon, and comes
      // back up at the end of the page.
      if (phone.matches) {
        const horizon = height - 120;
        const lift = size * 0.85 - 120;
        const rise = Math.max(0, scrollY + height - (pageEnd - lift));
        const nextTop = Math.round(Math.min(horizon, introEnd + size * 0.04 + 12 + scrollY) - rise);
        if (nextTop !== top) {
          top = nextTop;
          dial.style.setProperty('--top', `${top}px`);
        }
      }
    };
    draw();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener('resize', measure);
    };
  }, []);

  return (
    <button
      type="button"
      className="stop"
      onClick={() => {
        setRunning(!running);
        setIsRunning(!running);
      }}
    >
      {running ? 'Stop the clock' : 'Start the clock'}
    </button>
  );
}
