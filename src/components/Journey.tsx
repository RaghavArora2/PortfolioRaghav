import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Section from './ui/Section';
import Reveal from './ui/Reveal';

type Role = {
  title: string;
  period: string;
  tag: string;
  summary: string;
  points: { label: string; text: string }[];
  current?: boolean;
};

const ROLES: Role[] = [
  {
    title: 'Product Manager',
    period: 'Oct 2025 – Present',
    tag: 'Product',
    current: true,
    summary: 'Own discovery, requirements, roadmap and delivery for a HealthTech SaaS platform with 10k+ users.',
    points: [
      {
        label: 'Coach AI',
        text: 'Cut meal-plan creation from 15–20 minutes to about 10. Available to 7,000+ coaches, with 5,000+ meal plans generated.',
      },
      {
        label: 'AI workflow design',
        text: 'Designed a propose, preview, apply flow so coaches can ask for several actions in one message, and every AI draft waits for their approval.',
      },
      {
        label: 'Feature leadership',
        text: 'Led most of the core product beyond Coach AI, including the meal planning workflow and the control panel, refining each through repeated research and customer feedback.',
      },
      {
        label: 'Product delivery',
        text: 'Turned user, client and business needs into PRDs and user stories, and drove 25+ features from prioritization to release.',
      },
      {
        label: 'Enterprise clients',
        text: 'Handled custom enterprise builds end to end: a full branded platform for RebootGut’s dietitian team, and an athlete management platform for a sports academy in Chandigarh.',
      },
      {
        label: 'Cross-functional leadership',
        text: 'Led 12+ engineers across backend, frontend, mobile, QA and DevOps. Coordinated 200+ production deployments across 100+ white-label apps and 200+ client engagements.',
      },
    ],
  },
  {
    title: 'Product Operations Associate',
    period: 'Jul 2025 – Oct 2025',
    tag: 'Product Ops',
    summary: 'Fixed how Customer Success, Product and Engineering worked together.',
    points: [
      {
        label: 'Process improvement',
        text: 'Found execution gaps between teams and designed the SOPs and workflows to close them.',
      },
      {
        label: 'Escalation & reporting',
        text: 'Built reporting and automation in Google Sheets and Apps Script, and set up an escalation process that coordinated 30+ production issues a month.',
      },
    ],
  },
  {
    title: 'Sales Engineer Intern',
    period: 'Jan 2025 – Jul 2025',
    tag: 'Sales',
    summary: 'Where I learned the customer before I learned the product.',
    points: [
      {
        label: 'Customer demos',
        text: 'Ran product demos for coaches and wellness businesses, and learned what makes customers buy and what holds them back.',
      },
    ],
  },
];

const Journey = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <Section
      id="journey"
      number="04"
      kicker="Journey · WellnessZ, Noida"
      band
      title={
        <>
          Sold it, ran it,{' '}
          <span className="font-serif font-normal italic text-gradient">now I ship it</span>
        </>
      }
      subtitle="I started in sales talking to coaches, moved into product operations fixing how teams shipped, and now own the product. Every step taught me something the next one needed."
    >
      <div ref={ref} className="relative">
        <div className="absolute bottom-2 left-[15px] top-2 w-px bg-hairline sm:left-[19px]" />
        <motion.div
          className="absolute left-[15px] top-2 w-px origin-top bg-gradient-to-b from-accent to-highlight sm:left-[19px]"
          style={{ scaleY: fill, bottom: '0.5rem' }}
        />
        <ol className="space-y-12">
          {ROLES.map((r, i) => (
            <li key={r.title} className="relative pl-12 sm:pl-16">
              <span
                className={`absolute left-0 top-1 inline-flex h-8 w-8 items-center justify-center rounded-full border-2 sm:h-10 sm:w-10 ${
                  r.current ? 'border-accent bg-accent text-white' : 'border-hairline bg-elevated text-muted'
                }`}
              >
                <span className="font-mono text-xs font-bold">{String(ROLES.length - i).padStart(2, '0')}</span>
              </span>
              <Reveal>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="text-2xl font-bold tracking-tight">{r.title}</h3>
                  <span className="rounded-full border border-hairline bg-elevated px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                    {r.tag}
                  </span>
                  {r.current && (
                    <span className="rounded-full bg-success/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-success">
                      Current
                    </span>
                  )}
                </div>
                <p className="mt-1 font-mono text-sm text-muted">{r.period}</p>
                <p className="mt-3 max-w-2xl text-body">{r.summary}</p>
              </Reveal>
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {r.points.map((p, j) => (
                  <Reveal key={p.label} delay={j * 0.06}>
                    <div className="h-full rounded-lg border border-hairline bg-elevated p-4 transition-colors hover:border-accent/40">
                      <p className="text-sm font-semibold text-ink">{p.label}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-body">{p.text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </li>
          ))}
        </ol>
        <Reveal>
          <p className="mt-12 pl-12 text-sm text-muted sm:pl-16">
            Education · B.Tech, Computer Science &amp; Engineering, Guru Nanak Dev University, Amritsar (2021–2025)
          </p>
        </Reveal>
      </div>
    </Section>
  );
};

export default Journey;
