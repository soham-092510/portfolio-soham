import { PROFILE } from '../../data/profile';
import { Code2, Mail, ArrowUp } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons';
import { SGLogoMark } from '../ui/SGLogoMark';

export function Footer({ onScrollTo }: { onScrollTo: (id: string) => void }) {
  return (
    <footer className="border-t border-slate-800/80 bg-[#040711] px-6 py-12 text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center gap-2.5 md:justify-start">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/35 bg-slate-900/90">
              <SGLogoMark size={22} />
            </span>
            <span className="font-['Space_Grotesk'] text-lg font-bold text-white">
              Soham Haridas Gaikwad
            </span>
            <span className="rounded-md border border-cyan-400/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
              SPIT CSE &apos;28
            </span>
          </div>
          <p className="mt-1.5 text-xs text-slate-500">
            Software Developer &amp; AI/ML Engineer — Multimodal, Optimization, Edge Vision &amp; Telemetry Systems.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.socials[0].href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-xl border border-slate-800 bg-slate-900/70 p-2.5 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.socials[1].href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-xl border border-slate-800 bg-slate-900/70 p-2.5 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.socials[2].href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            className="rounded-xl border border-slate-800 bg-slate-900/70 p-2.5 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <Code2 className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="rounded-xl border border-slate-800 bg-slate-900/70 p-2.5 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <Mail className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => onScrollTo('hero')}
            aria-label="Back to top"
            className="ml-2 inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900 px-3 py-2 font-mono text-xs text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-300"
          >
            Top <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-slate-900 pt-6 text-center font-mono text-[11px] text-slate-600">
        &copy; {new Date().getFullYear()} Soham Haridas Gaikwad. Engineered with React, Three.js, Motion, GSAP &amp; Lenis.
      </div>
    </footer>
  );
}
