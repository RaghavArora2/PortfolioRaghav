import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { Check, Clock, Dumbbell, CalendarCheck, Bell, Salad, Search, PenTool, Rocket, ShieldCheck } from 'lucide-react';
import Section from './ui/Section';
import Reveal from './ui/Reveal';
import Card from './ui/Card';
import CountUp from './ui/CountUp';
import { wz } from '../lib/wz';

const STEPS = [
  {
    icon: Search,
    img: '/screens/09-meal-plan-detail.webp',
    caption: 'A full meal plan: every meal, macro and ingredient used to be entered by hand',
    title: 'Found the real bottleneck',
    body: 'Coaches were spending 15–20 minutes building each client meal plan by hand. I mapped their workflow step by step to see where the time went.',
  },
  {
    icon: PenTool,
    img: '/screens/03-coach-ai-home.webp',
    caption: 'Coach AI home: it surfaces which clients need a plan, a lab or a check-in',
    title: 'Designed the experience',
    body: 'Designed the flow in Figma around how coaches already work, so the AI fits into their day instead of asking them to learn a new tool.',
  },
  {
    icon: Rocket,
    img: '/screens/04-coach-ai-meal-plan-draft.webp',
    caption: 'One request in, a full weekly plan drafted on the right, marked Pending',
    title: 'Led it to launch',
    body: 'Wrote the requirements and led development end to end with engineering, from first prototype to a feature every coach on the platform can use.',
  },
  {
    icon: ShieldCheck,
    img: '/screens/07-client-profile-ai-nudge.webp',
    caption: 'Coach AI offers help inside the client profile, and nothing changes without the coach',
    title: 'Kept coaches in control',
    body: 'Designed a propose, preview, apply flow: one message can ask for several actions, and every AI draft waits for the coach to approve it before it touches client data.',
  },
];

/** Animated "before vs after" time bars. */
const TimeBars = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const reduce = useReducedMotion();
  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <div ref={ref} className="space-y-5">
      <div>
        <div className="mb-2 flex items-baseline justify-between text-sm">
          <span className="text-muted">Before · building a plan by hand</span>
          <span className="font-mono font-semibold text-ink">15–20 min</span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-surface">
          <motion.div
            className="h-full rounded-full bg-muted/50"
            initial={{ width: reduce ? '100%' : 0 }}
            animate={inView ? { width: '100%' } : {}}
            transition={{ duration: 1.2, ease }}
          />
        </div>
      </div>
      <div>
        <div className="mb-2 flex items-baseline justify-between text-sm">
          <span className="text-muted">After · with Coach AI</span>
          <span className="font-mono font-semibold text-accent">~10 min</span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-surface">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-accent to-highlight"
            initial={{ width: reduce ? '57%' : 0 }}
            animate={inView ? { width: '57%' } : {}}
            transition={{ duration: 1.2, ease, delay: 0.5 }}
          />
        </div>
      </div>
    </div>
  );
};

type Action = { icon: typeof Salad; label: string; detail: string };

const SCENARIOS: { prompt: string; actions: Action[] }[] = [
  {
    prompt: 'Make a veg meal plan and a workout for this client, book a check-in on Friday and remind them to drink water.',
    actions: [
      { icon: Salad, label: 'Meal plan', detail: '7-day vegetarian plan drafted' },
      { icon: Dumbbell, label: 'Workout', detail: '3 sessions a week drafted' },
      { icon: CalendarCheck, label: 'Appointment', detail: 'Check-in on Friday, 6 PM' },
      { icon: Bell, label: 'Reminder', detail: 'Water reminder, every 2 hours' },
    ],
  },
  {
    prompt: "Create this week's plans for my new client and book tomorrow's follow-up.",
    actions: [
      { icon: Salad, label: 'Meal plan', detail: 'Weekly plan drafted from goals and preferences' },
      { icon: Dumbbell, label: 'Workout', detail: 'Beginner home routine drafted' },
      { icon: CalendarCheck, label: 'Appointment', detail: 'Online follow-up, tomorrow 10 AM' },
    ],
  },
  {
    prompt: 'Nudge everyone who skipped logging meals this week.',
    actions: [{ icon: Bell, label: 'Habit nudge', detail: 'Friendly reminder drafted for clients who missed logs' }],
  },
];

