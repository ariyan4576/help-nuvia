import { useEffect, useRef, useState } from 'react';

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Reveals `text` gradually. With enabled=false (or reduced motion) it shows everything at once. */
export function useTypewriterText(text: string, enabled: boolean, onDone?: () => void): string {
  const [count, setCount] = useState(enabled ? 0 : text.length);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    if (!enabled) {
      setCount(text.length);
      return;
    }
    if (prefersReducedMotion()) {
      setCount(text.length);
      onDoneRef.current?.();
      return;
    }

    // Array.from keeps Bengali conjunct letters from being split
    const chars = Array.from(text);
    // Even long answers finish in about 2.5 seconds
    const step = Math.max(1, Math.ceil(chars.length / 90));
    let index = 0;

    const timer = window.setInterval(() => {
      index += step;
      if (index >= chars.length) {
        window.clearInterval(timer);
        setCount(text.length);
        onDoneRef.current?.();
      } else {
        setCount(chars.slice(0, index).join('').length);
      }
    }, 28);

    return () => window.clearInterval(timer);
  }, [text, enabled]);

  return text.slice(0, count);
}
