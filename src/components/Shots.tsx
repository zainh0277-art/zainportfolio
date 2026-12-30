'use client';

import { useRef, useState } from 'react';

export type Shot = { src: string; width: number; height: number; name: string; alt: string };

export default function Shots({ shots, note }: { shots: Shot[]; note?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [large, setLarge] = useState(false);
  const shot = shots[index];

  return (
    <div className="shots">
      <button type="button" className="shot-main" aria-label={`Open a larger picture: ${shot.name}`} onClick={() => { setLarge(true); dialog.current?.showModal(); }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} loading="lazy" />
      </button>
      {shots.length > 1 && (
        <div className="shot-tabs" role="group" aria-label="Choose a screen">
          {shots.map((s, i) => <button key={s.src} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>{s.name}</button>)}
        </div>
      )}
      {note && <p className="note">{note}</p>}
      <dialog ref={dialog} aria-label={shot.name} onClose={() => setLarge(false)} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <div className="dialog-bar"><strong>{shot.name}</strong><button type="button" onClick={() => dialog.current?.close()}>Close</button></div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {large && <div className="dialog-picture"><img src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} /></div>}
      </dialog>
    </div>
  );
}
