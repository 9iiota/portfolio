// The one clock everything on the page reads, so the rings and the text next
// to them always agree. Stopping it freezes them all; starting it again jumps
// back to the real time.
let stoppedAt: number | null = null;

export const now = () => stoppedAt ?? Date.now();

export function setRunning(running: boolean) {
  stoppedAt = running ? null : now();
}

// Milliseconds on the stopwatch in the smallest ring during a drop.
// Null means nobody is playing and it just goes round.
export const stopwatch: { startedAt: number | null; time: number | null } = {
  startedAt: null,
  time: null,
};
