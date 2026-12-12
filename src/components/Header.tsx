import React from 'react';
import { Language } from '../types/chemistry';
import { UiStrings } from '../data/uiStrings';

interface HeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  strings: UiStrings;
}

export const Header: React.FC<HeaderProps> = ({ lang, onChangeLang, strings }) => {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-3 py-3 sm:px-6 lg:gap-8">
        {/* Zone 1: Single-line Brand Title */}
        <a
          href="#top"
          className="truncate text-sm font-bold tracking-tight text-slate-900 whitespace-nowrap sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
        >
          {strings.brandTitle}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <a
            href="#topics"
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-900 hover:underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
          >
            {strings.nav.topics}
          </a>
          <a
            href="#diagram"
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-900 hover:underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
          >
            {strings.nav.diagram}
          </a>
          <a
            href="#lab"
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-900 hover:underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
          >
            {strings.nav.lab}
          </a>
          <a
            href="#quiz"
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-900 hover:underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
          >
            {strings.nav.quiz}
          </a>
        </nav>

        {/* Zone 3: Prominent Language Switcher (KA / EN) */}
        <div
          role="group"
          aria-label={strings.langToggleLabel}
          className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1 shrink-0"
        >
          <button
            type="button"
            onClick={() => onChangeLang('ka')}
            aria-pressed={lang === 'ka'}
            className={`min-h-9 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
              lang === 'ka'
                ? 'bg-blue-700 text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            ქართული
          </button>
          <button
            type="button"
            onClick={() => onChangeLang('en')}
            aria-pressed={lang === 'en'}
            className={`min-h-9 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
              lang === 'en'
                ? 'bg-blue-700 text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            English
          </button>
        </div>
      </div>
    </header>
  );
};
