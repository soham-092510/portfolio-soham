import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, FileText, RotateCcw } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { SGLogoMark } from '../ui/SGLogoMark';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({
  onScrollTo,
  onReplayIntro,
}: {
  onScrollTo: (sectionId: string) => void;
  onReplayIntro?: () => void;
}) {
  const [activeId, setActiveId] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const offset = window.scrollY + 180;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= offset) {
          setActiveId(NAV_ITEMS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onScrollTo(id);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 pt-[max(0.85rem,env(safe-area-inset-top))] sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 ${
          scrolled
            ? 'border-slate-700/60 bg-slate-950/85 shadow-[0_12px_40px_-12px_rgba(2,6,23,0.85)] backdrop-blur-xl'
            : 'border-slate-800/60 bg-slate-950/55 backdrop-blur-md'
        }`}
      >
        {/* Custom SG Geometric Identity Mark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('hero');
          }}
          className="group flex items-center gap-2.5 text-slate-100"
          aria-label="Soham Gaikwad Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/35 bg-slate-900/90 shadow-[0_0_16px_rgba(34,211,238,0.18)] transition-all group-hover:scale-105 group-hover:border-pink-400/60 group-hover:shadow-[0_0_20px_rgba(236,72,153,0.3)]">
            <SGLogoMark size={26} />
          </span>
          <div className="hidden sm:block">
            <span className="block font-['Space_Grotesk'] text-sm font-bold tracking-tight text-white">
              Soham Gaikwad
            </span>
            <span className="block font-mono text-[10px] tracking-widest text-cyan-400/80 uppercase">
              AI / ML Systems
            </span>
          </div>
        </a>

        {/* Desktop Pill Nav */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`relative rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl border border-cyan-400/35 bg-cyan-500/12"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Resume CTA + Replay Intro + Mobile Toggle */}
        <div className="flex items-center gap-2">
          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              title="Replay SG Cinematic Intro"
              aria-label="Replay SG Cinematic Intro"
              className="hidden h-8 w-8 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/80 text-pink-300 transition-colors hover:border-pink-400/70 hover:text-pink-200 sm:inline-flex"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-1.5 font-mono text-xs font-medium text-cyan-300 transition-colors hover:border-cyan-400/60 hover:bg-slate-800 sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/80 text-slate-200 lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-slate-700/70 bg-slate-950/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <ul className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      activeId === item.id
                        ? 'border border-cyan-400/40 bg-cyan-500/12 text-cyan-200'
                        : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-800 pt-3">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950"
              >
                <FileText className="h-4 w-4" />
                View Resume PDF
              </a>
              {onReplayIntro && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onReplayIntro();
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-pink-400/40 bg-pink-500/10 px-3.5 py-2.5 font-mono text-xs font-semibold text-pink-200 hover:bg-pink-500/20"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Replay
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
