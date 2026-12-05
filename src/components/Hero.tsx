import { ArrowRight, FileText, Sparkles } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Container from './ui/Container';
import Button from './ui/Button';
import Reveal from './ui/Reveal';
import { RESUME_URL, scrollToId } from '../lib/site';
import { openPortfolioZara } from '../lib/zaraClient';

const HEADLINE: { text: string; serif?: boolean }[] = [
  { text: 'I' },
  { text: 'build' },
  { text: 'AI' },
  { text: 'products' },
  { text: 'that' },
  { text: 'give' },
  { text: 'people' },
  { text: 'their', serif: true },
  { text: 'time', serif: true },
  { text: 'back.', serif: true },
];

const CHIPS = [
  { top: '8%', left: '-14%', label: 'Coach AI', value: '7,000+ coaches', delay: 0.9 },
  { top: '58%', left: '-20%', label: 'Per meal plan', value: '15–20 → ~10 min', delay: 1.05 },
  { top: '80%', left: '62%', label: 'Team', value: '12+ engineers', delay: 1.2 },
];

const Hero = () => {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const photoY = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 60]);
  const glowY = useTransform(scrollY, [0, 600], [0, reduce ? 0 : -80]);

  return (
    <section id="hero" className="grain relative isolate overflow-hidden pb-16 pt-28 sm:pt-36 lg:pb-24 lg:pt-40">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-dot-grid [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <motion.div
        style={{ y: glowY }}
        className="pointer-events-none absolute -top-32 right-[-10%] -z-10 h-[520px] w-[520px] rounded-full bg-accent/20 blur-[120px]"
      />
      <motion.div
        style={{ y: glowY }}
        className="pointer-events-none absolute top-40 left-[-12%] -z-10 h-[380px] w-[380px] rounded-full bg-highlight/15 blur-[120px]"
      />

      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <a
                href="#coach-ai"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId('coach-ai');
                }}
                className="group mb-7 inline-flex items-center gap-2 rounded-full border border-hairline bg-elevated/80 py-1 pl-1 pr-3 text-sm text-body shadow-card backdrop-blur transition-colors hover:border-accent/50"
              >
                <span className="rounded-full bg-accent px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
                  New
                </span>
                Coach AI case study
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
            </Reveal>

            <p className="mb-4 font-mono text-kicker uppercase text-muted">
              Raghav Arora · Product Manager at WellnessZ
            </p>

            <h1 className="text-[42px] font-bold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-[72px]">
              {HEADLINE.map((w, i) => (
                <motion.span
                  key={i}
                  className={`mr-[0.22em] inline-block ${
                    w.serif ? 'font-serif text-[1.08em] font-normal italic tracking-normal text-gradient' : ''
                  }`}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: '0.5em', filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 + i * 0.06 }}
                >
                  {w.text}
                </motion.span>
              ))}
            </h1>

            <Reveal delay={0.7}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-body">
                Product Manager at WellnessZ, a HealthTech SaaS platform with 10k+ users. I launched{' '}
                <span className="font-semibold text-ink">Coach AI</span>, which cut meal planning from 15–20
                minutes to about 10 and is now available to{' '}
                <span className="font-semibold text-ink">7,000+ coaches</span>.
              </p>
            </Reveal>

            <Reveal delay={0.8}>
              <div className="mt-6 flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
                {['Sold it', 'Ran it', 'Shipped it'].map((s, i, arr) => (
                  <span key={s} className="flex items-center gap-2">
                    <span
                      className={`rounded-full border px-2.5 py-1 ${
                        i === arr.length - 1
                          ? 'border-accent/40 bg-accent-weak text-accent'
                          : 'border-hairline bg-elevated'
                      }`}
                    >
                      {s}
                    </span>
                    {i < arr.length - 1 && <ArrowRight className="h-3 w-3" />}
                  </span>
                ))}
                <span className="ml-1">Sales, then product ops, then product. Same company, same customers.</span>
              </div>
            </Reveal>

            <Reveal delay={0.9}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" className="rounded-full" onClick={() => scrollToId('coach-ai')}>
                  Read the Coach AI story
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href={RESUME_URL} external variant="secondary" size="lg" className="rounded-full">
                  <FileText className="h-4 w-4" />
                  Résumé
                </Button>
                <Button variant="secondary" size="lg" className="rounded-full" onClick={openPortfolioZara}>
                  <Sparkles className="h-4 w-4 text-accent" />
                  Ask Zara
                </Button>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <div className="mt-7 inline-flex items-center gap-2.5 text-sm text-muted">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
                </span>
                Open to APM, PM and AI PM roles · Delhi NCR or remote
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <motion.div style={{ y: photoY }} className="relative mx-auto w-full max-w-[340px] lg:ml-auto lg:mr-4">
              <motion.div
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                className="relative"
              >
                <div className="absolute -inset-3 -z-10 rotate-3 rounded-xl bg-gradient-to-br from-accent/30 via-transparent to-highlight/30" />
                <img
                  src="/profile.png"
                  alt="Raghav Arora"
                  loading="eager"
                  className="aspect-[4/5] w-full rounded-xl border border-hairline object-cover object-top shadow-card-hover"
                />
              </motion.div>

              {CHIPS.map((c, i) => (
                <motion.div
                  key={c.label}
                  className="absolute hidden rounded-lg border border-hairline bg-elevated/90 px-3.5 py-2.5 shadow-card-hover backdrop-blur sm:block"
                  style={{ top: c.top, left: c.left }}
                  initial={{ opacity: 0, y: 12 }}
                  animate={reduce ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -6, 0] }}
                  transition={
                    reduce
                      ? { delay: c.delay }
                      : {
                          opacity: { delay: c.delay, duration: 0.5 },
                          y: { delay: c.delay, duration: 4 + i, repeat: Infinity, ease: 'easeInOut' },
                        }
                  }
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted">{c.label}</p>
                  <p className="font-display text-sm font-bold text-ink">{c.value}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
