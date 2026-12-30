'use client';

import { useState } from 'react';
import { ffcYears } from '@/data/site';

type Key = 'revenue' | 'profit' | 'margin' | 'eps';
type Measure = { key: Key; label: string; unit: string; show: (n: number) => string; full: (n: number) => string };

const measures: Measure[] = [
  { key: 'revenue', label: 'Revenue', unit: 'PKR billion', show: n => n.toFixed(0), full: n => `Revenue was PKR ${n.toFixed(1)} billion` },
  { key: 'profit', label: 'Net profit', unit: 'PKR billion', show: n => n.toFixed(1), full: n => `Net profit was PKR ${n.toFixed(1)} billion` },
  { key: 'margin', label: 'Net margin', unit: '% of revenue', show: n => `${n.toFixed(1)}%`, full: n => `The company kept ${n.toFixed(1)}% of its revenue as profit` },
  { key: 'eps', label: 'EPS', unit: 'PKR for each share', show: n => n.toFixed(1), full: n => `Each share earned PKR ${n.toFixed(2)}` },
];

function change(measure: Measure, index: number) {
  if (index === 0) return 'the first year in this data';
  const now = ffcYears[index][measure.key];
  const before = ffcYears[index - 1][measure.key];
  if (measure.key === 'margin') {
    const points = now - before;
    return `${points >= 0 ? 'up' : 'down'} ${Math.abs(points).toFixed(1)} points from ${ffcYears[index - 1].year}`;
  }
  const growth = (now / before - 1) * 100;
  return `${growth >= 0 ? 'up' : 'down'} ${Math.abs(growth).toFixed(0)}% from ${ffcYears[index - 1].year}`;
}

export default function CompanyPanel() {
  const [key, setKey] = useState<Key>('revenue');
  const [picked, setPicked] = useState(ffcYears.length - 1);
  const measure = measures.find(m => m.key === key)!;
  const top = Math.max(...ffcYears.map(y => y[key]));
  const chosen = ffcYears[picked];

  return (
    <div className="panel">
      <h2>Fauji Fertilizer</h2>
      <p className="panel-unit">{measure.label}, {measure.unit}</p>
      <div className="bars" role="group" aria-label={`${measure.label} for each year. Choose a year to read it.`}>
        {ffcYears.map((y, i) => (
          <button
            key={y.year}
            type="button"
            className="bar"
            aria-pressed={i === picked}
            onClick={() => setPicked(i)}
            onPointerEnter={event => { if (event.pointerType === 'mouse') setPicked(i); }}
          >
            <span className="bar-space">
              <span className="bar-value" style={{ bottom: `${(y[key] / top) * 100}%` }}>{measure.show(y[key])}</span>
              <span className="bar-fill" style={{ height: `${(y[key] / top) * 100}%` }} />
            </span>
            <span className="bar-year">{y.year}</span>
          </button>
        ))}
      </div>
      <p className="readout" aria-live="polite">{measure.full(chosen[key])} in {chosen.year}, {change(measure, picked)}.</p>
      <div className="measures" role="group" aria-label="Choose a number">
        {measures.map(m => (
          <button key={m.key} type="button" aria-pressed={m.key === key} onClick={() => setKey(m.key)}>{m.label}</button>
        ))}
      </div>
    </div>
  );
}
