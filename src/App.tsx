import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS, type ProjectItem } from './data/projects';
import { ScrollProgress } from './components/motion/ScrollProgress';
import { JarvisCursorHUD } from './components/motion/JarvisCursorHUD';
import { NeonRainCanvas } from './components/motion/NeonRainCanvas';
import { CinematicIntro } from './components/motion/CinematicIntro';
import { CurtainReveal } from './components/motion/CurtainReveal';
import { ScrollFlowTracks } from './components/motion/ScrollFlowTracks';
import { SectionWaveBridge } from './components/motion/SectionWaveBridge';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { TimelineSection } from './components/sections/TimelineSection';
import { AchievementsSection } from './components/sections/AchievementsSection';
import { ContactSection } from './components/sections/ContactSection';
import { CaseStudyModal } from './components/case-studies/CaseStudyModal';
import { MediaModal, type MediaModalPayload } from './components/ui/MediaModal';
import { useReducedMotion } from './hooks/useMediaPreferences';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeMedia, setActiveMedia] = useState<MediaModalPayload | null>(null);
  const [skillFilter, setSkillFilter] = useState<{ label: string; projectIds: string[] } | null>(
    null
  );
  const reduced = useReducedMotion();
  const [introActive, setIntroActive] = useState<boolean>(() => !reduced);
  const [zoomSettled, setZoomSettled] = useState<boolean>(false);

  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (activeProject || activeMedia || introActive) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [activeProject, activeMedia, introActive]);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -20 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const openProjectById = useCallback((projectId: string) => {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) setActiveProject(found);
  }, []);

  const navigateProject = useCallback(
    (direction: 'prev' | 'next') => {
      if (!activeProject) return;
      const idx = PROJECTS.findIndex((p) => p.id === activeProject.id);
      if (idx === -1) return;
      const nextIdx =
        direction === 'next'
          ? (idx + 1) % PROJECTS.length
          : (idx - 1 + PROJECTS.length) % PROJECTS.length;
      setActiveProject(PROJECTS[nextIdx]);
    },
    [activeProject]
  );

  const handleFilterBySkill = useCallback(
    (label: string, projectIds: string[]) => {
      setSkillFilter({ label, projectIds });
      scrollToSection('projects');
    },
    [scrollToSection]
  );

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen overflow-x-clip bg-[#050814] text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        Skip to main content
      </a>

      <CinematicIntro active={introActive} onComplete={() => setIntroActive(false)} />
      <ScrollProgress />
      <NeonRainCanvas />
      <JarvisCursorHUD />
      <Navbar
        onScrollTo={scrollToSection}
        onReplayIntro={() => {
          window.scrollTo({ top: 0 });
          setZoomSettled(false);
          setIntroActive(true);
        }}
      />

      {/* Portfolio Zoom + Cinematic Smooth Reveal */}
      <motion.main
        id="main-content"
        initial={reduced ? false : { scale: 0.93, opacity: 0.65 }}
        animate={{
          scale: introActive && !reduced ? 0.93 : 1,
          opacity: introActive && !reduced ? 0.65 : 1,
        }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        onAnimationComplete={() => {
          if (!introActive) setZoomSettled(true);
        }}
        style={zoomSettled ? { transform: 'none' } : undefined}
        className="origin-top"
      >
        <HeroSection onScrollTo={scrollToSection} onOpenProject={openProjectById} />
        <ScrollFlowTracks onOpenProject={openProjectById} />
        <SectionWaveBridge topColor="#040712" bottomColor="#090E1D" accentColor="#22d3ee" />
        <CurtainReveal>
          <AboutSection onScrollTo={scrollToSection} />
        </CurtainReveal>
        <SectionWaveBridge topColor="#090E1D" bottomColor="#060A18" accentColor="#ec4899" flip />
        <CurtainReveal>
          <ProjectsSection
            onSelectProject={setActiveProject}
            skillFilter={skillFilter}
            onClearSkillFilter={() => setSkillFilter(null)}
          />
        </CurtainReveal>
        <SectionWaveBridge topColor="#060A18" bottomColor="#050814" accentColor="#34d399" />
        <CurtainReveal>
          <SkillsSection
            onFilterProjectsBySkill={handleFilterBySkill}
            onSelectProject={setActiveProject}
          />
        </CurtainReveal>
        <SectionWaveBridge topColor="#050814" bottomColor="#090E1D" accentColor="#a855f7" flip />
        <CurtainReveal>
          <TimelineSection onOpenMedia={setActiveMedia} />
        </CurtainReveal>
        <SectionWaveBridge topColor="#090E1D" bottomColor="#050814" accentColor="#fbbf24" />
        <CurtainReveal>
          <AchievementsSection onOpenMedia={setActiveMedia} />
        </CurtainReveal>
        <SectionWaveBridge topColor="#050814" bottomColor="#090E1D" accentColor="#ec4899" flip />
        <CurtainReveal>
          <ContactSection />
        </CurtainReveal>
      </motion.main>

      <Footer onScrollTo={scrollToSection} />

      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onNavigate={navigateProject}
      />

      <MediaModal media={activeMedia} onClose={() => setActiveMedia(null)} />
    </div>
    </MotionConfig>
  );
}
