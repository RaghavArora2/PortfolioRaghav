import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import Container from './ui/Container';
import Reveal from './ui/Reveal';
import { CONTACT, RESUME_URL } from '../lib/site';
import { openPortfolioZara } from '../lib/zaraClient';

const LINKS = [
  { icon: Linkedin, label: 'LinkedIn', value: CONTACT.linkedinLabel, href: CONTACT.linkedin },
  { icon: Github, label: 'GitHub', value: CONTACT.githubLabel, href: CONTACT.github },
  { icon: FileText, label: 'Résumé', value: 'One page, PDF', href: RESUME_URL },
];

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="grain relative overflow-hidden rounded-xl bg-ink px-6 py-14 text-canvas sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-accent/40 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-highlight/30 blur-[100px]" />
            <div className="relative">
              <p className="flex items-center gap-3 font-mono text-kicker uppercase text-canvas/60">
                <span className="text-highlight">08</span>
                <span className="h-px w-8 bg-canvas/20" />
                Contact
              </p>
              <h2 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight text-canvas sm:text-6xl">
                Building an AI product?{' '}
                <span className="font-serif font-normal italic text-highlight">Let's talk.</span>
              </h2>
              <p className="mt-5 max-w-xl text-lg text-canvas/75">
                I'm looking for Associate Product Manager, Product Manager and AI PM roles at startups in Delhi NCR or
                remote. Email is the fastest way to reach me.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-canvas px-6 font-semibold text-ink transition-transform hover:-translate-y-0.5"
                >
                  <Mail className="h-4 w-4" />
                  {CONTACT.email}
                </a>
                <button
                  onClick={copy}
                  className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full border border-canvas/25 px-5 text-sm font-semibold text-canvas transition-colors hover:bg-canvas/10"
                >
                  {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Copied' : 'Copy email'}
                </button>
                <button
                  onClick={openPortfolioZara}
                  className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full border border-canvas/25 px-5 text-sm font-semibold text-canvas transition-colors hover:bg-canvas/10"
                >
                  <Sparkles className="h-4 w-4 text-highlight" />
                  Ask Zara first
                </button>
              </div>

              <div className="mt-12 grid gap-3 border-t border-canvas/15 pt-8 sm:grid-cols-3">
                {LINKS.map((l) => {
                  const Icon = l.icon;
                  return (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-lg border border-canvas/15 px-4 py-3 transition-colors hover:border-canvas/40 hover:bg-canvas/5"
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-5 w-5 text-canvas/70" />
                        <span>
                          <span className="block text-xs text-canvas/55">{l.label}</span>
                          <span className="block text-sm font-medium text-canvas">{l.value}</span>
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-canvas/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  );
                })}
              </div>
              <p className="mt-6 inline-flex items-center gap-2 text-sm text-canvas/55">
                <MapPin className="h-4 w-4" /> {CONTACT.location} · open to relocation
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};

export default Contact;
