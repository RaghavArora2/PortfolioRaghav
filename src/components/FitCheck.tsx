import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, Bot, Users, Building2, Wrench, ArrowRight } from 'lucide-react';
import Section from './ui/Section';
import Reveal from './ui/Reveal';
import { scrollToId } from '../lib/site';

const NEEDS = [
  {
    icon: Bot,
    label: 'Ship an AI feature people actually use',
    proof: [
      'Led Coach AI from problem to launch: 15–20 min meal plans down to ~10 min.',
      'Available to 7,000+ coaches, with 5,000+ meal plans generated.',
      'Designed propose, preview, apply so every AI draft waits for human approval.',
    ],
    jump: 'coach-ai',
    jumpLabel: 'See the Coach AI story',
  },
  {
    icon: Users,
    label: 'Get engineering shipping faster',
    proof: [
      'Lead 12+ engineers across backend, frontend, mobile, QA and DevOps.',
      'Took 25+ features from PRD to production.',
      'Coordinated 200+ production deployments.',
    ],
    jump: 'journey',
    jumpLabel: 'See my journey',
  },
  {
    icon: Building2,
    label: 'Handle big clients without dropping the ball',
    proof: [
      'Handled RebootGut’s custom platform for their dietitian team, from scope to rollout.',
      'Handled a custom athlete management platform for a sports academy.',
      '200+ client engagements and 100+ white-label apps delivered.',
      
    ],
    jump: 'enterprise',
    jumpLabel: 'See the enterprise builds',
  },
  {
    icon: Wrench,
    label: 'Prototype before burning a sprint',
    proof: [
      'Built Zara, a private AI second brain that is live on web and Telegram.',
      'Built Khoj, Hinglish product search with a 120-query test set.',
      'I prototype with Cursor and Claude, so engineers get something to react to.',
    ],
    jump: 'work',
    jumpLabel: 'See what I’ve built',
  },
];

const FitCheck = () => {
  const [pick, setPick] = useState<number | null>(0);
  const n = pick === null ? null : NEEDS[pick];

  return (
    <Section
      id="fit"
      number="06"
      kicker="Fit check · 10 seconds"
      band
      title={
        <>
          Hiring a PM? <span className="font-serif font-normal italic text-gradient">Tell me what you need.</span>
        </>
      }
      subtitle="Pick the problem you’re hiring for. I’ll show you the receipts."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="grid gap-3 lg:col-span-5">
          {NEEDS.map((x, i) => {
            const Icon = x.icon;
            const on = pick === i;
            return (
              <Reveal key={x.label} delay={i * 0.05}>
                <button
                  onClick={() => setPick(i)}
                  className={`flex w-full items-center gap-3 rounded-lg border px-4 py-4 text-left transition-all duration-200 ${
                    on
                      ? 'border-accent bg-elevated shadow-card-hover'
                      : 'border-hairline bg-elevated/60 hover:-translate-y-0.5 hover:border-accent/40'
                  }`}
                >
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md ${
                      on ? 'bg-accent text-white' : 'bg-accent-weak text-accent'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-semibold text-ink">{x.label}</span>
                </button>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="relative h-full min-h-[320px] overflow-hidden rounded-xl bg-ink p-7 text-canvas sm:p-9">
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/40 blur-[90px]" />
            <AnimatePresence mode="wait">
              {n ? (
                <motion.div
                  key={pick}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="relative"
                >
                  <p className="inline-flex items-center gap-2 rounded-full bg-success/20 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-success">
                    <Sparkles className="h-3.5 w-3.5" /> Strong match
                  </p>
                  <h3 className="mt-4 text-2xl font-bold leading-snug text-canvas">{n.label}</h3>
                  <ul className="mt-5 space-y-3">
                    {n.proof.map((p, i) => (
                      <motion.li
                        key={p}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + i * 0.1 }}
                        className="flex gap-3 text-canvas/85"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-highlight" />
                        {p}
                      </motion.li>
                    ))}
                  </ul>
                  <button
                    onClick={() => scrollToId(n.jump)}
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-canvas px-4 py-2 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
                  >
                    {n.jumpLabel} <ArrowRight className="h-4 w-4" />
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative flex h-full min-h-[260px] flex-col items-start justify-center"
                >
                  <p className="font-serif text-3xl italic leading-snug text-canvas">
                    ← Pick a problem.
                    <br />
                    Get the evidence, not the adjectives.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </Section>
  );
};

export default FitCheck;
