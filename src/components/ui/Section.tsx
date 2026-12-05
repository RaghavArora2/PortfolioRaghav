import React from 'react';
import Container from './Container';
import Reveal from './Reveal';

interface SectionProps {
  id: string;
  number?: string;
  kicker?: string;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  band?: boolean;
  children: React.ReactNode;
  className?: string;
}

const Section = ({ id, number, kicker, title, subtitle, band = false, children, className = '' }: SectionProps) => (
  <section id={id} className={`relative py-20 sm:py-24 lg:py-28 ${band ? 'bg-surface' : 'bg-canvas'} ${className}`}>
    <Container>
      {(kicker || title || subtitle) && (
        <Reveal className="mb-10 max-w-3xl sm:mb-14">
          {(number || kicker) && (
            <p className="mb-4 flex items-center gap-3 font-mono text-kicker uppercase text-muted">
              {number && <span className="text-accent">{number}</span>}
              {number && kicker && <span className="h-px w-8 bg-hairline" />}
              {kicker}
            </p>
          )}
          {title && (
            <h2 className="text-3xl font-bold leading-[1.1] tracking-tight sm:text-[44px]">{title}</h2>
          )}
          {subtitle && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-body">{subtitle}</p>}
        </Reveal>
      )}
      {children}
    </Container>
  </section>
);

export default Section;
