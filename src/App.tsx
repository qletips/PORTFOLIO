import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar, type ActiveTab, type HomeSectionId } from './components/Navbar';
import { HeroScene } from './components/HeroScene';
import { CaseStudiesScene } from './components/CaseStudiesScene';
import { ArchitectureScene } from './components/ArchitectureScene';
import { GuaranteesSection } from './components/GuaranteesSection';
import { ToolsSection } from './components/ToolsSection';
import { TimelineSection } from './components/TimelineSection';
import { ContactFooter } from './components/ContactFooter';
import { isNavbarOverLightBand } from './utils/scrollCraft';

const HOME_SECTION_IDS: HomeSectionId[] = ['hero', 'methode', 'outils', 'parcours'];

function getInitialTab(): ActiveTab {
  if (typeof window === 'undefined') return 'home';
  return window.location.hash === '#projets' ? 'projects' : 'home';
}

function getInitialSection(): HomeSectionId {
  if (typeof window === 'undefined') return 'hero';
  const slug = window.location.hash.replace('#', '') as HomeSectionId;
  return HOME_SECTION_IDS.includes(slug) ? slug : 'hero';
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>(getInitialTab);
  const [activeSection, setActiveSection] = useState<HomeSectionId>(getInitialSection);
  const [onLightBand, setOnLightBand] = useState(false);
  const navLockUntilRef = useRef(0);

  const scrollToElement = useCallback((id: string, behavior: ScrollBehavior = 'smooth') => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior });
        }
      });
    });
  }, []);

  useEffect(() => {
    const initialHash = window.location.hash.replace('#', '');
    if (
      initialHash === 'methode' ||
      initialHash === 'outils' ||
      initialHash === 'parcours' ||
      initialHash === 'contact'
    ) {
      if (initialHash !== 'contact') {
        navLockUntilRef.current = Date.now() + 800;
      }
      scrollToElement(initialHash, 'auto');
    }
  }, [scrollToElement]);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'projets') {
        setActiveTab('projects');
        setOnLightBand(false);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        return;
      }
      if (hash === 'contact') {
        scrollToElement('contact', 'smooth');
        return;
      }
      if (hash === '' || hash === 'hero') {
        setActiveTab('home');
        setActiveSection('hero');
        navLockUntilRef.current = Date.now() + 400;
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (HOME_SECTION_IDS.includes(hash as HomeSectionId)) {
        const sectionId = hash as HomeSectionId;
        setActiveTab('home');
        setActiveSection(sectionId);
        navLockUntilRef.current = Date.now() + 800;
        scrollToElement(sectionId, 'smooth');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [scrollToElement]);

  // Scroll-spy for active navigation item on Home
  useEffect(() => {
    if (activeTab !== 'home') {
      setOnLightBand(false);
      return;
    }

    const elements = HOME_SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < navLockUntilRef.current) return;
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

  // Adaptive navbar polarity over the full-bleed drafting-paper band (#garanties)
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

  const handleSelectTab = useCallback(
    (tab: ActiveTab, sectionId?: HomeSectionId) => {
      setActiveTab(tab);

      if (tab === 'projects') {
        setOnLightBand(false);
        window.history.replaceState(null, '', '#projets');
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        return;
      }

      if (!sectionId || sectionId === 'hero') {
        setActiveSection('hero');
        navLockUntilRef.current = Date.now() + 400;
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        return;
      }

      setActiveSection(sectionId);
      navLockUntilRef.current = Date.now() + 800;
      window.history.replaceState(null, '', `#${sectionId}`);
      scrollToElement(sectionId, 'smooth');
    },
    [scrollToElement]
  );

  return (
    <div className="min-h-screen bg-ground text-ink">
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
