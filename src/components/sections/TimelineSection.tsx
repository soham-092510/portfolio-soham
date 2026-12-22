import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ExternalLink, FileText } from 'lucide-react';
import { TIMELINE_ENTRIES, type TimelineKind } from '../../data/experience';
import { SplitText } from '../motion/SplitText';
import { SparklingNeonWrap } from '../motion/NeonHeadline';
import { useIsMobile, useReducedMotion } from '../../hooks/useMediaPreferences';

gsap.registerPlugin(ScrollTrigger);

const KIND_BADGE: Record<TimelineKind, string> = {
  Education: 'border-blue-400/40 bg-blue-500/15 text-blue-200',
  Internship: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200',
  Competition: 'border-amber-400/40 bg-amber-500/15 text-amber-200',
  Program: 'border-violet-400/40 bg-violet-500/15 text-violet-200',
  Project: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200',
};

export function TimelineSection({
  onOpenMedia,
}: {
  onOpenMedia: (payload: { type: 'image' | 'pdf'; src: string; title: string; desc: string }) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [expandedId, setExpandedId] = useState<string>(TIMELINE_ENTRIES[0].id);
  const reduced = useReducedMotion();
  const isMobile = useIsMobile(768);

  useEffect(() => {
    if (reduced || !containerRef.current || !lineRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            end: 'bottom 75%',
            scrub: 0.4,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="experience" className="relative overflow-x-clip bg-[#090E1D] py-14 sm:py-16">
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs tracking-widest text-violet-400 uppercase">
              04 // Verified Timeline
            </span>
            <SparklingNeonWrap className="mt-1.5 block">
              <h2 className="text-3xl font-bold sm:text-4xl">
                <SplitText
                  text="Education, internship & competitions."
                  wordClassName="neon-text-shimmer bg-gradient-to-r from-amber-300 via-pink-400 to-cyan-300 bg-clip-text text-transparent"
                />
              </h2>
            </SparklingNeonWrap>
          </div>
          <p className="max-w-sm text-xs text-slate-400 sm:text-sm">
            Alternating left-to-right &amp; right-to-left scroll choreography across academic, internship, and competition milestones.
          </p>
        </div>

        <div ref={containerRef} className="relative mt-10 pl-7 md:pl-0">
          {/* Static Background Rail (Left on mobile, Center on md+) */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-px bg-slate-800 md:left-1/2 md:-translate-x-1/2"
          />
          {/* GSAP Scroll-Drawn Glowing Rail */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-[2px] origin-top bg-gradient-to-b from-cyan-400 via-pink-500 to-violet-500 shadow-[0_0_12px_rgba(34,211,238,0.5)] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-6 md:space-y-8">
            {TIMELINE_ENTRIES.map((entry, idx) => {
              const isExpanded = expandedId === entry.id;
              const isLeft = idx % 2 === 0;

              return (
                <div
                  key={entry.id}
                  className="relative md:grid md:grid-cols-2 md:items-start md:gap-10"
                >
                  {/* Milestone Node on Spine */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 -left-[24px] z-10 h-3.5 w-3.5 rounded-full border-2 transition-colors md:left-1/2 md:-translate-x-1/2 ${
                      isExpanded
                        ? 'border-cyan-300 bg-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.9)]'
                        : 'border-slate-600 bg-slate-950'
                    }`}
                  />

                  {/* Alternating Left <-> Right Scroll Slide Card */}
                  <motion.div
                    initial={reduced ? false : { opacity: 0, x: isMobile ? (isLeft ? -20 : 20) : (isLeft ? -48 : 48) }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className={isLeft ? 'md:col-start-1' : 'md:col-start-2'}
                  >
                    <div className="rounded-2xl border border-slate-800 bg-slate-900/65 backdrop-blur-md transition-colors hover:border-cyan-400/40">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? '' : entry.id)}
                        aria-expanded={isExpanded}
                        className="flex w-full items-start justify-between gap-4 p-5 text-left"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                                KIND_BADGE[entry.kind]
                              }`}
                            >
                              {entry.kind}
                            </span>
                            <span className="font-mono text-xs text-slate-400">{entry.period}</span>
                            <span className="text-slate-600">•</span>
                            <span className="font-mono text-xs text-slate-400">
                              {entry.location}
                            </span>
                          </div>
                          <h3 className="mt-2 font-['Space_Grotesk'] text-lg font-bold text-white">
                            {entry.title}
                          </h3>
                          <p className="text-xs font-medium text-cyan-300">{entry.organization}</p>
                          <p className="mt-2 text-sm leading-relaxed text-slate-300">
                            {entry.summary}
                          </p>
                        </div>

                        <ChevronDown
                          className={`mt-1 h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 text-cyan-300' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={reduced ? false : { height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={reduced ? undefined : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-slate-800/80 px-4 pt-4 pb-5 sm:px-5">
                              <ul className="space-y-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                                {entry.highlights.map((h, i) => (
                                  <li key={i} className="flex gap-2">
                                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                                    <span>{h}</span>
                                  </li>
                                ))}
                              </ul>

                              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                                <div className="flex flex-wrap gap-1.5">
                                  {entry.tags.map((tag) => (
                                    <span
                                      key={tag}
                                      className="rounded-md border border-slate-800 bg-slate-950 px-2.5 py-0.5 font-mono text-[10px] text-slate-300"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>

                                <div className="flex flex-wrap gap-2">
                                  {entry.certificatePdf && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        onOpenMedia({
                                          type: 'pdf',
                                          src: entry.certificatePdf!,
                                          title: entry.title,
                                          desc: `${entry.organization} — ${entry.period}`,
                                        })
                                      }
                                      className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-500/10 px-3 py-1.5 font-mono text-[11px] text-cyan-200 hover:bg-cyan-500/20"
                                    >
                                      <FileText className="h-3.5 w-3.5" /> View PDF
                                    </button>
                                  )}
                                  {entry.certificateImage && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        onOpenMedia({
                                          type: 'image',
                                          src: entry.certificateImage!,
                                          title: entry.title,
                                          desc: `${entry.organization} — ${entry.period}`,
                                        })
                                      }
                                      className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-500/10 px-3 py-1.5 font-mono text-[11px] text-amber-200 hover:bg-amber-500/20"
                                    >
                                      View Leaderboard Proof
                                    </button>
                                  )}
                                  {entry.verifyUrl && (
                                    <a
                                      href={entry.verifyUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 font-mono text-[11px] text-slate-300 hover:border-cyan-400/60 hover:text-white"
                                    >
                                      Verify <ExternalLink className="h-3 w-3" />
                                    </a>
                                  )}
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
