'use client';

import { useEffect, useRef } from 'react';

/** Counts up once when it scrolls into view. The real number is in the HTML, for readers without JavaScript. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const show = (n: number) => (el.textContent = Math.round(n).toLocaleString('en-US'));
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / 1400);
          show(value * (1 - (1 - t) ** 4));
          if (t < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      show(value);
    };
  }, [value]);

  return (
    <span ref={ref} aria-hidden="true">
      {value.toLocaleString('en-US')}
    </span>
  );
}
