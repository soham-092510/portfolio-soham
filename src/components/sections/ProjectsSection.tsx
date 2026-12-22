import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, Layers, Filter, X } from 'lucide-react';
import { GitHubIcon } from '../ui/BrandIcons';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../../data/projects';
import { SplitText } from '../motion/SplitText';
import { SparklingNeonWrap } from '../motion/NeonHeadline';
import { ArchitectureDiagram } from '../case-studies/ArchitectureDiagram';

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
      className="relative z-[3] overflow-x-clip bg-[#F8FAFC] py-14 text-slate-900 sm:py-16"
    >
      <div aria-hidden="true" className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Editorial Section Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-block rounded-full bg-slate-950 px-3 py-1 font-mono text-[11px] font-semibold tracking-widest text-cyan-300 uppercase">
              02 // Flagship Systems &amp; Case Studies
            </span>
            <SparklingNeonWrap className="mt-2 block">
              <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
                <SplitText
                  text="Built systems, verified architectures."
                  wordClassName="neon-text-shimmer bg-gradient-to-r from-indigo-700 via-cyan-600 to-fuchsia-600 bg-clip-text text-transparent"
                />
              </h2>
            </SparklingNeonWrap>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Select any flagship system below to inspect its interactive data-flow diagram, or open the full engineering case study.
          </p>
        </div>

        {/* Flagship Case Study Interactive Spotlight (Editorial Split) */}
        <div className="mt-8 min-w-0 rounded-3xl border border-slate-200/90 bg-[#EEF2F8]/80 p-4 shadow-sm sm:p-5">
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
                      ? 'border-slate-900 bg-slate-950 text-white shadow-md'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-cyan-500/60 hover:text-slate-950'
                  }`}
                >
                  <span
                    className={`block truncate font-mono text-[10px] ${
                      active ? 'text-cyan-300' : 'text-slate-400'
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
            className="mt-3 grid min-w-0 gap-6 lg:grid-cols-12"
          >
            {/* Left Technical Briefing */}
            <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-cyan-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan-800 ring-1 ring-cyan-200">
                    {activeFeatured.year}
                  </span>
                  {activeFeatured.badge && (
                    <span className="rounded-md bg-amber-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200">
                      {activeFeatured.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-['Space_Grotesk'] text-2xl font-bold text-slate-950">
                  {activeFeatured.shortTitle}
                </h3>
                <p className="mt-1 text-xs font-medium text-cyan-700">{activeFeatured.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {activeFeatured.summary}
                </p>

                <div className="mt-3.5 rounded-xl border border-cyan-200/80 bg-cyan-50/70 p-3">
                  <span className="block font-mono text-[10px] font-bold text-cyan-800 uppercase">
                    Architectural Style &amp; Innovation
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">
                    {activeFeatured.innovationAngle}
                  </p>
                </div>

                {/* Metrics Grid */}
                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  {activeFeatured.verifiedMetrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-slate-200/90 bg-slate-50 px-3 py-2"
                    >
                      <span className="block font-mono text-[10px] text-slate-500 uppercase">
                        {m.label}
                      </span>
                      <span className="mt-0.5 block font-mono text-xs font-semibold text-slate-900">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => onSelectProject(activeFeatured)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-cyan-700"
                >
                  Open Full Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                {activeFeatured.links.slice(0, 2).map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-900 hover:text-slate-950"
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

            {/* Right Interactive Architecture Diagram */}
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

        {/* Complete Filterable Engineering Index */}
        <div className="mt-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-cyan-700" />
              <h3 className="font-['Space_Grotesk'] text-xl font-bold text-slate-950">
                Complete Project Archive ({galleryProjects.length})
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {skillFilter && (
                <button
                  type="button"
                  onClick={onClearSkillFilter}
                  className="inline-flex items-center gap-1.5 rounded-full bg-cyan-600 px-3 py-1.5 font-mono text-xs font-medium text-white hover:bg-cyan-700"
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
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    categoryFilter === cat.id
                      ? 'border-slate-950 bg-slate-950 text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-slate-500'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {galleryProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35 }}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:-translate-y-1 hover:border-cyan-500/60 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-cyan-700">
                      {project.categoryLabel}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">{project.year}</span>
                  </div>
                  <h4 className="mt-2 font-['Space_Grotesk'] text-lg font-bold text-slate-950 group-hover:text-cyan-700">
                    {project.shortTitle}
                  </h4>
                  <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-slate-600">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900 hover:text-cyan-700"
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
                        className="rounded-lg border border-slate-200 p-1.5 text-slate-600 transition-colors hover:border-cyan-500 hover:text-cyan-700"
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
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
