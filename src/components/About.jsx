import { personalInfo } from '../config/personalInfo';
import { useReveal } from '../hooks/useReveal';

export default function About() {
  const [sectionRef, visible] = useReveal();

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-section-y-mobile md:py-section-y px-page-x-mobile md:px-page-x bg-surface border-b border-outline-strong"
    >
      <div className={`max-w-7xl mx-auto flex flex-col gap-gutter-lg-mobile md:gap-gutter-2xl reveal ${visible ? 'is-visible' : ''}`}>
        {/* Section Header */}
        <div className="flex flex-col md:grid md:grid-cols-12 gap-gutter-xs md:gap-gutter-xl items-baseline border-b border-outline pb-gutter-md md:pb-gutter-xl">
          <span className="md:col-span-2 font-mono text-mono-sm text-primary uppercase">
            02 / ABOUT ME
          </span>
          <h2 className="md:col-span-10 font-display text-editorial-xl-mobile md:text-editorial-xl text-on-surface uppercase text-balance">
            {personalInfo.about.heading}
          </h2>
        </div>

        {/* Content Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg-mobile md:gap-gutter-2xl items-start">
          {/* Mobile Bio */}
          <p className="md:hidden font-body text-body-md-mobile text-on-surface-container text-pretty">
            {personalInfo.about.bioMobile}
          </p>

          {/* Desktop Bio */}
          <div className="hidden md:flex lg:col-span-7 flex-col gap-gutter-lg">
            <p className="font-body text-body-lg text-on-surface-container text-pretty">
              {personalInfo.about.bioPrimary}
            </p>
            <p className="font-body text-body-lg text-muted text-pretty">
              {personalInfo.about.bioSecondary}
            </p>
          </div>

          {/* Right Cards */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <article className="rounded-md bg-surface-container border border-outline-strong hover:border-white/25 transition-colors duration-200 p-gutter-lg-mobile md:p-gutter-xl flex flex-col gap-gutter-sm md:gap-gutter-md">
              <header className="flex items-center justify-between border-b border-outline pb-gutter-xs md:pb-gutter-sm">
                <span className="font-mono text-mono-sm text-primary uppercase">EDUCATION</span>
                <span className="font-mono text-mono-sm text-on-surface tabular-nums">
                  {personalInfo.education.graduation} · CGPA {personalInfo.education.cgpa}
                </span>
              </header>
              <h3 className="font-headline text-title-md-mobile md:text-title-lg text-on-surface">
                {personalInfo.education.degree}
              </h3>
              <p className="font-body text-body-md-mobile md:text-body-md text-muted">
                {personalInfo.education.college} · Expected Graduation: {personalInfo.education.graduation}
              </p>
            </article>

            {/* Focus Areas Card (Desktop) */}
            <article className="hidden md:flex rounded-md bg-surface-container border border-outline-strong hover:border-white/25 transition-colors duration-200 p-gutter-xl flex-col gap-gutter-md">
              <header className="flex items-center justify-between border-b border-outline pb-gutter-sm">
                <span className="font-mono text-mono-sm text-secondary uppercase">FOCUS AREAS</span>
                <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
                  neurology
                </span>
              </header>
              <div className="flex flex-wrap gap-gutter-sm">
                {personalInfo.about.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="px-gutter-md py-gutter-xs rounded-xs bg-surface-chip border border-outline text-on-surface-chip font-label text-label-md"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
