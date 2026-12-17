import { useEffect, useState } from 'react';
import { personalInfo } from '../config/personalInfo';

function formatIST(date) {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(date);
  } catch {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(date);
  }
}

export default function Header() {
  const [clock, setClock] = useState(() => formatIST(new Date()));
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setClock(formatIST(new Date()));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 liquid-glass-nav transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x h-14 md:h-16 flex items-center justify-between gap-gutter-sm md:gap-gutter-lg">
        {/* Left: Mobile Menu Toggle + Brand + Desktop Clock & Status */}
        <div className="flex items-center gap-gutter-md md:gap-gutter-lg">
          <button
            id="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="nav-dropdown"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-grid place-items-center w-8 h-8 rounded-xs liquid-glass-btn border border-white/15 text-on-ink transition-colors duration-200"
          >
            <span className="material-symbols-outlined text-title-md-mobile" aria-hidden="true">
              {menuOpen ? 'close' : 'menu'}
            </span>
          </button>

          <a
            href="#hero"
            onClick={closeMenu}
            className="font-display text-title-md-mobile md:text-title-md text-on-ink tracking-tight uppercase"
          >
            {personalInfo.brand}
          </a>

          <span className="hidden md:inline-block w-px h-4 bg-outline-strong" aria-hidden="true" />

          <span className="hidden md:inline font-mono text-mono-sm text-muted tabular-nums">
            {clock}
          </span>

          <span className="hidden lg:inline-flex items-center gap-gutter-sm px-gutter-md py-1 rounded-full liquid-glass-pill font-mono text-mono-sm text-tertiary">
            <span className="w-2 h-2 rounded-full bg-tertiary pb-live-dot" aria-hidden="true" />
            <span>{personalInfo.statusText}</span>
          </span>
        </div>

        {/* Right: Mobile Clock + Contact / Desktop Inline Nav */}
        <div className="flex items-center gap-gutter-sm md:gap-0">
          <span className="md:hidden font-mono text-mono-sm text-muted tabular-nums">
            {clock}
          </span>
          <a
            href="#contact"
            className="md:hidden px-gutter-md py-gutter-xs rounded-xs bg-primary text-on-primary font-label text-label-md uppercase transition-all duration-200 hover:brightness-105 active:scale-[0.98]"
          >
            Contact
          </a>

          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-gutter-xl">
            <a
              href="#about"
              className="relative py-1 font-label text-label-md text-muted hover:text-on-ink uppercase transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-200 hover:after:w-full"
            >
              About
            </a>
            <a
              href="#projects"
              className="relative py-1 font-label text-label-md text-muted hover:text-on-ink uppercase transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-200 hover:after:w-full"
            >
              Projects
            </a>
            <a
              href="#stack"
              className="relative py-1 font-label text-label-md text-muted hover:text-on-ink uppercase transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-200 hover:after:w-full"
            >
              Stack
            </a>
            <a
              href="#journey"
              className="relative py-1 font-label text-label-md text-muted hover:text-on-ink uppercase transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-200 hover:after:w-full"
            >
              Journey
            </a>
            <a
              href="#contact"
              className="px-gutter-lg py-gutter-sm rounded-xs bg-primary text-on-primary font-label text-label-md uppercase transition-all duration-200 hover:brightness-105 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              Contact
            </a>
          </nav>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <div
        id="nav-dropdown"
        hidden={!menuOpen}
        role="dialog"
        aria-label="Mobile menu"
        className="md:hidden border-t border-white/10 liquid-glass-nav px-page-x-mobile py-gutter-md"
      >
        <ol className="flex flex-col gap-gutter-xs">
          <li>
            <a
              href="#about"
              onClick={closeMenu}
              className="block py-gutter-xs font-mono text-mono-sm text-on-ink uppercase"
            >
              01 / About Me
            </a>
          </li>
          <li>
            <a
              href="#projects"
              onClick={closeMenu}
              className="block py-gutter-xs font-mono text-mono-sm text-on-ink uppercase"
            >
              02 / Projects
            </a>
          </li>
          <li>
            <a
              href="#stack"
              onClick={closeMenu}
              className="block py-gutter-xs font-mono text-mono-sm text-on-ink uppercase"
            >
              03 / Tech Stack
            </a>
          </li>
          <li>
            <a
              href="#journey"
              onClick={closeMenu}
              className="block py-gutter-xs font-mono text-mono-sm text-on-ink uppercase"
            >
              04 / My Journey
            </a>
          </li>
          <li>
            <a
              href="#exploring"
              onClick={closeMenu}
              className="block py-gutter-xs font-mono text-mono-sm text-on-ink uppercase"
            >
              05 / What&apos;s Next
            </a>
          </li>
          <li>
            <a
              href="#contact"
              onClick={closeMenu}
              className="block py-gutter-xs font-mono text-mono-sm text-primary uppercase"
            >
              06 / Contact
            </a>
          </li>
        </ol>
      </div>
    </header>
  );
}
