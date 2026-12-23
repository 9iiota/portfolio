import { after, before } from './leadTimes';

const step = 17;
const height = 240;
const scale = height / Math.max(...before, ...after);
const zero = before.length * step;
const width = zero + after.length * step;

function Bar({ x, count, className }: { x: number; count: number; className: string }) {
  const h = count * scale;
  return <rect className={className} x={x + 1} y={height - h} width={step - 2} height={h} />;
}

export default function LeadTimeChart() {
  return (
    <figure className="chart">
      <ul className="key">
        <li className="before">1,792 flagged before the check</li>
        <li className="after">1,544 flagged after it</li>
      </ul>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Bar chart of when the model flagged each stay. Most early flags fall in the day before the first positive bedside check. Most late flags fall within half a day after it."
      >
        {before.map((count, i) => (
          <Bar key={i} className="before" x={zero - (i + 1) * step} count={count} />
        ))}
        {after.map((count, i) => (
          <Bar key={i} className="after" x={zero + i * step} count={count} />
        ))}
        <line x1="0" x2={width} y1={height} y2={height} />
      </svg>
      <div className="axis" aria-hidden="true">
        <span>3+ days early</span>
        <span style={{ left: `${(zero / width) * 100}%` }}>First check</span>
        <span>2+ days late</span>
      </div>
      <figcaption>
        When the model first flagged a stay with delirium, compared with the first positive bedside
        check. Each bar is three hours. Another 1,000 stays were never flagged.
      </figcaption>
    </figure>
  );
}
