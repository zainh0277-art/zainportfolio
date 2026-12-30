'use client';

import { useEffect, useState } from 'react';
import { nav } from '@/data/site';

export default function TopBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <header className={scrolled ? 'top solid' : 'top'}>
      <div className="wrap top-row">
        <a href="#main-content" className="brand"><i>&lt;</i>Zain <i>Hassan/&gt;</i></a>
        <nav aria-label="Main navigation">
          {nav.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
      </div>
    </header>
  );
}
