'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

export default function Counter({ value, active, es }: { value: number; active?: boolean; es: boolean }) {
  const element = useRef<HTMLElement>(null);
  const visible = useInView(element, { once: true });
  const enabled = active ?? visible;
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(value);
  const previous = useRef(0);
  useEffect(() => {
    if (!enabled || reduced) return;
    const controls = animate(previous.current, value, {
      duration: 1.3, ease: 'easeOut',
      onUpdate(n) { previous.current = Math.round(n); setShown(previous.current); }
    });
    return () => controls.stop();
  }, [enabled, reduced, value]);
  return <b ref={element}>{(reduced ? value : shown).toLocaleString(es ? 'es-PE' : 'en-US')}</b>;
}
