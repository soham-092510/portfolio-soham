import { useState } from 'react';
import { motion } from 'motion/react';
import { Keyboard, ArrowUpRight, Terminal, CheckCircle2 } from 'lucide-react';
import { SKILL_KEYCAPS, CORE_CS_TOPICS, type SkillKeycap } from '../../data/skills';
import { PROJECTS, type ProjectItem } from '../../data/projects';
import { SplitText } from '../motion/SplitText';
import { SparklingNeonWrap } from '../motion/NeonHeadline';
import { ProximityGridContainer, ProximityScaleMatrix } from '../motion/ProximityScaleGrid';
import { SectionWebGLBackdrop } from '../backgrounds/SectionWebGLBackdrop';
import { useIsMobile } from '../../hooks/useMediaPreferences';

const ACCENT_STYLES = {
  cyan: 'border-cyan-400/45 text-cyan-300 bg-cyan-500/10',
  blue: 'border-blue-400/45 text-blue-300 bg-blue-500/10',
  violet: 'border-violet-400/45 text-violet-300 bg-violet-500/10',
  emerald: 'border-emerald-400/45 text-emerald-300 bg-emerald-500/10',
  amber: 'border-amber-400/45 text-amber-300 bg-amber-500/10',
};

export function SkillsSection({
  onFilterProjectsBySkill,
  onSelectProject,
}: {
  onFilterProjectsBySkill: (label: string, projectIds: string[]) => void;
  onSelectProject: (project: ProjectItem) => void;
}) {
  const [selectedSkill, setSelectedSkill] = useState<SkillKeycap>(SKILL_KEYCAPS[0]);
  const isMobile = useIsMobile(640);

  const linkedProjects = PROJECTS.filter((p) => selectedSkill.projectIds.includes(p.id));

  return (
    <section id="skills" className="relative overflow-x-clip bg-[#050814] py-14 sm:py-16">
      <SectionWebGLBackdrop variant="neon-glyphs" />
      <div aria-hidden="true" className="bg-lab-grid pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs tracking-widest text-emerald-400 uppercase">
              03 // Interactive Skill Matrix
            </span>
            <SparklingNeonWrap className="mt-1.5 block">
              <h2 className="text-3xl font-bold sm:text-4xl">
                <span className="neon-stroke-emerald mr-2 uppercase">TACTILE</span>
                <SplitText
                  text="engineering stack."
                  wordClassName="neon-text-shimmer bg-gradient-to-r from-emerald-300 via-cyan-300 to-violet-400 bg-clip-text text-transparent"
                />
              </h2>
            </SparklingNeonWrap>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-slate-400 sm:text-sm">
            Press any mechanical keycap to inspect verified project usage and architecture context — zero arbitrary percentage bars.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Interactive 3D Mechanical Keycap Deck */}
          <div className="lg:col-span-7" style={{ perspective: '1100px' }}>
            <div className="rounded-3xl border border-cyan-500/20 bg-gradient-to-b from-slate-900/95 to-slate-950 p-4 shadow-[0_24px_60px_-20px_rgba(34,211,238,0.2)] transition-transform duration-500 sm:p-6 lg:[transform:rotateX(6deg)] lg:hover:[transform:rotateX(0deg)]">
              <div className="mb-5 flex items-center justify-between border-b border-slate-800/80 pb-3">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                  <Keyboard className="h-4 w-4 text-cyan-400" />
                  SOHAM-STACK // 12-KEY ENGINEERING MATRIX
                </div>
                <span className="font-mono text-[10px] text-slate-500 uppercase">
                  Click keycap to inspect
                </span>
              </div>

              <ProximityGridContainer
                radius={175}
                maxScale={1.11}
                minScale={0.965}
                liftY={-5}
                className="grid grid-cols-2 gap-2.5 min-[390px]:grid-cols-3 sm:grid-cols-4 sm:gap-4"
              >
                {SKILL_KEYCAPS.map((key) => {
                  const isActive = key.id === selectedSkill.id;
                  return (
                    <div key={key.id} data-proximity-item="">
                      <button
                        type="button"
                        onClick={() => setSelectedSkill(key)}
                        aria-pressed={isActive}
                        className={`keycap-3d group relative flex h-full w-full flex-col justify-between rounded-2xl border p-3.5 text-left ${
                          isActive
                            ? 'is-active border-cyan-400 bg-slate-800/95 ring-1 ring-cyan-400/50'
                            : 'border-slate-700/80 bg-slate-900/95 hover:border-slate-500'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                              ACCENT_STYLES[key.accent]
                            }`}
                          >
                            {key.code}
                          </span>
                          <span
                            className={`h-1.5 w-1.5 rounded-full transition-colors ${
                              isActive ? 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]' : 'bg-slate-700'
                            }`}
                          />
                        </div>
                        <span className="mt-3 block font-['Space_Grotesk'] text-xs font-semibold text-slate-100 sm:text-sm">
                          {key.name}
                        </span>
                        <span className="mt-0.5 block font-mono text-[9px] text-slate-500">
                          {key.projectIds.length} {key.projectIds.length === 1 ? 'project' : 'projects'}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </ProximityGridContainer>

              {/* CS Core Strip with GSAP Proximity Scale */}
              <div className="mt-6 border-t border-slate-800/80 pt-4">
                <span className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
                  Computer Science Foundations (SPIT CSE)
                </span>
                <ProximityGridContainer
                  radius={120}
                  maxScale={1.16}
                  minScale={0.97}
                  liftY={-3}
                  className="mt-2.5 flex flex-wrap gap-1.5"
                >
                  {CORE_CS_TOPICS.map((topic) => (
                    <span
                      key={topic}
                      data-proximity-item=""
                      className="cursor-default rounded-lg border border-slate-800 bg-slate-950/90 px-2.5 py-1 font-mono text-[10px] text-slate-300 transition-colors hover:border-emerald-400/50 hover:text-emerald-200"
                    >
                      {topic}
                    </span>
                  ))}
                </ProximityGridContainer>
              </div>
            </div>
          </div>

          {/* Live Skill Telemetry Inspector */}
          <div className="lg:col-span-5">
            <motion.div
              key={selectedSkill.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24 }}
              className="rounded-3xl border border-slate-800 bg-slate-900/65 p-6 backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-full border px-3 py-1 font-mono text-[11px] font-semibold ${
                    ACCENT_STYLES[selectedSkill.accent]
                  }`}
                >
                  {selectedSkill.category}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                  KEY::{selectedSkill.code}
                </span>
              </div>

              <h3 className="mt-4 font-['Space_Grotesk'] text-2xl font-bold text-white">
                {selectedSkill.name}
              </h3>

              <div className="mt-4 space-y-3">
                <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
                  <span className="font-mono text-[10px] tracking-wider text-cyan-400 uppercase">
                    What I Built With It
                  </span>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {selectedSkill.builtWith}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
                  <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-emerald-400 uppercase">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Verified Evidence
                  </span>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {selectedSkill.evidenceNote}
                  </p>
                </div>
              </div>

              {/* Linked Projects */}
              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-slate-400 uppercase">
                    Systems Using {selectedSkill.code} ({linkedProjects.length})
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onFilterProjectsBySkill(selectedSkill.name, selectedSkill.projectIds)
                    }
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-cyan-300 hover:text-cyan-200"
                  >
                    Filter Archive <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>

                <div className="mt-2.5 space-y-2">
                  {linkedProjects.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => onSelectProject(proj)}
                      className="flex w-full items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5 text-left transition-colors hover:border-cyan-400/50 hover:bg-slate-900"
                    >
                      <div>
                        <span className="block text-xs font-semibold text-white">
                          {proj.shortTitle}
                        </span>
                        <span className="block font-mono text-[10px] text-slate-400">
                          {proj.categoryLabel}
                        </span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-cyan-400" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Proximity Signal Bars */}
              <div className="mt-5 rounded-2xl border border-slate-800 bg-slate-950/85 p-3.5">
                <ProximityScaleMatrix
                  rows={2}
                  cols={isMobile ? 10 : 14}
                  shape="bar"
                  palette="emerald-cyan"
                  radius={115}
                  minScale={0.65}
                  maxScale={2.1}
                  label="SIGNAL MATRIX // HOVER OR CLICK"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
