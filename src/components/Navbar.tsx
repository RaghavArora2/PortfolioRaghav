import { useEffect, useState } from 'react';
import { Menu, Sparkles, X } from 'lucide-react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Container from './ui/Container';
import Button from './ui/Button';
import ThemeToggle from './ThemeToggle';
import { NAV_LINKS, RESUME_URL, scrollToId } from '../lib/site';
import { openPortfolioZara } from '../lib/zaraClient';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    document.querySelectorAll('section[id]').forEach((s) => io.observe(s));

    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
      io.disconnect();
    };
  }, []);

  const go = (id: string) => {
    scrollToId(id);
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-hairline bg-canvas/80 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <motion.div
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-accent to-highlight"
        style={{ scaleX: progress }}
      />
      <Container className="flex h-16 items-center justify-between">
        <button
          onClick={() => go('hero')}
          className="group flex items-center gap-2.5 font-display text-[15px] font-bold tracking-tight text-ink"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-[13px] font-extrabold text-canvas transition-transform duration-300 group-hover:rotate-[-8deg]">
            RA
          </span>
          <span className="hidden sm:inline">Raghav Arora</span>
        </button>

        <div className="hidden items-center gap-1 rounded-full border border-hairline bg-elevated/70 p-1 backdrop-blur md:flex">
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                active === item.id ? 'text-canvas' : 'text-muted hover:text-ink'
              }`}
            >
              {active === item.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 -z-0 rounded-full bg-ink"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openPortfolioZara}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-hairline px-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:bg-accent-weak"
            aria-label="Ask Zara about Raghav"
          >
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="hidden sm:inline">Ask Zara</span>
          </button>
          <ThemeToggle />
          <div className="hidden md:block">
            <Button href={RESUME_URL} external className="rounded-full">
              Résumé
            </Button>
          </div>
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline text-ink md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {isOpen && (
        <div className="border-t border-hairline bg-canvas md:hidden">
          <Container className="flex flex-col py-4">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className={`py-3 text-left text-base font-medium ${
                  active === item.id ? 'text-ink' : 'text-muted'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="mt-3 border-t border-hairline pt-4">
              <Button href={RESUME_URL} external fullWidth>
                View résumé
              </Button>
            </div>
          </Container>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
