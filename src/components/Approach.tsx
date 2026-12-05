import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Compass, FileText, Layers, Rocket, LineChart } from 'lucide-react';
import Section from './ui/Section';
import Reveal from './ui/Reveal';
import Card from './ui/Card';

const LOOP = [
  {
    icon: Compass,
    title: 'Discover',
    body: 'Sit with users and map the workflow. Find where time actually leaks.',
    example: 'Talked to coaches about how they build meal plans and watched where they slowed down.',
  },
  {
    icon: FileText,
    title: 'Define',
    body: 'Write the PRD and user stories. Prioritize with RICE or MoSCoW, and say no out loud.',
    example: 'Turned the repetitive steps into problems to fix, ranked by how often coaches hit them.',
  },
  {
    icon: Layers,
    title: 'Design',
    body: 'Sketch flows in Figma. For AI, decide what the model drafts and what the human approves.',
    example: 'Reworked the flow around a recipe library, a weekly calendar and AI drafts.',
  },
  {
    icon: Rocket,
    title: 'Deliver',
    body: 'Run the sprint with engineering, QA and DevOps. Ship small, ship often.',
    example: 'Shipped it in small releases with engineering and QA.',
  },
  {
    icon: LineChart,
    title: 'Measure',
    body: 'Read the feedback and the usage, then go around the loop again.',
    example: 'Collected coach feedback after each release and went around again. That is how most features I lead get better.',
  },
];

/** Auto-advancing feedback loop. Click a node to pin it. */
const LoopWheel = () => {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (paused || reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % LOOP.length), 2800);
    return () => clearInterval(t);
  }, [paused, reduce]);
  const step = LOOP[i];
  const StepIcon = step.icon;
  const R = 120;

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <div className="relative mx-auto h-[300px] w-[300px]">
        <svg viewBox="0 0 300 300" className="absolute inset-0 h-full w-full">
          <circle cx="150" cy="150" r={R} fill="none" stroke="rgb(var(--color-border))" strokeWidth="2" strokeDasharray="4 6" />
          <motion.circle
            cx="150"
            cy="150"
            r={R}
            fill="none"
            stroke="url(#loopGrad)"
            strokeWidth="3"
            strokeLinecap="round"
            transform="rotate(-90 150 150)"
            animate={{ pathLength: (i + 1) / LOOP.length }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
          <defs>
            <linearGradient id="loopGrad" x1="0" x2="1">
              <stop offset="0%" stopColor="rgb(var(--color-accent))" />
              <stop offset="100%" stopColor="rgb(var(--color-highlight))" />
            </linearGradient>
          </defs>
        </svg>
        {LOOP.map((s, k) => {
          const a = (k / LOOP.length) * Math.PI * 2 - Math.PI / 2;
          const x = 150 + R * Math.cos(a);
          const y = 150 + R * Math.sin(a);
          const Icon = s.icon;
          const on = k === i;
          return (
            <button
              key={s.title}
              onClick={() => {
                setI(k);
                setPaused(true);
              }}
              aria-label={s.title}
              style={{ left: x, top: y }}
              className={`absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                on ? 'scale-110 border-accent bg-accent text-white shadow-card-hover' : 'border-hairline bg-elevated text-muted hover:text-accent'
              }`}
            >
              <Icon className="h-5 w-5" />
            </button>
          );
        })}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="font-mono text-[10px] uppercase tracking-wider text-muted">Step {i + 1}</p>
          <AnimatePresence mode="wait">
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="font-display text-2xl font-bold text-ink"
            >
              {step.title}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="p-6 sm:p-7" spotlight={false}>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-accent-weak text-accent">
              <StepIcon className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-2xl font-bold tracking-tight">{step.title}</h3>
            <p className="mt-2 text-body">{step.body}</p>
            <div className="mt-5 rounded-lg border border-dashed border-accent/40 bg-accent-weak/60 p-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
                Example · meal planning workflow
              </p>
              <p className="mt-1.5 text-sm text-ink">{step.example}</p>
            </div>
            <p className="mt-4 text-xs text-muted">{paused ? 'Pinned. Click any step.' : 'Auto-playing. Click a step to pin it.'}</p>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

const SKILLS = [
  {
    group: 'Product',
    items: ['User research', 'Requirement gathering', 'PRDs', 'User stories', 'RICE · MoSCoW', 'Roadmapping', 'Agile', 'Sprint planning'],
  },
  {
    group: 'AI',
    items: ['LLM workflow design', 'Human-in-the-loop UX', 'AI evals', 'Prototyping with Cursor & Claude', 'Git', 'Postman'],
  },
  { group: 'Design', items: ['Figma', 'Stitch', 'Wireframing', 'User flows', 'UX collaboration'] },
  {
    group: 'Analytics & Ops',
    items: ['Product analytics', 'SQL', 'Power BI', 'Google Sheets', 'Apps Script', 'Incident management'],
  },
];

const Approach = () => (
  <Section
    id="approach"
    number="07"
    kicker="How I work"
    title={
      <>
        Research, ship, listen,{' '}
        <span className="font-serif font-normal italic text-gradient">repeat</span>
      </>
    }
    subtitle="Every feature I lead goes around this loop more than once. Coach feedback after each release decides what changes next."
  >
    <LoopWheel />

    <div className="mt-14 grid gap-6 lg:grid-cols-12">
      <Reveal className="lg:col-span-8">
        <Card className="h-full p-6 sm:p-7">
          <p className="font-mono text-kicker uppercase text-muted">Toolkit</p>
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            {SKILLS.map((g) => (
              <div key={g.group}>
                <h3 className="text-sm font-semibold text-ink">{g.group}</h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {g.items.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-hairline bg-canvas px-2.5 py-1 text-xs text-body transition-colors hover:border-accent/50 hover:text-ink"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </Reveal>
      <Reveal delay={0.1} className="lg:col-span-4">
        <Card className="h-full bg-ink p-6 sm:p-7" spotlight={false}>
          <p className="font-mono text-kicker uppercase text-canvas/60">Off the clock</p>
          <p className="mt-4 font-serif text-2xl italic leading-snug text-canvas">
            Music, cooking, reading, travel and watching the markets.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-canvas/70">
            And building small AI tools for my own problems, which is how Zara and Khoj started.
          </p>
        </Card>
      </Reveal>
    </div>
  </Section>
);

export default Approach;
