import React, { useRef } from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
  spotlight?: boolean;
}

/** Card with an optional cursor-following spotlight on hover. */
const Card = ({ children, className = '', interactive = false, spotlight = true }: CardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <div
      ref={ref}
      onMouseMove={spotlight ? onMove : undefined}
      className={`group/card relative overflow-hidden rounded-lg border border-hairline bg-elevated shadow-card transition-all duration-300 ease-standard ${
        interactive ? 'hover:-translate-y-1 hover:border-accent/40 hover:shadow-card-hover' : ''
      } ${className}`}
    >
      {spotlight && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
          style={{
            background:
              'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgb(var(--color-accent) / 0.08), transparent 60%)',
          }}
        />
      )}
      <div className="relative">{children}</div>
    </div>
  );
};

export default Card;
