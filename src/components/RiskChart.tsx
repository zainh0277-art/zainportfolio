'use client';

import { useState } from 'react';
import { chips } from '@/data/site';

const W = 640, H = 440, L = 58, R = 24, T = 20, B = 62;
const x = (vol: number) => L + ((vol - 34) / (56 - 34)) * (W - L - R);
const y = (cagr: number) => H - B - ((cagr + 10) / 90) * (H - T - B);
const signed = (n: number) => `${n < 0 ? '−' : ''}${Math.abs(n).toFixed(1)}%`;

export default function RiskChart() {
  const [picked, setPicked] = useState('NVDA');
  const chosen = chips.find(c => c.ticker === picked)!;

  return (
    <figure className="risk">
      <figcaption>Yearly return against how much the price moved, 2021 to 2025</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Scatter chart of five chip companies. The table under it has the same numbers.">
        {[0, 20, 40, 60, 80].map(t => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} className={t === 0 ? 'zero' : 'grid'} />
            <text x={L - 10} y={y(t) + 5} textAnchor="end">{t}%</text>
          </g>
        ))}
        {[35, 40, 45, 50, 55].map(t => <text key={t} x={x(t)} y={H - B + 26} textAnchor="middle">{t}%</text>)}
        <text x={(L + W - R) / 2} y={H - 8} textAnchor="middle" className="axis">Volatility (more risk to the right)</text>
        {chips.map(c => {
          const left = c.ticker === 'NVDA' || c.ticker === 'AMD';
          return (
            <g
              key={c.ticker}
              className="dot"
              role="button"
              tabIndex={0}
              aria-pressed={c.ticker === picked}
              aria-label={`${c.name}: return ${signed(c.cagr)} a year, volatility ${c.vol}%`}
              onClick={() => setPicked(c.ticker)}
              onFocus={() => setPicked(c.ticker)}
              onPointerEnter={() => setPicked(c.ticker)}
              onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setPicked(c.ticker); } }}
            >
              <circle cx={x(c.vol)} cy={y(c.cagr)} r="30" className="hit" />
              <circle cx={x(c.vol)} cy={y(c.cagr)} r={c.ticker === picked ? 13 : 9} className="mark" />
              <text x={x(c.vol) + (left ? -20 : 20)} y={y(c.cagr) + (c.ticker === 'INTC' ? 12 : 6)} textAnchor={left ? 'end' : 'start'} className="name">{c.name}</text>
            </g>
          );
        })}
      </svg>
      <p className="readout" aria-live="polite">
        <b>{chosen.name}</b> returned {signed(chosen.cagr)} a year. Its worst fall from a peak was {Math.abs(chosen.fall).toFixed(1)}%.
      </p>
      <details>
        <summary>See all the numbers</summary>
        <div className="scroll" tabIndex={0} role="region" aria-label="Return and risk of the five companies">
          <table>
            <thead><tr><th scope="col">Company</th><th scope="col">Return a year</th><th scope="col">Volatility</th><th scope="col">Worst fall</th></tr></thead>
            <tbody>{chips.map(c => <tr key={c.ticker}><th scope="row">{c.name}</th><td>{signed(c.cagr)}</td><td>{c.vol.toFixed(1)}%</td><td>{signed(c.fall)}</td></tr>)}</tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
