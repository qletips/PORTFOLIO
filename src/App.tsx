import { useCallback, useMemo, useState } from 'react';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroScene } from './components/HeroScene';
import { ArchitectureScene } from './components/ArchitectureScene';
import { CaseStudiesScene } from './components/CaseStudiesScene';
import { WorkflowPlayground } from './components/WorkflowPlayground';
import { ContactFooter } from './components/ContactFooter';
import { useReducedMotion } from './hooks/useReducedMotion';

export default function App() {
  const reducedMotion = useReducedMotion();

  const shouldSkipPreloader = useMemo(() => {
    if (reducedMotion) return true;
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('autostart') === '1';
  }, [reducedMotion]);

  const [heroReady, setHeroReady] = useState<boolean>(shouldSkipPreloader);

  const handlePreloaderComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  return (
    <div className="min-h-screen bg-obsidian text-offwhite">
      <Preloader skip={shouldSkipPreloader} onComplete={handlePreloaderComplete} />
      <Navbar />
      <main>
        <HeroScene ready={heroReady} />
        <ArchitectureScene />
        <CaseStudiesScene />
        <WorkflowPlayground />
      </main>
      <ContactFooter />
    </div>
  );
}
