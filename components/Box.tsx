'use client';

import { useId, useState } from 'react';
import Barcode from './Barcode';

type Props = {
  /** Sets the box's colours, see globals.css. */
  look: 'plum' | 'clinic' | 'mint' | 'candy';
  name: string;
  summary: string;
  /** The row where a shoebox has its sizes. */
  facts: string[];
  code: string;
  startOpen?: boolean;
  children: React.ReactNode;
};

export default function Box({ look, name, summary, facts, code, startOpen, children }: Props) {
  const [open, setOpen] = useState(!!startOpen);
  const id = useId();

  return (
    <li className={`box ${look}`} data-open={open}>
      <div className="lid" />
      <div className="front">
        <h3 className="print">{name}</h3>
        <div className="label">
          <p>{summary}</p>
          <ul className="facts">
            {facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <div className="label-foot">
            <Barcode text={code} />
            <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
              {open ? 'Close' : 'Open'}
              <span className="hidden"> {name}</span>
            </button>
          </div>
        </div>
      </div>
      <div className="inside" id={id}>
        <div className="clip">
          <div className="tissue">{children}</div>
        </div>
      </div>
    </li>
  );
}
