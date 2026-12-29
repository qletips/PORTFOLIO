import React from 'react';

export type ActiveTab = 'home' | 'projects';

interface NavbarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab, sectionId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onSelectTab }) => {
  const linkClass = (isActive: boolean) =>
    `whitespace-nowrap shrink-0 transition-colors duration-150 py-1 border-b cursor-pointer ${
      isActive
        ? 'text-offwhite border-cyanlaser'
        : 'text-zinc-300 border-transparent hover:text-offwhite hover:border-cyanlaser/70'
    }`;

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 pt-3 sm:pt-5 pointer-events-none">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 py-2.5 sm:py-3 rounded-2xl nav-glass pointer-events-auto">
        <button
          type="button"
          onClick={() => onSelectTab('home', 'hero')}
          className="text-sm sm:text-base font-bold tracking-tight text-offwhite whitespace-nowrap shrink-0 hover:text-cyanlaser transition-colors duration-150 cursor-pointer"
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
            aria-current={activeTab === 'home' ? 'page' : undefined}
            className={linkClass(activeTab === 'home')}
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
            className={linkClass(false)}
          >
            Méthode
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('home', 'outils')}
            className={linkClass(false)}
          >
            Outils
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('home', 'parcours')}
            className={linkClass(false)}
          >
            Parcours
          </button>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onSelectTab(activeTab === 'projects' ? 'home' : 'projects')}
            aria-current={activeTab === 'projects' ? 'page' : undefined}
            className="md:hidden inline-flex items-center justify-center px-3 py-2 rounded-xl border border-white/15 text-xs font-medium text-offwhite hover:border-cyanlaser/60 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {activeTab === 'projects' ? 'Accueil' : 'Projets'}
          </button>

          <a
            href="#contact"
            className="inline-flex items-center justify-center px-3.5 sm:px-4 py-2 rounded-xl bg-offwhite text-obsidian font-semibold text-xs sm:text-sm whitespace-nowrap shrink-0 hover:bg-cyanlaser transition-colors duration-150"
          >
            Me contacter
          </a>
        </div>
      </div>
    </header>
  );
};
