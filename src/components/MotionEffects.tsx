'use client';

import { useEffect } from 'react';

/** Cards that get the pointer-following spotlight (bordered, rounded surfaces in pages). */
const CARD = ':is(div, article, li, section)[class*="border"][class*="rounded"]:not(button):not(input)';

/**
 * Global Render-style pointer effects. Mounted once in the root layout.
 * - Card spotlight: sets --mx/--my on the card under the pointer and toggles .rd-spot-on.
 */
export default function MotionEffects() {
  useEffect(() => {
    if (window.matchMedia?.('(hover: none)').matches) return;
    let current: HTMLElement | null = null;

    const clear = () => {
      if (current) current.classList.remove('rd-spot-on');
      current = null;
    };

    const onMove = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const card = target?.closest?.(CARD) as HTMLElement | null;
      // only medium/large surfaces, not tiny chips/badges
      const ok = card && card.offsetWidth > 160 && card.offsetHeight > 70 && !card.closest('aside, header, nav') ? card : null;
      if (ok !== current) {
        clear();
        current = ok;
        current?.classList.add('rd-spot-on');
      }
      if (current) {
        const r = current.getBoundingClientRect();
        current.style.setProperty('--mx', `${e.clientX - r.left}px`);
        current.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', clear);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', clear);
      clear();
    };
  }, []);

  return null;
}
