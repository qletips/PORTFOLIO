import React from 'react';

export type ActiveTab = 'home' | 'projects';
export type HomeSectionId = 'hero' | 'methode' | 'outils' | 'parcours';

interface NavbarProps {
  activeTab: ActiveTab;
  activeSection: HomeSectionId;
  onLightBand: boolean;
  onSelectTab: (tab: ActiveTab, sectionId?: HomeSectionId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  activeSection,
  onLightBand,
  onSelectTab,
}) => {
  const isLight = activeTab === 'home' && onLightBand;

  const linkClass = (isActive: boolean) =>
    `whitespace-nowrap shrink-0 transition-colors duration-200 py-2 border-b cursor-pointer ${
      isLight
        ? isActive
          ? 'text-ink-dark border-accent-dark'
          : 'text-ink-dark-muted border-transparent hover:text-ink-dark hover:border-ink-dark/40'
          : isActive
            ? 'text-ink border-accent-soft'
            : 'text-ink-muted border-transparent hover:text-ink hover:border-accent-soft/60'
    }`;

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 pt-3 sm:pt-5 pointer-events-none">
      <div
        data-testid="main-navbar"
        className={`max-w-6xl mx-auto flex items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl pointer-events-auto ${
          isLight ? 'sc-nav-light' : 'sc-nav'
        }`}
      >
        <button
          type="button"
          onClick={() => onSelectTab('home', 'hero')}
          className={`font-display text-base sm:text-lg font-semibold tracking-[-0.02em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
            isLight
              ? 'text-ink-dark hover:text-accent-dark'
              : 'text-ink hover:text-accent-soft'
          }`}
        >
          Ben Balona
        </button>

        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          <button
            type="button"
            onClick={() => onSelectTab('home', 'hero')}
            aria-current={activeTab === 'home' && activeSection === 'hero' ? 'page' : undefined}
            className={linkClass(activeTab === 'home' && activeSection === 'hero')}
          >
            Accueil
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('projects')}
            aria-current={activeTab === 'projects' ? 'page' : undefined}
            className={linkClass(activeTab === 'projects')}
          >
            Projets
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('home', 'methode')}
            aria-current={activeTab === 'home' && activeSection === 'methode' ? 'page' : undefined}
            className={linkClass(activeTab === 'home' && activeSection === 'methode')}
          >
            Méthode
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('home', 'outils')}
            aria-current={activeTab === 'home' && activeSection === 'outils' ? 'page' : undefined}
            className={linkClass(activeTab === 'home' && activeSection === 'outils')}
          >
            Outils
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('home', 'parcours')}
            aria-current={activeTab === 'home' && activeSection === 'parcours' ? 'page' : undefined}
            className={linkClass(activeTab === 'home' && activeSection === 'parcours')}
          >
            Parcours
          </button>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onSelectTab(activeTab === 'projects' ? 'home' : 'projects')}
            aria-current={activeTab === 'projects' ? 'page' : undefined}
            className={`md:hidden inline-flex items-center justify-center min-h-[40px] px-3.5 py-2 rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              isLight
                ? 'border-ink-dark/20 text-ink-dark hover:border-accent-dark'
                : 'border-ink/15 text-ink hover:border-accent-soft/60'
            }`}
          >
            {activeTab === 'projects' ? 'Accueil' : 'Projets'}
          </button>

          <a
            href="#contact"
            className={`inline-flex items-center justify-center min-h-[40px] px-3.5 sm:px-4 py-2 rounded-lg font-semibold text-xs sm:text-sm whitespace-nowrap shrink-0 transition-colors duration-200 ${
              isLight
                ? 'bg-ink-dark text-band hover:bg-accent-dark hover:text-ink'
                : 'bg-ink text-ground hover:bg-accent hover:text-ink'
            }`}
          >
            Me contacter
          </a>
        </div>
      </div>
    </header>
  );
};