/** Interactive propose → preview → apply playground. Visitors approve each AI draft themselves. */
const Playground = () => {
  const [scenario, setScenario] = useState(0);
  const [approved, setApproved] = useState<boolean[]>([]);
  const [sent, setSent] = useState(false);
  const actions = SCENARIOS[scenario].actions;
  const allDone = sent && approved.filter(Boolean).length === actions.length;

  const pick = (i: number) => {
    setScenario(i);
    setApproved([]);
    setSent(false);
    setTimeout(() => setSent(true), 450);
  };

  useEffect(() => {
    const t = setTimeout(() => setSent(true), 600);
    return () => clearTimeout(t);
  }, []);

  const step = !sent ? 0 : allDone ? 2 : 1;

  return (
    <div className="rounded-lg border border-hairline bg-canvas p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Try it · pick a request</p>
        <div className="flex gap-1.5 font-mono text-[10px] uppercase tracking-wider">
          {['Propose', 'Preview', 'Apply'].map((s, i) => (
            <span
              key={s}
              className={`rounded-full px-2 py-0.5 transition-colors duration-500 ${
                i <= step ? 'bg-accent text-white' : 'bg-surface text-muted'
              }`}
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {SCENARIOS.map((_, i) => (
          <button
            key={i}
            onClick={() => pick(i)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              scenario === i
                ? 'border-accent bg-accent-weak text-accent'
                : 'border-hairline bg-elevated text-body hover:border-accent/50'
            }`}
          >
            {['Full client setup', 'New client week', 'Bulk nudge'][i]}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={scenario}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3 }}
          className="ml-auto max-w-[90%] rounded-2xl rounded-br-sm bg-ink px-4 py-3 text-sm text-canvas"
        >
          {SCENARIOS[scenario].prompt}
        </motion.div>
      </AnimatePresence>

      <div className="mt-4 min-h-[120px] space-y-2">
        {!sent && (
          <div className="flex items-center gap-2 px-1 text-xs text-muted">
            <span className="flex gap-1">
              {[0, 1, 2].map((d) => (
                <motion.span
                  key={d}
                  className="h-1.5 w-1.5 rounded-full bg-accent"
                  animate={{ opacity: [0.2, 1, 0.2] }}
                  transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
                />
              ))}
            </span>
            Coach AI is drafting…
          </div>
        )}
        {sent &&
          actions.map((a, i) => {
            const Icon = a.icon;
            const done = !!approved[i];
            return (
              <motion.div
                key={`${scenario}-${a.label}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: i * 0.1 }}
                className={`flex items-center gap-3 rounded-md border px-3 py-2.5 transition-colors duration-300 ${
                  done ? 'border-success/40 bg-success/5' : 'border-hairline bg-elevated'
                }`}
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent-weak text-accent">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-ink">{a.label}</p>
                  <p className="truncate text-xs text-muted">{a.detail}</p>
                </div>
                <button
                  onClick={() => setApproved((cur) => {
                    const next = [...cur];
                    next[i] = !next[i];
                    return next;
                  })}
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all duration-300 ${
                    done ? 'bg-success text-white' : 'border border-accent/40 bg-accent-weak text-accent hover:bg-accent hover:text-white'
                  }`}
                >
                  {done ? <Check className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                  {done ? 'Approved' : 'Approve'}
                </button>
              </motion.div>
            );
          })}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs leading-relaxed text-muted">
          {allDone ? (
            <span className="font-semibold text-success">Applied. Only now does anything touch client data.</span>
          ) : (
            'Nothing is saved until the coach approves it. AI drafts, the coach decides.'
          )}
        </p>
        {sent && !allDone && (
          <button
            onClick={() => setApproved(actions.map(() => true))}
            className="rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-canvas transition-transform hover:-translate-y-0.5"
          >
            Approve all
          </button>
        )}
      </div>
      <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-muted/80">Illustrative demo of the real flow</p>
    </div>
  );
};

/** Sticky scroll story: steps on the left, the real product screen on the right. */
const ScrollStory = () => {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }),
      { rootMargin: '-45% 0px -45% 0px' }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="mt-20 grid gap-10 lg:grid-cols-12">
      <ol className="lg:col-span-5">
        {STEPS.map((s, i) => {
          const Icon = s.icon;
          const on = active === i;
          return (
            <li
              key={s.title}
              data-i={i}
              ref={(el) => (refs.current[i] = el)}
              className="flex min-h-[46vh] flex-col justify-center py-6 lg:min-h-[60vh]"
            >
              <div className={`transition-all duration-500 ${on ? 'opacity-100' : 'opacity-35 lg:translate-x-0'}`}>
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-full border shadow-card transition-colors duration-500 ${
                    on ? 'border-accent bg-accent text-white' : 'border-hairline bg-elevated text-accent'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-4 font-mono text-xs text-muted">Step {i + 1} of {STEPS.length}</p>
                <h3 className="mt-1 text-2xl font-bold tracking-tight">{s.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-body">{s.body}</p>
                <img
                  src={wz(s.img)}
                  alt={s.caption}
                  loading="lazy"
                  className="mt-5 w-full rounded-lg border border-hairline shadow-card lg:hidden"
                />
              </div>
            </li>
          );
        })}
      </ol>
      <div className="hidden lg:col-span-7 lg:block">
        <div className="sticky top-24">
          <div className="overflow-hidden rounded-xl border border-hairline bg-elevated shadow-card-hover">
            <div className="flex items-center gap-1.5 border-b border-hairline bg-surface px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3 truncate rounded-md bg-canvas px-3 py-0.5 font-mono text-[11px] text-muted">
                app.wellnessz.in · Coach AI
              </span>
            </div>
            <div className="relative aspect-[16/10] bg-surface">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active}
                  src={wz(STEPS[active].img)}
                  alt={STEPS[active].caption}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  className="absolute inset-0 h-full w-full object-contain"
                />
              </AnimatePresence>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between gap-4">
            <p className="text-sm text-muted">{STEPS[active].caption}</p>
            <div className="flex gap-1.5">
              {STEPS.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === active ? 'w-6 bg-accent' : 'w-1.5 bg-hairline'
                  }`}
                />
              ))}
            </div>
          </div>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-muted/80">
            Real screens from the WellnessZ coach panel (demo account)
          </p>
        </div>
      </div>
    </div>
  );
};

