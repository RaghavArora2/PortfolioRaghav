import Container from './ui/Container';
import Reveal from './ui/Reveal';
import CountUp from './ui/CountUp';
import { BRAND_LOGOS } from '../lib/wz';

const PROOF = [
  { value: '7,000+', label: 'coaches with access to Coach AI' },
  { value: '5,000+', label: 'meal plans generated with Coach AI' },
  { value: '10k+', label: 'users on the WellnessZ platform' },
  { value: '12+', label: 'engineers led across BE, FE, mobile, QA, DevOps' },
  { value: '25+', label: 'features taken from PRD to production' },
];

const SKILLS = [
  'User discovery',
  'PRDs & user stories',
  'RICE · MoSCoW',
  'Figma',
  'LLM workflow design',
  'Human-in-the-loop UX',
  'AI evals',
  'Roadmapping',
  'SQL',
  'Power BI',
  'Sprint planning',
  'Prototyping with Cursor & Claude',
];

const ProofStrip = () => (
  <section aria-label="Impact" className="border-y border-hairline bg-elevated">
    <Container>
      <dl className="grid grid-cols-2 divide-hairline sm:grid-cols-3 lg:grid-cols-5 lg:divide-x">
        {PROOF.map((m, i) => (
          <Reveal key={m.label} delay={i * 0.06} className="px-1 py-8 lg:px-6 lg:first:pl-0">
            <dt className="sr-only">{m.label}</dt>
            <dd>
              <CountUp
                value={m.value}
                className="block font-display text-4xl font-bold tabular-nums tracking-tight text-ink"
              />
              <p className="mt-2 text-sm leading-snug text-muted">{m.label}</p>
            </dd>
          </Reveal>
        ))}
      </dl>
    </Container>
    <div className="border-t border-hairline">
      <Container className="pt-6">
        <p className="text-center font-mono text-[11px] uppercase tracking-wider text-muted">
          Coaching brands running on the platform I build
        </p>
      </Container>
      <div className="group relative overflow-hidden py-5 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee items-center gap-12 group-hover:[animation-play-state:paused]">
          {[...BRAND_LOGOS, ...BRAND_LOGOS].map((b, i) => (
            <img
              key={i}
              src={b.src}
              alt={b.name}
              loading="lazy"
              className="h-10 w-auto rounded-md object-contain opacity-80 grayscale transition duration-300 hover:scale-110 hover:opacity-100 hover:grayscale-0 dark:bg-white/90 dark:p-1"
            />
          ))}
        </div>
      </div>
    </div>
    <div className="relative overflow-hidden border-t border-hairline py-4 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <div className="flex w-max animate-marquee gap-3">
        {[...SKILLS, ...SKILLS].map((s, i) => (
          <span
            key={i}
            className="whitespace-nowrap rounded-full border border-hairline bg-canvas px-4 py-1.5 font-mono text-xs text-body"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  </section>
);

export default ProofStrip;
