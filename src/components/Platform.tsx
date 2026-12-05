import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Bot,
  Salad,
  Dumbbell,
  BellRing,
  LineChart,
  Video,
  GraduationCap,
  Receipt,
  MessageCircle,
  FlaskConical,
  SlidersHorizontal,
  Puzzle,
  ArrowUpRight,
} from 'lucide-react';
import Section from './ui/Section';
import Reveal from './ui/Reveal';
import { wz } from '../lib/wz';

type Shot = { file: string; alt: string };
type Feature = { icon: typeof Bot; name: string; what: string; why: string; shots: Shot[]; academy?: string };

const FEATURES: Feature[] = [
  {
    icon: Bot,
    name: 'Coach AI',
    what: 'Ask in a sentence and get meal plans, workouts, appointments and follow-ups drafted.',
    why: 'The repetitive half of a coach’s day turns into a quick review.',
    shots: [
      { file: '/screens/04-coach-ai-meal-plan-draft.webp', alt: 'Coach AI drafting a weekly meal plan' },
      { file: '/screens/03-coach-ai-home.webp', alt: 'Coach AI home with suggested next actions' },
      { file: '/screens/07-client-profile-ai-nudge.webp', alt: 'Coach AI offering help inside a client profile' },
    ],
  },
  {
    icon: Salad,
    name: 'Meal planning',
    what: 'Plans built from client goals and preferences, with a verified recipe library and a weekly calendar. I led the workflow optimization here.',
    why: 'Meal plans are a nutrition coach’s core deliverable, so every saved step adds up across the day.',
    shots: [
      { file: '/screens/08-meal-plans-library.webp', alt: 'Meal plan library' },
      { file: '/screens/09-meal-plan-detail.webp', alt: 'Meal plan detail with macros and guidelines' },
      { file: 'meal-planning-ai-draft.jpg', alt: 'AI meal plan draft' },
    ],
  },
  {
    icon: SlidersHorizontal,
    name: 'Control panel',
    what: 'Where coaches manage client settings and what each client sees in their app.',
    why: 'One place to set things up, instead of chasing settings across screens.',
    shots: [
      { file: '/screens/06-client-profile.webp', alt: 'Client profile with the control panel entry point' },
      { file: '/screens/05-clients-list.webp', alt: 'Clients list with status and quick actions' },
      { file: '/screens/02-dashboard-overview.webp', alt: 'Coach dashboard overview' },
    ],
    academy: 'Lesson 6 in the WellnessZ Academy walks through it.',
  },
  {
    icon: Dumbbell,
    name: 'Workout planning',
    what: 'AI-drafted programs, an exercise video library and workout analytics.',
    why: 'Diet and training in one app, so clients don’t juggle tools.',
    shots: [
      { file: '/screens/13-workouts.webp', alt: 'Workout plans library' },
      { file: 'workout-planning-ai-draft.jpg', alt: 'AI workout draft with Apply button' },
      { file: 'workout-planning-library.jpg', alt: 'Exercise library' },
      { file: 'workout-planning-analytics.jpg', alt: 'Workout analytics' },
    ],
  },
  {
    icon: BellRing,
    name: 'Habit nudges',
    what: 'Daily habits, streaks and automated reminders, with engagement analytics for the coach.',
    why: 'Consistency gets clients results, and results keep them paying.',
    shots: [
      { file: 'habits-today.jpg', alt: 'Client habits and streak' },
      { file: 'habits-reminders.jpg', alt: 'Reminders' },
      { file: 'habits-analytics.jpg', alt: 'Engagement analytics' },
    ],
  },
  {
    icon: LineChart,
    name: 'Progress & lab reports',
    what: 'Milestones, metabolism trends and lab reports compared over time.',
    why: 'Coaches can prove progress, which makes renewals easier.',
    shots: [
      { file: 'progress-tracking-reports.jpg', alt: 'Lab reports compared' },
      { file: 'progress-tracking-metabolism.png', alt: 'Metabolism trend' },
    ],
  },
  {
    icon: FlaskConical,
    name: 'Lab tests',
    what: 'Clients book lab tests through Metropolis right inside the app.',
    why: 'Coaches see the full health picture, not just food logs.',
    shots: [
      { file: '/screens/11-metropolis-lab-tests.webp', alt: 'Metropolis lab test booking for clients' },
      { file: 'labs-tests.jpg', alt: 'Bookable lab tests' },
    ],
  },
  {
    icon: Video,
    name: 'Live sessions',
    what: 'Zoom, Google Calendar and Teams integrations, group programs and attendance tracking.',
    why: 'Coaches serve many clients at once without extra tools.',
    shots: [
      { file: '/screens/10-appointments.webp', alt: 'Appointments dashboard' },
      { file: 'sessions-meetings.jpg', alt: 'Meetings list' },
      { file: 'sessions-attendance.jpg', alt: 'Session attendance' },
    ],
  },
  {
    icon: GraduationCap,
    name: 'Courses',
    what: 'Video lessons, learning paths, quizzes and certificates.',
    why: 'A second revenue stream that doesn’t need the coach’s hours.',
    shots: [
      { file: 'courses-list.jpg', alt: 'Course list' },
      { file: 'courses-progress.jpg', alt: 'Course progress' },
    ],
  },
  {
    icon: Receipt,
    name: 'Invoices',
    what: 'Membership invoices with GST, payment tracking and revenue dashboards.',
    why: 'Getting paid stops being a spreadsheet chore.',
    shots: [
      { file: 'invoices-graphs.jpg', alt: 'Revenue dashboard' },
      { file: 'invoices-list.jpg', alt: 'Invoices list' },
    ],
  },
  {
    icon: MessageCircle,
    name: 'Messaging & community',
    what: 'Chats, broadcasts and an in-app community feed.',
    why: 'Client conversations stay out of personal WhatsApp.',
    shots: [
      { file: '/screens/12-client-chat.webp', alt: 'Coach to client chat' },
      { file: 'messaging-inbox.jpg', alt: 'Inbox' },
      { file: 'messaging-feed.jpg', alt: 'Community feed' },
    ],
  },
  {
    icon: Puzzle,
    name: 'Custom builds',
    what: 'Custom features and integrations like WhatsApp, Razorpay, Health Connect and more.',
    why: 'Bigger clients get a platform shaped around their workflow.',
    shots: [
      { file: 'custom-features-apps.jpg', alt: 'Integrations' },
      { file: 'custom-features-incoming.jpg', alt: 'Everything in one branded app' },
    ],
  },
];

