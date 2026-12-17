import { useRef } from 'react';
import { personalInfo } from '../config/personalInfo';
import ParticlePortrait from './ParticlePortrait';

export default function Hero() {
  const heroRef = useRef(null);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-[calc(100svh-56px)] md:min-h-[calc(100svh-64px)] flex flex-col justify-between overflow-hidden bg-ink border-b border-outline-strong"
    >
      <ParticlePortrait containerRef={heroRef} />

      {/* Top Massive Editorial Masthead */}
      <div className="hero-enter relative z-20 max-w-7xl w-full mx-auto px-page-x-mobile md:px-page-x pt-gutter-lg-mobile md:pt-gutter-2xl pointer-events-none">
        {/* Mobile Meta Bar */}
        <div className="flex md:hidden items-center justify-between border-b border-outline pb-gutter-xs mb-gutter-md">
          <span className="px-gutter-sm py-0.5 rounded-full liquid-glass-pill font-mono text-mono-sm text-primary uppercase">
            {personalInfo.portfolioLabelMobile}
          </span>
          <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full liquid-glass-pill font-mono text-mono-sm text-tertiary">
            <span className="w-2 h-2 rounded-full bg-tertiary pb-live-dot" aria-hidden="true" />
            <span>{personalInfo.education.graduation}</span>
          </span>
        </div>

        {/* Desktop Meta Bar */}
        <div className="hidden md:flex items-center justify-between border-b border-outline pb-gutter-md mb-gutter-lg">
          <span className="px-gutter-md py-1 rounded-full liquid-glass-pill font-mono text-mono-sm text-primary uppercase">
            {personalInfo.portfolioLabel}
          </span>
          <span className="px-gutter-md py-1 rounded-full liquid-glass-pill font-mono text-mono-sm text-muted uppercase">
            {personalInfo.education.shortLabel}
          </span>
        </div>

        <h1 className="font-display text-[clamp(36px,11.8vw,54px)] md:text-mega-display text-on-ink uppercase md:tracking-tighter">
          HI, I&apos;M
          <br />
          <span className="text-primary">{personalInfo.firstName}</span>
        </h1>
      </div>

      {/* Bottom Editorial Action Bar with Scrim */}
      <div className="hero-enter-delay relative z-20 w-full bg-gradient-to-t from-ink via-ink/90 to-transparent pt-gutter-xl-mobile pb-gutter-xl-mobile px-page-x-mobile md:pt-gutter-2xl md:pb-gutter-2xl md:px-0">
        <div className="max-w-7xl mx-auto md:px-page-x grid grid-cols-1 lg:grid-cols-12 gap-gutter-md md:gap-gutter-xl items-end">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <p className="font-headline text-headline-md-mobile md:text-headline-md text-on-ink text-balance">
              {personalInfo.hero.headline}
            </p>
            <p className="md:hidden font-mono text-mono-sm text-secondary uppercase">
              {personalInfo.hero.subheadlineMobile}
            </p>
            <p className="hidden md:block font-mono text-mono-sm text-secondary uppercase">
              {personalInfo.hero.subheadlineDesktop}
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col md:flex-row md:flex-wrap lg:justify-end items-stretch md:items-center gap-gutter-sm md:gap-gutter-md pt-gutter-xs md:pt-0">
            <a
              href="#projects"
              className="group w-full md:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg-mobile md:px-gutter-xl py-gutter-md rounded-sm bg-primary text-on-primary font-label text-label-lg-mobile md:text-label-lg uppercase transition-all duration-200 hover:brightness-105 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <span>Explore My Work</span>
              <span className="material-symbols-outlined text-title-md-mobile md:text-body-lg transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true">
                arrow_downward
              </span>
            </a>

            <a
              href={personalInfo.resumePath}
              download="Shahul_Hussain_Resume.pdf"
              className="resume-glow liquid-glass-btn w-full md:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg-mobile md:px-gutter-xl py-gutter-md rounded-sm border border-secondary/75 hover:border-secondary text-on-ink font-label text-label-lg-mobile md:text-label-lg uppercase transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="material-symbols-outlined text-primary text-title-md-mobile md:text-body-lg" aria-hidden="true">
                description
              </span>
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="hidden md:inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-md rounded-sm liquid-glass-btn border border-white/15 hover:border-white/40 text-on-ink font-label text-label-lg uppercase transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <span>Contact Me</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
