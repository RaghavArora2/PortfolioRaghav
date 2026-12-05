import { motion } from 'framer-motion';
import { Smartphone, Globe, LayoutDashboard, Server, Building2, Trophy } from 'lucide-react';
import Section from './ui/Section';
import Reveal from './ui/Reveal';
import Card from './ui/Card';
import { REBOOTGUT_LOGO } from '../lib/wz';

type Project = {
  icon: typeof Building2;
  logo?: string;
  about?: string;
  client: string;
  place: string;
  title: string;
  problem: string;
  outcome: string;
  surfaces: string[];
  modules: string[];
};

const PROJECTS: Project[] = [
  {
    icon: Building2,
    logo: REBOOTGUT_LOGO,
    about: 'A Gurugram-based nutrition company focused on gut health and hormone balance, run by a team of dietitians.',
    client: 'RebootGut',
    place: 'Gurugram · gut health',
    title: 'A complete branded platform for a team of dietitians',
    problem:
      'RebootGut needed to run its dietitian team, and everything that team does with clients, from one place under its own brand.',
    outcome:
      'A branded platform that streamlined their operations, so they can manage their whole dietitian workforce in one system.',
    surfaces: ['Android app', 'iOS app', 'Web app', 'Admin panel', 'Dedicated backend'],
    modules: [
      'AI diet-plan generation',
      'AI audit of client touchpoints with auto reports',
      'WhatsApp messaging',
      'Zoom video consultations',
      'Sales pipeline',
      'Courses',
      'Supplement shop',
      'Razorpay payments & renewals',
    ],
  },
  {
    icon: Trophy,
    client: 'Sports academy',
    place: 'Chandigarh · name kept private',
    title: 'A custom athlete management platform',
    problem:
      'Coaches, nutritionists and sports scientists needed one place to track every athlete’s health and performance over time.',
    outcome:
      'A branded app and admin system that brings every athlete’s data together, with dashboards for individual athletes and whole teams.',
    surfaces: ['Android app', 'iOS app', 'Web admin', 'Analytics dashboards'],
    modules: [
      'Athlete profiles',
      'Health & performance tracking',
      'Nutrition assessments',
      'Personalised diet planning',
      'Injury & rehab tracking',
      'Team & athlete dashboards',
      'Multi-academy setup',
      'Exportable reports',
    ],
  },
];

const SURFACE_ICON: Record<string, typeof Smartphone> = {
  'Android app': Smartphone,
  'iOS app': Smartphone,
  'Web app': Globe,
  'Web admin': LayoutDashboard,
  'Admin panel': LayoutDashboard,
  'Dedicated backend': Server,
  'Analytics dashboards': LayoutDashboard,
};

const Enterprise = () => (
  <Section
    id="enterprise"
    number="03"
    kicker="Enterprise builds I handled"
    title={
      <>
        Not just a SaaS feature list.{' '}
        <span className="font-serif font-normal italic text-gradient">Custom platforms for big clients.</span>
      </>
    }
    subtitle="Beyond the core product, I handled custom enterprise projects end to end: scoping requirements with the client, planning delivery with engineering, and rolling out apps, admin panels and custom modules."
  >
    <div className="grid gap-6 lg:grid-cols-2">
      {PROJECTS.map((p, idx) => {
        const Icon = p.icon;
        return (
          <Reveal key={p.client} delay={idx * 0.1}>
            <Card interactive className="flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-display text-xl font-bold tracking-tight text-ink">{p.client}</p>
                  <p className="mt-0.5 text-sm text-muted">{p.place}</p>
                </div>
                {p.logo ? (
                  <img src={p.logo} alt={`${p.client} logo`} className="h-14 w-auto shrink-0 rounded-lg border border-hairline bg-white object-contain p-1.5" />
                ) : (
                  <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-highlight text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                )}
              </div>
              {p.about && <p className="mt-3 text-sm text-muted">{p.about}</p>}
              <h3 className="mt-5 text-2xl font-bold leading-snug tracking-tight">{p.title}</h3>
              <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                <div>
                  <dt className="font-semibold text-ink">The need</dt>
                  <dd className="mt-1 text-body">{p.problem}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">What we delivered</dt>
                  <dd className="mt-1 text-body">{p.outcome}</dd>
                </div>
              </dl>

              <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-muted">Shipped on</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {p.surfaces.map((s) => {
                  const S = SURFACE_ICON[s] ?? Globe;
                  return (
                    <span
                      key={s}
                      className="inline-flex items-center gap-1.5 rounded-md bg-ink px-2.5 py-1 text-xs font-medium text-canvas"
                    >
                      <S className="h-3.5 w-3.5" /> {s}
                    </span>
                  );
                })}
              </div>

              <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-muted">Custom modules</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {p.modules.map((m, i) => (
                  <motion.span
                    key={m}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + i * 0.05, type: 'spring', stiffness: 300, damping: 20 }}
                    className="rounded-md border border-accent/30 bg-accent-weak px-2.5 py-1 text-xs text-ink"
                  >
                    {m}
                  </motion.span>
                ))}
              </div>
            </Card>
          </Reveal>
        );
      })}
    </div>
  </Section>
);

export default Enterprise;