const CoachAI = () => (
  <Section
    id="coach-ai"
    number="01"
    kicker="Featured case study"
    title={
      <>
        Coach AI: from a 20-minute chore to a{' '}
        <span className="font-serif font-normal italic text-gradient">10-minute review</span>
      </>
    }
    subtitle="WellnessZ helps nutrition and wellness coaches run their business. Meal plans were the most repetitive part of a coach's day, so that is where I pointed AI first."
  >
    <div className="grid gap-6 lg:grid-cols-12">
      <Reveal className="lg:col-span-5">
        <Card className="h-full p-6 sm:p-7">
          <p className="font-mono text-kicker uppercase text-muted">The result</p>
          <div className="mt-6">
            <TimeBars />
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-hairline pt-6">
            <div>
              <CountUp value="7,000+" className="block font-display text-3xl font-bold text-ink" />
              <p className="mt-1 text-sm text-muted">coaches with access</p>
            </div>
            <div>
              <CountUp value="5,000+" className="block font-display text-3xl font-bold text-ink" />
              <p className="mt-1 text-sm text-muted">meal plans generated</p>
            </div>
          </div>
          <div className="mt-6 border-t border-hairline pt-6">
            <p className="font-mono text-kicker uppercase text-muted">The new workflow</p>
            <ol className="mt-4 space-y-3 text-sm">
              {[
                'Coach asks in plain language, once',
                'AI drafts the plan and any extra actions',
                'Coach previews, edits and approves',
              ].map((t, i) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-weak font-mono text-[11px] font-semibold text-accent">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 text-body">{t}</span>
                </li>
              ))}
            </ol>
          </div>
        </Card>
      </Reveal>

      <Reveal delay={0.1} className="lg:col-span-7">
        <Card className="h-full p-6 sm:p-7">
          <p className="font-mono text-kicker uppercase text-muted">Try the AI flow yourself</p>
          <div className="mt-5">
            <Playground />
          </div>
        </Card>
      </Reveal>
    </div>

    <ScrollStory />

    <Reveal delay={0.1}>
      <blockquote className="mt-14 rounded-xl border border-hairline bg-ink p-7 text-canvas sm:p-10">
        <p className="font-serif text-2xl italic leading-snug sm:text-3xl">
          “In AI products, trust is the feature. The coach owns the client relationship, so the AI drafts and the coach decides.”
        </p>
        <footer className="mt-4 font-mono text-xs uppercase tracking-wider text-canvas/60">
          The principle behind Coach AI
        </footer>
      </blockquote>
    </Reveal>
  </Section>
);

export default CoachAI;
