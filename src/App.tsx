import { Suspense, lazy, useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useLenisGsap } from './hooks/useLenisGsap';
import { Preloader } from './components/Preloader';
import { ScrollProgress } from './components/ScrollProgress';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { WebGLFallback } from './components/three/SceneErrorBoundary';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { EducationSection } from './components/sections/EducationSection';
import { ResumeSection } from './components/sections/ResumeSection';
import { ContactSection } from './components/sections/ContactSection';

// Lazy-load heavy Three.js / R3F bundle so initial UI renders instantly
const Scene3D = lazy(() => import('./components/three/Scene3D'));

export function App() {
  const reducedMotion = useReducedMotion();
  const [preloaderDone, setPreloaderDone] = useState(false);

  // Sync Lenis smooth scrolling with GSAP ScrollTrigger
  useLenisGsap(!reducedMotion);

  const handleComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* Persistent scroll-controlled 3D Digital Universe (fixed behind all sections) */}
      <Suspense fallback={<WebGLFallback />}>
        <Scene3D reducedMotion={reducedMotion} />
      </Suspense>

      {/* Subtle atmospheric film grain */}
      <div aria-hidden="true" className="grain-overlay" />

      {/* Top scroll progress laser */}
      <ScrollProgress />

      {/* Desktop custom orbital cursor */}
      <CustomCursor disabled={reducedMotion} />

      {/* Brief cinematic boot loader */}
      <Preloader onComplete={handleComplete} reducedMotion={reducedMotion} />

      {/* Floating glass navigation */}
      <Navbar />

      {/* Main narrative scroll experience floating over live 3D camera journey */}
      <main className="relative z-10 bg-transparent text-[#F2F2EE]">
        <HeroSection
          ready={preloaderDone || reducedMotion}
          reducedMotion={reducedMotion}
        />
        <AboutSection reducedMotion={reducedMotion} />
        <ProjectsSection reducedMotion={reducedMotion} />
        <SkillsSection reducedMotion={reducedMotion} />
        <ExperienceSection reducedMotion={reducedMotion} />
        <EducationSection reducedMotion={reducedMotion} />
        <ResumeSection reducedMotion={reducedMotion} />
      </main>

      <div className="relative z-10">
        <ContactSection reducedMotion={reducedMotion} />
      </div>
    </MotionConfig>
  );
}

export default App;
