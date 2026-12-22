import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Award,
  ExternalLink,
  FileText,
  Maximize2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  LayoutGrid,
  GalleryHorizontalEnd,
} from 'lucide-react';
import {
  ACHIEVEMENT_HIGHLIGHTS,
  ACHIEVEMENT_STATS,
  CERTIFICATES,
} from '../../data/achievements';
import { SplitText } from '../motion/SplitText';
import { SpotlightCard } from '../motion/SpotlightCard';
import { SparklingNeonWrap } from '../motion/NeonHeadline';
import { ProximityGridContainer, ProximityScaleMatrix } from '../motion/ProximityScaleGrid';
import { AnimatedCounter } from '../motion/AnimatedCounter';
import { SectionWebGLBackdrop } from '../backgrounds/SectionWebGLBackdrop';
import { useIsMobile, useReducedMotion } from '../../hooks/useMediaPreferences';
import type { MediaModalPayload } from '../ui/MediaModal';

const CARD_THEMES = [
  { border: 'border-amber-400/50', glow: 'shadow-[0_20px_50px_-15px_rgba(251,191,36,0.35)]', grad: 'from-amber-950/75 via-slate-900/95 to-slate-950', pill: 'border-amber-400/40 bg-amber-500/15 text-amber-200' },
  { border: 'border-cyan-400/50', glow: 'shadow-[0_20px_50px_-15px_rgba(34,211,238,0.35)]', grad: 'from-cyan-950/75 via-slate-900/95 to-slate-950', pill: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200' },
  { border: 'border-violet-400/50', glow: 'shadow-[0_20px_50px_-15px_rgba(168,85,247,0.35)]', grad: 'from-violet-950/75 via-slate-900/95 to-slate-950', pill: 'border-violet-400/40 bg-violet-500/15 text-violet-200' },
  { border: 'border-emerald-400/50', glow: 'shadow-[0_20px_50px_-15px_rgba(16,185,129,0.35)]', grad: 'from-emerald-950/75 via-slate-900/95 to-slate-950', pill: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200' },
  { border: 'border-blue-400/50', glow: 'shadow-[0_20px_50px_-15px_rgba(59,130,246,0.35)]', grad: 'from-blue-950/75 via-slate-900/95 to-slate-950', pill: 'border-blue-400/40 bg-blue-500/15 text-blue-200' },
  { border: 'border-pink-400/50', glow: 'shadow-[0_20px_50px_-15px_rgba(236,72,153,0.35)]', grad: 'from-pink-950/75 via-slate-900/95 to-slate-950', pill: 'border-pink-400/40 bg-pink-500/15 text-pink-200' },
  { border: 'border-indigo-400/50', glow: 'shadow-[0_20px_50px_-15px_rgba(99,102,241,0.35)]', grad: 'from-indigo-950/75 via-slate-900/95 to-slate-950', pill: 'border-indigo-400/40 bg-indigo-500/15 text-indigo-200' },
];

export function AchievementsSection({
  onOpenMedia,
}: {
  onOpenMedia: (payload: MediaModalPayload) => void;
}) {
  const [expandedCertId, setExpandedCertId] = useState<string>(CERTIFICATES[0].id);
  const [viewMode, setViewMode] = useState<'deck' | 'grid'>('deck');
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [autoSlide, setAutoSlide] = useState<boolean>(true);
  const reduced = useReducedMotion();
  const isMobile = useIsMobile(640);

  useEffect(() => {
    if (viewMode !== 'deck' || !autoSlide || reduced) return;
    const timer = setInterval(() => {
      setActiveIdx((i) => (i + 1) % CERTIFICATES.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [viewMode, autoSlide, reduced]);

  const prevCert = () => {
    setAutoSlide(false);
    setActiveIdx((i) => (i - 1 + CERTIFICATES.length) % CERTIFICATES.length);
  };

  const nextCert = () => {
    setAutoSlide(false);
    setActiveIdx((i) => (i + 1) % CERTIFICATES.length);
  };

  // Compute circular offset (-3..+3) for Protein-Bars fanned deck
  const getOffset = (idx: number) => {
    const n = CERTIFICATES.length;
    let diff = idx - activeIdx;
    if (diff > n / 2) diff -= n;
    if (diff < -n / 2) diff += n;
    return diff;
  };

  return (
    <section id="achievements" className="relative overflow-x-clip bg-[#050814] py-14 sm:py-16">
      <SectionWebGLBackdrop variant="ghost-fibers" />
      <div aria-hidden="true" className="bg-lab-grid pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs tracking-widest text-amber-400 uppercase">
              05 // Verified Credentials &amp; Recognition
            </span>
            <SparklingNeonWrap className="mt-1.5 block">
              <h2 className="text-3xl font-bold sm:text-4xl">
                <span className="neon-stroke-amber mr-2 uppercase">ACHIEVEMENTS</span>
                <SplitText
                  text="& verified certificates."
                  wordClassName="neon-text-shimmer bg-gradient-to-r from-amber-300 via-pink-400 to-cyan-300 bg-clip-text text-transparent"
                />
              </h2>
            </SparklingNeonWrap>
          </div>
          <p className="max-w-md text-xs text-slate-400 sm:text-sm">
            Real competition rankings, internship records, and issuer-verified certificates. Slide or drag the fanned deck or open any credential fullscreen.
          </p>
        </div>

        {/* Verified Stats Strip with GSAP Proximity Scale */}
        <ProximityGridContainer
          radius={240}
          maxScale={1.06}
          minScale={0.98}
          liftY={-5}
          className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {ACHIEVEMENT_STATS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              data-proximity-item=""
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <SpotlightCard className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
                <span className="font-['Space_Grotesk'] text-3xl font-bold text-cyan-300 sm:text-4xl">
                  {stat.id === 'cgpa' ? (
                    <AnimatedCounter value={8.09} decimals={2} />
                  ) : (
                    <AnimatedCounter
                      value={stat.value}
                      prefix={stat.prefix ?? ''}
                      suffix={stat.suffix ?? ''}
                    />
                  )}
                </span>
                <p className="mt-1.5 text-sm font-semibold text-white">{stat.label}</p>
                <p className="mt-0.5 text-xs text-slate-400">{stat.detail}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </ProximityGridContainer>

        {/* Flagship Competition Spotlight: Hack Devengers 2.0 */}
        {ACHIEVEMENT_HIGHLIGHTS.map((item) => (
          <div
            key={item.id}
            className="mt-7 grid gap-6 overflow-hidden rounded-3xl border border-amber-400/30 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-amber-950/20 p-5 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-amber-200">
                  <Award className="h-3.5 w-3.5" /> {item.kind}
                </span>
                <span className="font-mono text-xs text-slate-400">{item.period}</span>
              </div>
              <h3 className="mt-4 font-['Space_Grotesk'] text-2xl font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-amber-300">{item.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.description}</p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {item.evidenceButtons.map((btn, bIdx) => (
                  <button
                    key={btn.label}
                    type="button"
                    onClick={() =>
                      onOpenMedia({
                        type: 'image',
                        src: btn.imageSrc,
                        title: btn.title,
                        desc: btn.desc,
                      })
                    }
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                      bIdx === 0
                        ? 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                        : 'border border-slate-700 bg-slate-900 text-slate-200 hover:border-amber-400/50 hover:text-white'
                    }`}
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() =>
                  onOpenMedia({
                    type: 'image',
                    src: item.image,
                    title: item.title,
                    desc: item.subtitle,
                  })
                }
                className="group relative block w-full overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950"
              >
                <img
                  src={item.image}
                  alt="Hack Devengers 2.0 Rank 13 Leaderboard"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-slate-950/85 px-4 py-2.5 backdrop-blur-sm">
                  <span className="font-mono text-[11px] text-amber-200">
                    Unstop Official Leaderboard (#13)
                  </span>
                  <Maximize2 className="h-3.5 w-3.5 text-slate-300" />
                </div>
              </button>
            </div>
          </div>
        ))}

        {/* Interactive GSAP Credential Proximity Strip */}
        <div className="mt-7 rounded-2xl border border-amber-400/20 bg-slate-950/75 px-4 py-3 backdrop-blur-md">
          <ProximityScaleMatrix
            rows={2}
            cols={isMobile ? 10 : 18}
            shape="diamond"
            palette="amber-violet"
            radius={120}
            minScale={0.62}
            maxScale={2.15}
            label="CREDENTIAL PULSE // PROXIMITY GRID"
          />
        </div>

        {/* Certificate Deck Header + Mode Switcher */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono text-[10px] tracking-widest text-pink-300 uppercase">
              Protein-Bars Inspired Fanned Deck // {CERTIFICATES.length} Credentials
            </span>
            <h3 className="font-['Space_Grotesk'] text-xl font-bold text-white">
              Verified Certificates Showcase
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {viewMode === 'deck' && (
              <button
                type="button"
                onClick={() => setAutoSlide((s) => !s)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-1.5 font-mono text-xs text-slate-300 hover:border-cyan-400 hover:text-cyan-200"
              >
                {autoSlide ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {autoSlide ? 'Auto' : 'Paused'}
              </button>
            )}
            <button
              type="button"
              onClick={() => setViewMode((v) => (v === 'deck' ? 'grid' : 'deck'))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-3 py-1.5 font-mono text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25"
            >
              {viewMode === 'deck' ? (
                <>
                  <LayoutGrid className="h-3.5 w-3.5" /> Grid View
                </>
              ) : (
                <>
                  <GalleryHorizontalEnd className="h-3.5 w-3.5" /> Sliding Deck
                </>
              )}
            </button>
          </div>
        </div>

        {/* MODE 1: Protein-Bars Fanned Sliding Certificate Deck */}
        {viewMode === 'deck' ? (
          <div className="mt-5">
            <div className="relative flex h-[430px] w-full items-center justify-center overflow-hidden sm:h-[360px]">
              {CERTIFICATES.map((cert, idx) => {
                const offset = getOffset(idx);
                const abs = Math.abs(offset);
                const isCenter = offset === 0;
                const theme = CARD_THEMES[idx % CARD_THEMES.length];

                // Hide cards beyond +/-2 to keep stage sleek
                if (abs > 2) return null;

                const translateX = offset * (isMobile ? 165 : 240);
                const rotateDeg = offset * 6;
                const scale = isCenter ? 1 : abs === 1 ? 0.87 : 0.75;
                const opacity = isCenter ? 1 : abs === 1 ? 0.78 : 0.42;
                const zIndex = 30 - abs * 10;

                return (
                  <motion.div
                    key={cert.id}
                    drag={isCenter && !reduced ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.22}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -55) nextCert();
                      else if (info.offset.x > 55) prevCert();
                    }}
                    onClick={() => {
                      if (!isCenter) {
                        setAutoSlide(false);
                        setActiveIdx(idx);
                      }
                    }}
                    animate={{
                      x: translateX,
                      rotate: rotateDeg,
                      scale,
                      opacity,
                    }}
                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    style={{ zIndex }}
                    className={`absolute w-[min(86vw,340px)] cursor-pointer overflow-hidden rounded-3xl border bg-gradient-to-br p-4 backdrop-blur-xl sm:w-[460px] sm:p-5 ${
                      theme.border
                    } ${theme.grad} ${isCenter ? theme.glow : ''}`}
                  >
                    <div className="flex flex-col gap-4 sm:flex-row">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenMedia({
                            type: 'image',
                            src: cert.imageSrc,
                            title: cert.title,
                            desc: `${cert.issuer} • ${cert.date}`,
                          });
                        }}
                        className="group relative h-32 w-full shrink-0 overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950 sm:h-40 sm:w-44"
                        aria-label={`Inspect ${cert.title}`}
                      >
                        <img
                          src={cert.imageSrc}
                          alt={cert.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <span className="absolute right-2 bottom-2 rounded-md bg-slate-950/90 p-1 text-slate-200">
                          <Maximize2 className="h-3 w-3" />
                        </span>
                      </button>

                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <span
                              className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${theme.pill}`}
                            >
                              {cert.badge}
                            </span>
                            <span className="font-mono text-[10px] text-slate-400">
                              {cert.date}
                            </span>
                          </div>
                          <h4 className="mt-2 font-['Space_Grotesk'] text-base font-bold text-white">
                            {cert.title}
                          </h4>
                          <p className="mt-0.5 text-xs text-slate-400">
                            {cert.issuer}
                            {cert.credentialId ? ` • ID: ${cert.credentialId}` : ''}
                          </p>
                          <ul className="mt-2.5 space-y-1 text-[11px] leading-relaxed text-slate-300">
                            {cert.bullets.map((b, i) => (
                              <li key={i} className="line-clamp-2">
                                • {b}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-800/80 pt-2.5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenMedia({
                                type: 'image',
                                src: cert.imageSrc,
                                title: cert.title,
                                desc: `${cert.issuer} • ${cert.date}`,
                              });
                            }}
                            className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-white hover:bg-white/20"
                          >
                            <Maximize2 className="h-3 w-3" /> Preview
                          </button>
                          {cert.pdfSrc && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onOpenMedia({
                                  type: 'pdf',
                                  src: cert.pdfSrc!,
                                  title: cert.title,
                                  desc: `${cert.issuer} • ${cert.date}`,
                                });
                              }}
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-950/80 px-2.5 py-1 font-mono text-[10px] text-cyan-300 hover:border-cyan-400"
                            >
                              <FileText className="h-3 w-3" /> PDF
                            </button>
                          )}
                          {cert.verifyUrl && (
                            <a
                              href={cert.verifyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-950/80 px-2.5 py-1 font-mono text-[10px] text-slate-300 hover:border-cyan-400 hover:text-white"
                            >
                              Verify <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Deck Controls + Pagination Dots */}
            <div className="mt-2 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={prevCert}
                aria-label="Previous certificate"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-200 transition-colors hover:border-cyan-400 hover:text-cyan-300"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-1.5">
                {CERTIFICATES.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    aria-label={`Show ${c.title}`}
                    onClick={() => {
                      setAutoSlide(false);
                      setActiveIdx(idx);
                    }}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeIdx ? 'w-7 bg-cyan-400' : 'w-2 bg-slate-700 hover:bg-slate-500'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={nextCert}
                aria-label="Next certificate"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-200 transition-colors hover:border-cyan-400 hover:text-cyan-300"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          /* MODE 2: Complete Expandable Certificates Grid with GSAP Proximity Scale */
          <ProximityGridContainer
            radius={270}
            maxScale={1.035}
            minScale={0.99}
            liftY={-4}
            className="mt-6 grid gap-4 md:grid-cols-2"
          >
            {CERTIFICATES.map((cert) => {
              const isExpanded = expandedCertId === cert.id;
              return (
                <div
                  key={cert.id}
                  data-proximity-item=""
                  className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/55 transition-colors hover:border-slate-700"
                >
                  <div className="flex flex-col gap-4 p-5 sm:flex-row">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenMedia({
                          type: 'image',
                          src: cert.imageSrc,
                          title: cert.title,
                          desc: `${cert.issuer} • ${cert.date}`,
                        })
                      }
                      className="group relative h-28 w-full shrink-0 overflow-hidden rounded-xl border border-slate-700 bg-slate-950 sm:w-40"
                      aria-label={`Inspect ${cert.title}`}
                    >
                      <img
                        src={cert.imageSrc}
                        alt={cert.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute right-2 bottom-2 rounded-md bg-slate-950/85 p-1 text-slate-200">
                        <Maximize2 className="h-3 w-3" />
                      </span>
                    </button>

                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-md border border-cyan-400/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
                            {cert.badge}
                          </span>
                          <span className="font-mono text-[11px] text-slate-400">{cert.date}</span>
                        </div>
                        <h4 className="mt-2 font-['Space_Grotesk'] text-base font-bold text-white">
                          {cert.title}
                        </h4>
                        <p className="mt-0.5 text-xs text-slate-400">
                          {cert.issuer}
                          {cert.credentialId ? ` • ID: ${cert.credentialId}` : ''}
                        </p>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setExpandedCertId(isExpanded ? '' : cert.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-300 hover:text-cyan-300"
                        >
                          Details
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        <div className="flex items-center gap-2">
                          {cert.pdfSrc && (
                            <button
                              type="button"
                              onClick={() =>
                                onOpenMedia({
                                  type: 'pdf',
                                  src: cert.pdfSrc!,
                                  title: cert.title,
                                  desc: `${cert.issuer} • ${cert.date}`,
                                })
                              }
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1 font-mono text-[11px] text-cyan-300 hover:border-cyan-400"
                            >
                              <FileText className="h-3 w-3" /> PDF
                            </button>
                          )}
                          {cert.verifyUrl && (
                            <a
                              href={cert.verifyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1 font-mono text-[11px] text-slate-300 hover:border-cyan-400 hover:text-white"
                            >
                              Verify <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={reduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-slate-800/80 bg-slate-950/60 px-5 py-3.5">
                          <ul className="space-y-1 text-xs leading-relaxed text-slate-300">
                            {cert.bullets.map((b, i) => (
                              <li key={i}>• {b}</li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </ProximityGridContainer>
        )}
      </div>
    </section>
  );
}
