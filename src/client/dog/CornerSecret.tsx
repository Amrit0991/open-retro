import { type ReactNode, useEffect, useState } from 'react';

export function CornerSecret({ children }: { children: ReactNode }) {
  const [revealed, setRevealed] = useState(false);
  // Listen without placing an invisible control over the board.
  useEffect(() => {
    if (revealed) return;
    let count = 0,
      previous = 0;
    function corner(event: MouseEvent) {
      const clientWidth = document.documentElement.clientWidth || window.innerWidth;
      const clientHeight = document.documentElement.clientHeight || window.innerHeight;
      if (
        (event.target instanceof Element &&
          event.target.closest(
            'button, a, input, textarea, select, [contenteditable], .card, [role="dialog"]',
          )) ||
        event.clientX < clientWidth - 76 ||
        event.clientY < clientHeight - 76 ||
        event.button !== 0
      ) {
        count = 0;
        return;
      }
      if (event.timeStamp - previous > 450) count = 0;
      previous = event.timeStamp;
      if (++count === 3) setRevealed(true);
    }
    document.addEventListener('click', corner, true);
    return () => document.removeEventListener('click', corner, true);
  }, [revealed]);
  return revealed ? children : null;
}
