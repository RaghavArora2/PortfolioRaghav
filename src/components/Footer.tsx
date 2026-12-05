import { ArrowUp } from 'lucide-react';
import Container from './ui/Container';
import { CONTACT, RESUME_URL } from '../lib/site';

const Footer = () => (
  <footer className="border-t border-hairline bg-canvas py-10">
    <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="font-display font-bold text-ink">Raghav Arora</p>
        <p className="mt-1 text-sm text-muted">Product Manager · AI products · {CONTACT.location}</p>
      </div>
      <div className="flex flex-wrap items-center gap-5 text-sm">
        <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-ink">
          LinkedIn
        </a>
        <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-ink">
          GitHub
        </a>
        <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-ink">
          Résumé
        </a>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-1 rounded-full border border-hairline px-3 py-1.5 text-muted transition-colors hover:border-accent hover:text-ink"
        >
          <ArrowUp className="h-4 w-4" /> Top
        </button>
      </div>
    </Container>
    <Container>
      <p className="mt-6 text-xs text-muted">© {new Date().getFullYear()} Raghav Arora. Built with React, Tailwind and a lot of chai.</p>
    </Container>
  </footer>
);

export default Footer;
