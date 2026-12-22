import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  FileCode2,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
} from 'lucide-react';
import { GitHubIcon } from '../ui/BrandIcons';
import type { ProjectItem } from '../../data/projects';
import { ArchitectureDiagram } from './ArchitectureDiagram';

export function CaseStudyModal({
  project,
  onClose,
  onNavigate,
}: {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate('prev');
      if (e.key === 'ArrowRight') onNavigate('next');
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/80 p-2.5 backdrop-blur-md sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.985 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="my-4 w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-[#F8FAFC] text-slate-900 shadow-2xl"
          >
            {/* Dark Hero Header Band inside Editorial Case Study */}
            <div className="relative bg-[#050814] px-6 py-8 text-white sm:px-10 sm:py-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-cyan-400/35 bg-cyan-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-cyan-300">
                    {project.categoryLabel}
                  </span>
                  <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 font-mono text-[11px] text-slate-300">
                    {project.year}
                  </span>
                  {project.badge && (
                    <span className="rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-amber-200">
                      {project.badge}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-300 transition-colors hover:border-cyan-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <h2
                id="case-study-title"
                className="mt-5 font-['Space_Grotesk'] text-2xl font-bold tracking-tight text-white sm:text-4xl"
              >
                {project.name}
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {project.summary}
              </p>

              {/* Verified Metrics Strip */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {project.verifiedMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl border border-slate-800 bg-slate-900/75 px-3.5 py-2.5"
                  >
                    <span className="block font-mono text-[10px] text-slate-400 uppercase">
                      {m.label}
                    </span>
                    <span className="mt-0.5 block font-mono text-xs font-semibold text-cyan-300 sm:text-sm">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Verified Action Links */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                {project.links.map((link) => (
                  <a
                    key={link.href + link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                      link.kind === 'demo'
                        ? 'bg-cyan-400 text-slate-950 hover:bg-cyan-300'
                        : 'border border-slate-700 bg-slate-900 text-slate-200 hover:border-cyan-400/60 hover:text-white'
                    }`}
                  >
                    {link.kind === 'github' ? (
                      <GitHubIcon className="h-3.5 w-3.5" />
                    ) : link.kind === 'docs' || link.kind === 'ci' ? (
                      <FileCode2 className="h-3.5 w-3.5" />
                    ) : (
                      <ExternalLink className="h-3.5 w-3.5" />
                    )}
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Editorial Case Study Body */}
            <div className="space-y-6 p-6 sm:p-8">
              {/* Architectural Style & Innovative Angle */}
              <div className="rounded-2xl border border-cyan-200 bg-gradient-to-r from-cyan-50/90 to-blue-50/70 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold tracking-wider text-cyan-800 uppercase">
                    Core Innovation &amp; Architectural Style
                  </span>
                  <span className="rounded-md bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-slate-700 ring-1 ring-slate-200">
                    {project.architecturalStyle}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed font-medium text-slate-800">
                  {project.innovationAngle}
                </p>
              </div>

              {/* Problem vs Solution */}
              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-rose-600 uppercase">
                    Problem Statement
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {project.problemStatement}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-emerald-700 uppercase">
                    Solution Architecture
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {project.solutionOverview}
                  </p>
                </div>
              </div>

              {/* Interactive System Architecture Diagram */}
              <ArchitectureDiagram
                caption={project.architecture.caption}
                subsystems={project.architecture.subsystems}
                nodes={project.architecture.nodes}
                edges={project.architecture.edges}
                traceSteps={project.architecture.traceSteps}
              />

              {/* Engineering Decisions & Features */}
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
                    <CheckCircle2 className="h-4 w-4 text-cyan-600" />
                    Key Engineering Decisions
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
                    {project.engineeringDecisions.map((d, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-600" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
                    <FileCode2 className="h-4 w-4 text-blue-600" />
                    Implemented Capabilities
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
                    {project.features.map((f, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Challenges & Lessons Learned */}
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-amber-950">
                    <AlertTriangle className="h-4 w-4 text-amber-600" />
                    Technical Challenges
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-amber-950/90 sm:text-sm">
                    {project.challenges.map((c, idx) => (
                      <li key={idx}>• {c}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-violet-200 bg-violet-50/70 p-5">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-violet-950">
                    <Lightbulb className="h-4 w-4 text-violet-600" />
                    What I Learned
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-violet-950/90 sm:text-sm">
                    {project.lessonsLearned.map((l, idx) => (
                      <li key={idx}>• {l}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Verified Tech Stack */}
              <div>
                <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Verified Technology Stack
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1 font-mono text-xs text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Next / Previous Case Study Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-5">
                <button
                  type="button"
                  onClick={() => onNavigate('prev')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-cyan-500 hover:text-cyan-700 sm:gap-2 sm:px-4"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Previous
                </button>
                <span className="hidden font-mono text-[11px] text-slate-500 sm:inline">
                  Status: {project.status}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('next')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-cyan-600 sm:gap-2 sm:px-4"
                >
                  Next Project <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
