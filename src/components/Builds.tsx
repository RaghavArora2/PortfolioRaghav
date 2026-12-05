import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Github, Search, Send, X as XIcon, Check } from 'lucide-react';
import Section from './ui/Section';
import Reveal from './ui/Reveal';
import Card from './ui/Card';

const QUERIES = [
  { q: 'bartan rakhne wali tokri', hit: 'Stainless Steel Kitchen Organizer' },
  { q: 'jisme bartan rakhte hain', hit: 'Dish Drying Rack' },
];

/** Typing demo: keyword search returns nothing, Khoj finds what the shopper meant. */
const KhojDemo = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-80px' });
  const reduce = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState(reduce ? QUERIES[0].q : '');
  const [done, setDone] = useState(!!reduce);

  useEffect(() => {
    if (!inView || reduce) return;
    const q = QUERIES[idx].q;
    let i = 0;
    setTyped('');
    setDone(false);
    const t = setInterval(() => {
      i += 1;
      setTyped(q.slice(0, i));
      if (i >= q.length) {
        clearInterval(t);
        setTimeout(() => setDone(true), 350);
      }
    }, 55);
    const next = setTimeout(() => setIdx((v) => (v + 1) % QUERIES.length), 5200);
    return () => {
      clearInterval(t);
      clearTimeout(next);
    };
  }, [idx, inView, reduce]);

  return (
    <div ref={ref} className="rounded-lg border border-hairline bg-canvas p-4">
      <div className="flex items-center gap-2 rounded-md border border-hairline bg-elevated px-3 py-2.5">
        <Search className="h-4 w-4 text-muted" />
        <span className="font-mono text-sm text-ink">
          {typed}
          <span className="animate-blink text-accent">|</span>
        </span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-md border border-hairline bg-elevated p-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-muted">Keyword search</p>
          <AnimatePresence mode="wait">
            {done && (
              <motion.p
                key={`k${idx}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-2 inline-flex items-center gap-1.5 font-semibold text-highlight"
              >
                <XIcon className="h-4 w-4" /> 0 results
              </motion.p>
            )}
          </AnimatePresence>
        </div>
        <div className="rounded-md border border-accent/40 bg-accent-weak p-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-accent">Khoj</p>
          <AnimatePresence mode="wait">
            {done && (
              <motion.p
                key={`h${idx}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.15 }}
                className="mt-2 inline-flex items-start gap-1.5 font-semibold text-ink"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" /> {QUERIES[idx].hit}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
      <p className="mt-3 text-xs text-muted">Illustrative queries. Shoppers search the way they speak.</p>
    </div>
  );
};

const LinkPill = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-elevated px-3 py-1.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
  >
    {children}
  </a>
);

const Builds = () => (
  <Section
    id="work"
    number="05"
    kicker="Things I build"
    title={
      <>
        I don't just write PRDs.{' '}
        <span className="font-serif font-normal italic text-gradient">I prototype the product.</span>
      </>
    }
    subtitle="Side projects where I play every role: find the problem, design the experience, build it with AI tools, and measure whether it works."
  >
    <div className="grid gap-6 lg:grid-cols-2">
      <Reveal>
        <Card interactive className="flex h-full flex-col">
          <div className="relative aspect-[16/9] overflow-hidden border-b border-hairline bg-surface">
            <img
              src="/work/zara.png"
              alt="Zara landing page"
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover/card:scale-[1.04]"
            />
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-elevated/90 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-success backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-success" /> Live
            </span>
          </div>
          <div className="flex flex-1 flex-col p-6 sm:p-7">
            <p className="font-mono text-kicker uppercase text-muted">Personal AI · flagship</p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight">Zara, a private AI second brain</h3>
            <dl className="mt-5 space-y-4 text-sm leading-relaxed">
              <div>
                <dt className="font-semibold text-ink">Problem</dt>
                <dd className="mt-1 text-body">
                  My work was scattered across meetings, email, WhatsApp and notes. Generic chatbots know the web, not
                  my week.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">What it does</dt>
                <dd className="mt-1 text-body">
                  Captures everything into one private memory and answers from my own data with sources. It connects
                  Google Calendar, Gmail and Fathom to prepare meeting briefs and turn transcripts into tasks, and
                  tagging <span className="font-mono text-accent">@zara</span> in a WhatsApp chat creates a task.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">Where it runs</dt>
                <dd className="mt-1 text-body">
                  Web, Telegram (including voice) and a laptop agent, with a decision log that records why every action
                  was taken.
                </dd>
              </div>
            </dl>
            <div className="mt-auto flex flex-wrap gap-2 pt-6">
              <LinkPill href="https://godsbrain.duckdns.org/">
                Visit Zara <ArrowUpRight className="h-4 w-4" />
              </LinkPill>
              <LinkPill href="https://t.me/GodsBrainBot">
                <Send className="h-4 w-4" /> Telegram
              </LinkPill>
            </div>
          </div>
        </Card>
      </Reveal>

      <Reveal delay={0.1}>
        <Card interactive className="flex h-full flex-col">
          <div className="border-b border-hairline bg-surface p-5 sm:p-6">
            <KhojDemo />
          </div>
          <div className="flex flex-1 flex-col p-6 sm:p-7">
            <p className="font-mono text-kicker uppercase text-muted">AI search · Indian ecommerce</p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight">Khoj, search that speaks Hinglish</h3>
            <dl className="mt-5 space-y-4 text-sm leading-relaxed">
              <div>
                <dt className="font-semibold text-ink">Problem</dt>
                <dd className="mt-1 text-body">
                  Indian shoppers search the way they speak, while catalogs use formal product names, so keyword search
                  often returns nothing. About 21% of Flipkart searches are Hinglish.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">Solution</dt>
                <dd className="mt-1 text-body">
                  An AI search layer that understands what the shopper means and finds the right product in a
                  5,000-item catalog, plus a dashboard that shows retailers the words customers use that their catalog
                  is missing.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">How I measure it</dt>
                <dd className="mt-1 text-body">Defined success metrics and a 120-query test set to measure accuracy.</dd>
              </div>
            </dl>
            <div className="mt-auto flex flex-wrap gap-2 pt-6">
              <LinkPill href="https://github.com/RaghavArora2/khoj">
                <Github className="h-4 w-4" /> View on GitHub
              </LinkPill>
            </div>
          </div>
        </Card>
      </Reveal>
    </div>

    <Reveal delay={0.1}>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {[
          {
            name: 'Commit OS',
            body: 'Turns WhatsApp conversations into commitments, tasks and morning briefs.',
            href: 'https://godsbrain.duckdns.org/commitos',
          },
          {
            name: 'Job Hunter AI',
            body: 'Pulls roles from several job boards, scores them against my profile and tracks applications.',
            href: 'https://godsbrain.duckdns.org/job-hunter/',
          },
        ].map((p) => (
          <a
            key={p.name}
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start justify-between gap-4 rounded-lg border border-dashed border-hairline p-5 transition-colors hover:border-accent/50 hover:bg-elevated"
          >
            <span>
              <span className="font-display font-semibold text-ink">{p.name}</span>
              <span className="mt-1 block text-sm text-body">{p.body}</span>
              <span className="mt-2 block font-mono text-[11px] uppercase tracking-wider text-muted">
                Live · sign-in required
              </span>
            </span>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
          </a>
        ))}
      </div>
    </Reveal>
  </Section>
);

export default Builds;
