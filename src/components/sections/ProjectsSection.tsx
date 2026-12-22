import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, Layers, Filter, X } from 'lucide-react';
import { GitHubIcon } from '../ui/BrandIcons';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../../data/projects';
import { SplitText } from '../motion/SplitText';
import { SparklingNeonWrap } from '../motion/NeonHeadline';
import { SpotlightCard } from '../motion/SpotlightCard';
import { AnchorWaveCanvas } from '../motion/AnchorWaveCanvas';
import { ProximityGridContainer, ProximityScaleMatrix } from '../motion/ProximityScaleGrid';
import { ArchitectureDiagram } from '../case-studies/ArchitectureDiagram';
import { useIsMobile } from '../../hooks/useMediaPreferences';

const CATEGORIES: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Engineering Work' },
  { id: 'ai-ml', label: 'AI, Multimodal & MILP' },
  { id: 'systems-vision', label: 'Systems, eBPF & Vision' },
  { id: 'data-science', label: 'Data Science & ML' },
];

export function ProjectsSection({
  onSelectProject,
  skillFilter,
  onClearSkillFilter,
}: {
  onSelectProject: (project: ProjectItem) => void;
  skillFilter: { label: string; projectIds: string[] } | null;
  onClearSkillFilter: () => void;
}) {
  const [categoryFilter, setCategoryFilter] = useState<'all' | ProjectCategory>('all');
  const [activeFeaturedId, setActiveFeaturedId] = useState<string>(PROJECTS[0].id);
  const isMobile = useIsMobile(640);

  const featuredProjects = useMemo(() => PROJECTS.filter((p) => p.featured), []);

  const activeFeatured =
    featuredProjects.find((p) => p.id === activeFeaturedId) ?? featuredProjects[0];

  const galleryProjects = useMemo(() => {
    return PROJECTS.filter((p) => {
      if (skillFilter && !skillFilter.projectIds.includes(p.id)) {
        return false;
      }
      if (categoryFilter === 'all') return true;
      return p.category === categoryFilter;
    });
  }, [categoryFilter, skillFilter]);

  return (
    <section
      id="projects"
      className="relative overflow-x-clip bg-[#060A18] py-14 text-slate-100 sm:py-16"
    >
      {/* Anchor-AI Rippling Particle Horizon Wave + Lab Grid */}
      <AnchorWaveCanvas />
      <div aria-hidden="true" className="bg-lab-grid pointer-events-none absolute inset-0 opacity-45" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-80 w-[680px] -translate-x-1/2 rounded-full bg-cyan-500/12 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Anchor-AI Section Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-block rounded-full border border-cyan-400/35 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-widest text-cyan-300 uppercase">
              02 // Flagship Systems &amp; Case Studies
            </span>
            <SparklingNeonWrap className="mt-2 block">
              <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
                <SplitText
                  text="Built systems, verified architectures."
                  wordClassName="neon-text-shimmer bg-gradient-to-r from-cyan-300 via-blue-400 to-pink-400 bg-clip-text text-transparent"
                />
              </h2>
            </SparklingNeonWrap>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-300">
            Select any flagship system below to trace its interactive data-flow blueprint step by step, or open the full engineering case study.
          </p>
        </div>

        {/* Flagship Case Study Interactive Spotlight (Anchor-AI Dark Obsidian Shell) */}
        <div className="mt-8 min-w-0 rounded-3xl border border-cyan-500/25 bg-[#0A1124]/85 p-4 shadow-[0_24px_70px_-20px_rgba(34,211,238,0.22)] backdrop-blur-xl sm:p-5">
          {/* Flagship Selector Tabs */}
          <div
            className="grid grid-cols-2 gap-2 pb-3 sm:flex sm:flex-wrap"
            role="tablist"
            aria-label="Flagship projects"
          >
            {featuredProjects.map((proj, index) => {
              const active = proj.id === activeFeatured.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFeaturedId(proj.id)}
                  className={`min-w-0 rounded-2xl border px-3 py-2.5 text-left transition-all sm:px-4 ${
                    active
                      ? 'border-cyan-400 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 text-white shadow-[0_0_20px_-4px_rgba(34,211,238,0.45)]'
                      : 'border-slate-800 bg-slate-950/80 text-slate-300 hover:border-cyan-500/50 hover:text-white'
                  }`}
                >
                  <span
                    className={`block truncate font-mono text-[10px] ${
                      active ? 'text-cyan-300' : 'text-slate-500'
                    }`}
                  >
                    0{index + 1} // {proj.categoryLabel}
                  </span>
                  <span className="mt-0.5 block truncate font-['Space_Grotesk'] text-xs font-bold sm:text-sm">
                    {proj.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Flagship Storytelling Stage */}
          <motion.div
            key={activeFeatured.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-2 grid min-w-0 gap-5 lg:grid-cols-12"
          >
            {/* Left Technical Briefing (Dark Glass Panel) */}
            <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/90 p-5 sm:p-6 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-cyan-400/35 bg-cyan-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan-200">
                    {activeFeatured.year}
                  </span>
                  {activeFeatured.badge && (
                    <span className="rounded-md border border-amber-400/35 bg-amber-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-amber-200">
                      {activeFeatured.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-['Space_Grotesk'] text-2xl font-bold text-white">
                  {activeFeatured.shortTitle}
                </h3>
                <p className="mt-1 text-xs font-medium text-cyan-300">{activeFeatured.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {activeFeatured.summary}
                </p>

                <div className="mt-3.5 rounded-xl border border-pink-500/25 bg-gradient-to-r from-cyan-950/40 to-pink-950/30 p-3">
                  <span className="block font-mono text-[10px] font-bold text-pink-300 uppercase">
                    Architectural Style &amp; Innovation
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-slate-200">
                    {activeFeatured.innovationAngle}
                  </p>
                </div>

                {/* Metrics Grid */}
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  {activeFeatured.verifiedMetrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-slate-800 bg-slate-900/75 px-3 py-2"
                    >
                      <span className="block font-mono text-[10px] text-slate-400 uppercase">
                        {m.label}
                      </span>
                      <span className="mt-0.5 block font-mono text-xs font-semibold text-cyan-300">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-800/80 pt-4">
                <button
                  type="button"
                  onClick={() => onSelectProject(activeFeatured)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-2.5 text-xs font-semibold text-slate-950 shadow-[0_0_24px_-6px_rgba(34,211,238,0.65)] transition-all hover:brightness-110"
                >
                  Open Full Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                {activeFeatured.links.slice(0, 2).map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400 hover:text-cyan-200"
                  >
                    {l.kind === 'github' ? (
                      <GitHubIcon className="h-3.5 w-3.5" />
                    ) : (
                      <ExternalLink className="h-3.5 w-3.5" />
                    )}
                    {l.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Right Interactive Architecture CAD Viewport */}
            <div className="min-w-0 lg:col-span-7">
              <ArchitectureDiagram
                caption={activeFeatured.architecture.caption}
                subsystems={activeFeatured.architecture.subsystems}
                nodes={activeFeatured.architecture.nodes}
                edges={activeFeatured.architecture.edges}
                traceSteps={activeFeatured.architecture.traceSteps}
                compact
              />
            </div>
          </motion.div>
        </div>

        {/* Interactive GSAP Proximity Architecture Signal Strip */}
        <div className="mt-7 rounded-2xl border border-slate-800/80 bg-slate-950/75 px-4 py-3 backdrop-blur-md">
          <ProximityScaleMatrix
            rows={2}
            cols={isMobile ? 10 : 20}
            shape="dot"
            palette="violet-blue"
            radius={130}
            minScale={0.6}
            maxScale={2.2}
            label="SYSTEM MATRIX // ARCHITECTURE PROXIMITY NODES"
          />
        </div>

        {/* Complete Filterable Engineering Index */}
        <div className="mt-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-cyan-400" />
              <h3 className="font-['Space_Grotesk'] text-xl font-bold text-white">
                Complete Project Archive ({galleryProjects.length})
              </h3>
            </div>

            <ProximityGridContainer
              radius={135}
              maxScale={1.11}
              minScale={0.97}
              liftY={-3}
              className="flex flex-wrap items-center gap-2"
            >
              {skillFilter && (
                <button
                  type="button"
                  data-proximity-item=""
                  onClick={onClearSkillFilter}
                  className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500 px-3 py-1.5 font-mono text-xs font-semibold text-slate-950 hover:bg-cyan-400"
                >
                  <Filter className="h-3 w-3" />
                  Skill: {skillFilter.label}
                  <X className="h-3 w-3" />
                </button>
              )}
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  data-proximity-item=""
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    categoryFilter === cat.id
                      ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                      : 'border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-600 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </ProximityGridContainer>
          </div>

          <ProximityGridContainer
            radius={280}
            maxScale={1.038}
            minScale={0.99}
            liftY={-5}
            className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {galleryProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                data-proximity-item=""
                layout
                initial={{ opacity: 0, x: idx % 2 === 0 ? -36 : 36, y: 16 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard className="group flex h-full flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/65 p-5 backdrop-blur-md transition-colors hover:border-cyan-400/50">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-cyan-300">
                        {project.categoryLabel}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">{project.year}</span>
                    </div>
                    <h4 className="mt-2 font-['Space_Grotesk'] text-lg font-bold text-white group-hover:text-cyan-300">
                      {project.shortTitle}
                    </h4>
                    <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-slate-300">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 5).map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-slate-800 bg-slate-950/80 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-3.5">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
                    >
                      Case Study &amp; Diagram <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <div className="flex items-center gap-2">
                      {project.links.slice(0, 2).map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.shortTitle} ${l.label}`}
                          className="rounded-lg border border-slate-800 bg-slate-950 p-1.5 text-slate-400 transition-colors hover:border-cyan-400 hover:text-cyan-300"
                        >
                          {l.kind === 'github' ? (
                            <GitHubIcon className="h-3.5 w-3.5" />
                          ) : (
                            <ExternalLink className="h-3.5 w-3.5" />
                          )}
                        </a>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </ProximityGridContainer>
        </div>
      </div>
    </section>
  );
}
