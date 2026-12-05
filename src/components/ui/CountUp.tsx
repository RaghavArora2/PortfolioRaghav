import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/** Animates the leading number of strings like "7,000+", "12+", "~10 min". */
const CountUp = ({ value, className = '' }: { value: string; className?: string }) => {
  const reduce = useReducedMotion();
  const match = value.match(/^([^\d]*)([\d,]+)(.*)$/);
  const prefix = match ? match[1] : '';
  const raw = match ? match[2] : '';
  const target = match ? parseInt(raw.replace(/,/g, ''), 10) : 0;
  const suffix = match ? match[3] : '';
  const useComma = raw.includes(',');

  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (!match || reduce) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            const duration = 1400;
            const start = performance.now();
            const tick = (t: number) => {
              const p = Math.min((t - start) / duration, 1);
              const eased = 1 - Math.pow(1 - p, 4);
              setN(Math.round(eased * target));
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [match, reduce, target]);

  if (!match || reduce) return <span className={className}>{value}</span>;
  const shown = useComma ? n.toLocaleString('en-US') : String(n);

  return (
    <span ref={ref} className={className} aria-label={value}>
      {prefix}
      {shown}
      {suffix}
    </span>
  );
};

export default CountUp;
