import { useCallback, useEffect, useMemo, useState } from 'react';
import { Preloader } from './components/Preloader';
import { Navbar, type ActiveTab } from './components/Navbar';
import { HeroScene } from './components/HeroScene';
import { CaseStudiesScene } from './components/CaseStudiesScene';
import { ArchitectureScene } from './components/ArchitectureScene';
import { ToolsSection } from './components/ToolsSection';
import { TimelineSection } from './components/TimelineSection';
import { ContactFooter } from './components/ContactFooter';
import { useReducedMotion } from './hooks/useReducedMotion';

function getInitialTab(): ActiveTab {
  if (typeof window === 'undefined') return 'home';
  return window.location.hash === '#projets' ? 'projects' : 'home';
}

export default function App() {
  const reducedMotion = useReducedMotion();

  const shouldSkipPreloader = useMemo(() => {
    if (reducedMotion) return true;
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('autostart') === '1';
  }, [reducedMotion]);

  const [heroReady, setHeroReady] = useState<boolean>(shouldSkipPreloader);
  const [activeTab, setActiveTab] = useState<ActiveTab>(getInitialTab);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#projets') {
        setActiveTab('projects');
      } else if (
        window.location.hash === '#hero' ||
        window.location.hash === '#methode' ||
        window.location.hash === '#outils' ||
        window.location.hash === '#parcours'
      ) {
        setActiveTab('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectTab = useCallback((tab: ActiveTab, sectionId?: string) => {
    setActiveTab(tab);

    if (tab === 'projects') {
      window.history.replaceState(null, '', '#projets');
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }

    if (!sectionId || sectionId === 'hero') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }

    window.history.replaceState(null, '', `#${sectionId}`);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  return (
    <div className="min-h-screen bg-obsidian text-offwhite">
      <Preloader skip={shouldSkipPreloader} onComplete={handlePreloaderComplete} />
      <Navbar activeTab={activeTab} onSelectTab={handleSelectTab} />
      <main>
        {activeTab === 'home' ? (
          <>
            <HeroScene ready={heroReady} onOpenProjects={() => handleSelectTab('projects')} />
            <ArchitectureScene />
            <ToolsSection />
            <TimelineSection />
          </>
        ) : (
          <CaseStudiesScene onBackHome={() => handleSelectTab('home', 'hero')} />
        )}
      </main>
      <ContactFooter onSelectTab={handleSelectTab} />
    </div>
  );
}