const Platform = () => {
  const [active, setActive] = useState(0);
  const [shot, setShot] = useState(0);
  const reduce = useReducedMotion();
  const f = FEATURES[active];

  useEffect(() => setShot(0), [active]);
  useEffect(() => {
    if (reduce || f.shots.length < 2) return;
    const t = setInterval(() => setShot((v) => (v + 1) % f.shots.length), 3200);
    return () => clearInterval(t);
  }, [active, f.shots.length, reduce]);

  const current = f.shots[shot] ?? f.shots[0];
  const Icon = f.icon;

  return (
    <Section
      id="platform"
      number="02"
      kicker="The product I work on"
      band
      title={
        <>
          One platform that runs a coach’s{' '}
          <span className="font-serif font-normal italic text-gradient">entire business</span>
        </>
      }
      subtitle="WellnessZ gives nutrition and fitness coaches their own branded app and every tool to run clients, plans and payments. I’ve led most of these areas: researched them with coaches, shipped them, then kept refining from customer feedback. Tap one to see the real screens."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
            {FEATURES.map((x, i) => {
              const I = x.icon;
              const on = i === active;
              return (
                <button
                  key={x.name}
                  onClick={() => setActive(i)}
                  className={`group relative flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left text-sm font-medium transition-all duration-200 ${
                    on
                      ? 'border-accent bg-elevated text-ink shadow-card'
                      : 'border-transparent text-body hover:border-hairline hover:bg-elevated/60'
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="platform-bar"
                      className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-accent"
                    />
                  )}
                  <I className={`h-4 w-4 shrink-0 ${on ? 'text-accent' : 'text-muted group-hover:text-accent'}`} />
                  <span className="leading-tight">{x.name}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-8">
          <div className="overflow-hidden rounded-xl border border-hairline bg-elevated shadow-card-hover">
            <div className="flex items-center gap-1.5 border-b border-hairline bg-surface px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3 truncate rounded-md bg-canvas px-3 py-0.5 font-mono text-[11px] text-muted">
                WellnessZ · {f.name}
              </span>
            </div>
            <div className="relative aspect-[16/10] bg-surface">
              {!current && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-accent/15 via-transparent to-highlight/15 p-8 text-center">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-highlight text-white shadow-card-hover">
                    <Icon className="h-8 w-8" />
                  </span>
                  <p className="max-w-sm text-sm text-body">No public screenshot yet. Watch it in the WellnessZ Academy.</p>
                </div>
              )}
              <AnimatePresence mode="wait">
                {current && (
                <motion.img
                  key={`${active}-${shot}`}
                  src={wz(current.file)}
                  alt={current.alt}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 h-full w-full object-contain"
                />
                )}
              </AnimatePresence>
              {f.shots.length > 1 && (
                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-ink/60 px-2 py-1.5 backdrop-blur">
                  {f.shots.map((_, i) => (
                    <button
                      key={i}
                      aria-label={`Screen ${i + 1}`}
                      onClick={() => setShot(i)}
                      className={`h-1.5 rounded-full transition-all ${i === shot ? 'w-5 bg-white' : 'w-1.5 bg-white/50'}`}
                    />
                  ))}
                </div>
              )}
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted">What it does</p>
                  <p className="mt-1 text-sm leading-relaxed text-body">{f.what}</p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Why it matters</p>
                  <p className="mt-1 text-sm leading-relaxed text-body">{f.why}</p>
                  {f.academy && <p className="mt-2 text-xs text-muted">{f.academy}</p>}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <a
            href="https://www.wellnessz.in/academy"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
          >
            Watch all 20 product walkthroughs in the WellnessZ Academy <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </Section>
  );
};

export default Platform;
