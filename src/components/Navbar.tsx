import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 pt-3 sm:pt-5 pointer-events-none">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-8 px-4 sm:px-6 py-2.5 sm:py-3 rounded-2xl nav-glass pointer-events-auto">
        <a
          href="#hero"
          className="text-sm sm:text-base font-bold tracking-tight text-offwhite whitespace-nowrap shrink-0 hover:text-cyanlaser transition-colors duration-150"
        >
          Ben Balona
        </a>

        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-300"
        >
          <a
            href="#architecture"
            className="whitespace-nowrap shrink-0 hover:text-offwhite transition-colors duration-150 py-1 border-b border-transparent hover:border-cyanlaser/70"
          >
            Architecture
          </a>
          <a
            href="#projets"
            className="whitespace-nowrap shrink-0 hover:text-offwhite transition-colors duration-150 py-1 border-b border-transparent hover:border-cyanlaser/70"
          >
            Études de cas
          </a>
          <a
            href="#atelier"
            className="whitespace-nowrap shrink-0 hover:text-offwhite transition-colors duration-150 py-1 border-b border-transparent hover:border-cyanlaser/70"
          >
            L’Atelier
          </a>
        </nav>

        <a
          href="#contact"
          className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-offwhite text-obsidian font-semibold text-xs sm:text-sm whitespace-nowrap shrink-0 hover:bg-cyanlaser transition-colors duration-150"
        >
          Démarrer un projet
        </a>
      </div>
    </header>
  );
};
