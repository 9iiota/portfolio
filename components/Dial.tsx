import face from '@/images/face.webp';
import { after, before } from './leadTimes';
import { firstYear, prayers, recitation, years } from './rings';

// The dial is drawn once, here, on the server. Every ring starts at the top
// and runs clockwise; Clockwork turns them so that "now" sits under the hand.

const point = (r: number, turn: number) => {
  const a = (turn - 0.25) * 2 * Math.PI;
  return `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
};

function piece(inner: number, outer: number, from: number, to: number) {
  const large = to - from > 0.5 ? 1 : 0;
  return (
    `M${point(outer, from)}A${outer} ${outer} 0 ${large} 1 ${point(outer, to)}` +
    `L${point(inner, to)}A${inner} ${inner} 0 ${large} 0 ${point(inner, from)}Z`
  );
}

const Band = ({ inner, outer, className }: { inner: number; outer: number; className: string }) => (
  <circle r={(inner + outer) / 2} className={className} strokeWidth={outer - inner} fill="none" />
);

function Label({ id, r, at, size, className, children }: {
  id: string;
  r: number;
  at: number;
  size: number;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <path id={id} d={`M${point(r, at - 0.24)}A${r} ${r} 0 0 1 ${point(r, at + 0.24)}`} fill="none" />
      <text className={className} fontSize={size} textAnchor="middle">
        <textPath href={`#${id}`} startOffset="50%">
          {children}
        </textPath>
      </text>
    </>
  );
}

const count = (n: number) => Array.from({ length: n }, (_, i) => i);
const sunrise = prayers[1].at;
const sunset = prayers[4].at;
const isDay = (hour: number) => hour >= sunrise && hour < sunset;

/** The outer radius of each ring. The page zooms to these. */
export const radii = { second: 324, recitation: 442, day: 560, days: 688, week: 782, years: 1000 };

export default function Dial() {
  const leadTimes = [...before].reverse().concat(after);
  const most = Math.max(...leadTimes);

  return (
    <div className="dial" id="dial">
      <div className="disc">
        <svg viewBox="-1000 -1000 2000 2000" role="img" aria-label="Burak smiling in the middle of a dial with six turning rings">
          <g className="zoom">
            <circle r="850" className="ground" />

            <g id="ring-years">
              {count(years).map((i) => (
                <g key={i}>
                  <path
                    d={piece(796, 1000, i / years, (i + (i < years - 1 ? 1.004 : 1)) / years)}
                    className={i === years - 1 ? 'open' : i % 2 ? 'red-b' : 'red-a'}
                  />
                  <Label id={`y${i}`} r={927} at={(i + 0.5) / years} size={64} className={i === years - 1 ? 'on-open' : 'on-red'}>
                    {firstYear + i}
                  </Label>
                </g>
              ))}
              {/* Until the end of 2026; the hand covers the seam from then on. */}
              <path d={piece(804, 850, 0.7 / years, 7 / years)} className="ink" />
              <Label id="study" r={814} at={2.1 / years} size={36} className="on-ink">
                Computer science
              </Label>
              <path d={piece(858, 904, 0, 1 / years)} className="ink" />
              <Label id="iko" r={868} at={0.5 / years} size={36} className="on-ink">
                ikoProxies
              </Label>
              <path d={piece(858, 904, 3 / years, 5 / years)} className="ink" />
              <Label id="thorix" r={868} at={4 / years} size={36} className="on-ink">
                Thorix and CandyVillage
              </Label>
            </g>

            <g id="ring-week">
              <Band inner={702} outer={784} className="peach-line" />
              {count(56).map((i) => (
                <path key={i} d={piece(702, 724, i / 56, (i + 0.5) / 56)} className="red-a" />
              ))}
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((d, i) => (
                <Label key={d} id={d} r={743} at={(i + 0.5) / 7} size={36} className="on-peach">
                  {d}
                </Label>
              ))}
            </g>

            <g id="ring-days">
              <Band inner={574} outer={690} className="green-line" />
              {leadTimes.map((n, i) => (
                <path
                  key={i}
                  d={piece(578, 578 + (106 * n) / most, (i + 0.1) / leadTimes.length, (i + 0.9) / leadTimes.length)}
                  className={i < before.length ? 'early' : 'late'}
                />
              ))}
              <Label id="early" r={648} at={0.26} size={30} className="on-green">
                Before the check
              </Label>
              <Label id="late" r={648} at={0.84} size={30} className="on-green">
                After it
              </Label>
            </g>

            <g id="ring-day">
              <Band inner={456} outer={562} className="navy-line" />
              <path d={piece(456, 562, sunrise / 24, sunset / 24)} className="gold" />
              {count(24).map((h) => (
                <Label key={h} id={`h${h}`} r={466} at={h / 24} size={23} className={isDay(h) ? 'on-gold' : 'on-navy'}>
                  {h}
                </Label>
              ))}
              {prayers.map((p) => (
                <g key={p.name}>
                  <path
                    d={piece(496, 562, p.at / 24 - 0.0014, p.at / 24 + 0.0014)}
                    className={isDay(p.at) ? 'navy' : 'gold'}
                  />
                  <Label
                    id={p.name}
                    r={517}
                    at={p.at / 24 + 0.007 + p.name.length * 0.0037}
                    size={34}
                    className={isDay(p.at) ? 'on-gold' : 'on-navy'}
                  >
                    {p.name}
                  </Label>
                </g>
              ))}
            </g>

            <g id="ring-recitation">
              <Band inner={338} outer={444} className="ink-line" />
              {recitation.verses.map(({ start }, i) => {
                const end = recitation.verses[i + 1]?.start ?? recitation.end;
                return (
                  <g key={start}>
                    <path
                      d={piece(338, 444, start / recitation.length + 0.003, end / recitation.length - 0.003)}
                      className="orange"
                    />
                    <Label id={`v${i}`} r={373} at={(start + end) / 2 / recitation.length} size={52} className="on-orange">
                      {i + 1}
                    </Label>
                  </g>
                );
              })}
            </g>

            {/* The scale stands still here and a hand goes round it instead, once a second. */}
            <g transform="rotate(-90)">
              <Band inner={226} outer={326} className="peach-line" />
              <circle id="lap" r="276" className="lap" strokeWidth="100" fill="none" pathLength="1" strokeDasharray="0 1" transform="rotate(-90)" />
              {count(50).map((i) => (
                <path key={i} d={piece(i % 5 ? 310 : 296, 326, i / 50 - 0.0016, i / 50 + 0.0016)} className="ink" />
              ))}
              {count(10).map((i) => (
                <Label key={i} id={`ms${i}`} r={252} at={i / 10} size={31} className="on-peach">
                  {i * 100}
                </Label>
              ))}
              <g id="second-hand">
                <path d="M-6 -216H6L3 -326H-3Z" className="red-a" />
                <circle cy="-311" r="15" className="red-a" />
              </g>
            </g>

            <g className="face">
              <circle r="216" className="teal" />
              <clipPath id="face">
                <circle r="216" />
              </clipPath>
              <image href={face.src} x="-208" y="-190" width="410" clipPath="url(#face)" />
            </g>
          </g>
        </svg>
      </div>
      <div className="hand" />
    </div>
  );
}
