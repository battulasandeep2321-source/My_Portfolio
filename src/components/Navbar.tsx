import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';
import { scrollToSection } from '../hooks/useLenisGsap';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 48);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.round((y / docHeight) * 100)) : 0;
      setScrollPct(pct);

      // Deterministic active section check (works cleanly at top, middle, and bottom)
      if (docHeight > 0 && y >= docHeight - 60) {
        setActiveId('contact');
        return;
      }

      const probe = y + window.innerHeight * 0.36;
      let current: string = NAV_ITEMS[0].id;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= probe) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNav = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 md:px-8 md:pt-5">
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 md:px-5 ${
            scrolled
              ? 'border border-white/12 bg-[#0c0d0c]/82 shadow-[0_14px_44px_rgba(0,0,0,0.52)] backdrop-blur-xl'
              : 'border border-transparent bg-transparent'
          }`}
        >
          {/* Brand mark */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="group flex shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap font-mono text-[11px] font-medium tracking-[0.18em] text-[#F2F2EE]"
            aria-label="Scroll to top"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B8FF2C] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#B8FF2C]" />
            </span>
            <span className="transition-colors group-hover:text-[#B8FF2C]">
              {PROFILE.brand}
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`relative cursor-pointer rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? 'text-[#080808]'
                      : 'text-[#969891] hover:text-[#F2F2EE]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#B8FF2C]"
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop right status + action */}
          <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
            <span
              aria-hidden="true"
              className="hidden w-10 text-right font-mono text-[10px] tabular-nums text-[#62645E] xl:inline-block"
            >
              {String(scrollPct).padStart(2, '0')}%
            </span>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F2F2EE] transition-all hover:border-[#B8FF2C] hover:text-[#B8FF2C]"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 text-[#F2F2EE] transition-colors hover:border-[#B8FF2C] hover:text-[#B8FF2C] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Polished Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#080808]/98 px-6 pb-10 pt-28 backdrop-blur-2xl lg:hidden"
          >
            <div>
              <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#62645E]">
                <span>Navigation</span>
                <span className="tabular-nums text-[#B8FF2C]">
                  {String(scrollPct).padStart(2, '0')}% scrolled
                </span>
              </div>

              <nav aria-label="Mobile navigation" className="flex flex-col">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeId === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 + idx * 0.035, duration: 0.3 }}
                      onClick={() => handleNav(item.id)}
                      className="flex cursor-pointer items-center justify-between border-b border-white/[0.07] py-3.5 text-left"
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`h-1.5 w-1.5 rounded-full transition-opacity ${
                            isActive
                              ? 'bg-[#B8FF2C] opacity-100'
                              : 'bg-white/20 opacity-0'
                          }`}
                        />
                        <span
                          className={`font-display text-3xl font-semibold tracking-tight ${
                            isActive ? 'text-[#B8FF2C]' : 'text-[#F2F2EE]'
                          }`}
                        >
                          {item.label}
                        </span>
                      </span>
                      <span className="font-mono text-[11px] text-[#62645E]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </motion.button>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-4 pt-6">
              <div className="font-serif text-base italic text-[#969891]">
                “{PROFILE.tagline}”
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#969891]">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[#B8FF2C]"
                >
                  GitHub ↗
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[#B8FF2C]"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="transition-colors hover:text-[#B8FF2C]"
                >
                  Email ↗
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
