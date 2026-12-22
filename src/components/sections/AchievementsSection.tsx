import { useState } from 'react';
import { motion } from 'motion/react';
import { Award, ExternalLink, FileText, Maximize2, ChevronDown } from 'lucide-react';
import {
  ACHIEVEMENT_HIGHLIGHTS,
  ACHIEVEMENT_STATS,
  CERTIFICATES,
} from '../../data/achievements';
import { SplitText } from '../motion/SplitText';
import { SpotlightCard } from '../motion/SpotlightCard';
import { SparklingNeonWrap } from '../motion/NeonHeadline';
import { SectionWebGLBackdrop } from '../backgrounds/SectionWebGLBackdrop';
import type { MediaModalPayload } from '../ui/MediaModal';

export function AchievementsSection({
  onOpenMedia,
}: {
  onOpenMedia: (payload: MediaModalPayload) => void;
}) {
  const [expandedCertId, setExpandedCertId] = useState<string>(CERTIFICATES[0].id);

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
            Real competition rankings, internship records, and issuer-verified technical certificates. Click any thumbnail or button to inspect full evidence.
          </p>
        </div>

        {/* Verified Stats Strip */}
        <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {ACHIEVEMENT_STATS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <SpotlightCard className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
                <span className="font-['Space_Grotesk'] text-3xl font-bold text-cyan-300 sm:text-4xl">
                  {stat.prefix ?? ''}
                  {stat.value}
                  {stat.suffix ?? ''}
                </span>
                <p className="mt-1.5 text-sm font-semibold text-white">{stat.label}</p>
                <p className="mt-0.5 text-xs text-slate-400">{stat.detail}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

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

        {/* Expandable Verified Certificates Gallery */}
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {CERTIFICATES.map((cert) => {
            const isExpanded = expandedCertId === cert.id;
            return (
              <div
                key={cert.id}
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
                      <h3 className="mt-2 font-['Space_Grotesk'] text-base font-bold text-white">
                        {cert.title}
                      </h3>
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

                {isExpanded && (
                  <div className="border-t border-slate-800/80 bg-slate-950/60 px-5 py-3.5">
                    <ul className="space-y-1 text-xs leading-relaxed text-slate-300">
                      {cert.bullets.map((b, i) => (
                        <li key={i}>• {b}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
