import { useCallback, useEffect, useState } from 'react';
import { Navbar, type ActiveTab, type HomeSectionId } from './components/Navbar';
import { HeroScene } from './components/HeroScene';
import { CaseStudiesScene } from './components/CaseStudiesScene';
import { ArchitectureScene } from './components/ArchitectureScene';
import { GuaranteesSection } from './components/GuaranteesSection';
import { ToolsSection } from './components/ToolsSection';
import { TimelineSection } from './components/TimelineSection';
import { ContactFooter } from './components/ContactFooter';
import { isNavbarOverLightBand } from './utils/scrollCraft';

function getInitialTab(): ActiveTab {
  if (typeof window === 'undefined') return 'home';
  return window.location.hash === '#projets' ? 'projects' : 'home';
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>(getInitialTab);
  const [activeSection, setActiveSection] = useState<HomeSectionId>('hero');
  const [onLightBand, setOnLightBand] = useState(false);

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

  // Scroll-spy for active navigation item on Home
  useEffect(() => {
    if (activeTab !== 'home') {
      setOnLightBand(false);
      return;
    }

    const ids: HomeSectionId[] = ['hero', 'methode', 'outils', 'parcours'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveSection(visible.target.id as HomeSectionId);
        }
      },
      { rootMargin: '-28% 0px -48% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeTab]);

  // Adaptive navbar polarity over the full-bleed warm-stone band (#garanties)
  useEffect(() => {
    if (activeTab !== 'home') return;
    let rafId = 0;

    const checkBand = () => {
      rafId = 0;
      const band = document.querySelector('[data-sc-band="light"]');
      if (!band) {
        setOnLightBand(false);
        return;
      }
      const rect = band.getBoundingClientRect();
      setOnLightBand(isNavbarOverLightBand(rect.top, rect.bottom, 48));
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(checkBand);
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    checkBand();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [activeTab]);

  // Scrollcraft cue contract: every [data-sc-reveal] always resolves cleanly to opacity: 1
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-sc-reveal]'));
    if (items.length === 0) return;

    if (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      items.forEach((el) => el.classList.add('sc-revealed'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('sc-revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    items.forEach((el) => revealObserver.observe(el));
    return () => revealObserver.disconnect();
  }, [activeTab]);

  const handleSelectTab = useCallback((tab: ActiveTab, sectionId?: HomeSectionId) => {
    setActiveTab(tab);

    if (tab === 'projects') {
      setOnLightBand(false);
      window.history.replaceState(null, '', '#projets');
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }

    if (!sectionId || sectionId === 'hero') {
      setActiveSection('hero');
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }

    setActiveSection(sectionId);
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

  return (
    <div className="min-h-screen bg-ground text-ink">
      {/* Subtle analog grain depth plane */}
      <div aria-hidden="true" className="sc-grain" />

      <Navbar
        activeTab={activeTab}
        activeSection={activeSection}
        onLightBand={onLightBand}
        onSelectTab={handleSelectTab}
      />

      <main>
        {activeTab === 'home' ? (
          <>
            <HeroScene onOpenProjects={() => handleSelectTab('projects')} />
            <ArchitectureScene />
            <GuaranteesSection />
            <ToolsSection />
            <TimelineSection onOpenProjects={() => handleSelectTab('projects')} />
          </>
        ) : (
          <CaseStudiesScene onBackHome={() => handleSelectTab('home', 'hero')} />
        )}
      </main>

      <ContactFooter onSelectTab={handleSelectTab} />
    </div>
  );
}
