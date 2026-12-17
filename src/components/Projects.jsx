import { personalInfo } from '../config/personalInfo';
import { useReveal } from '../hooks/useReveal';

export default function Projects() {
  const [sectionRef, visible] = useReveal();

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-section-y-mobile md:py-section-y px-page-x-mobile md:px-page-x bg-ink border-b border-outline-strong"
    >
      <div className={`max-w-7xl mx-auto flex flex-col gap-gutter-lg-mobile md:gap-gutter-2xl reveal ${visible ? 'is-visible' : ''}`}>
        {/* Section Header */}
        <div className="flex flex-col md:grid md:grid-cols-12 gap-gutter-xs md:gap-gutter-xl items-end border-b border-outline pb-gutter-md md:pb-gutter-xl">
          <div className="w-full md:col-span-8 flex flex-col gap-gutter-xs md:gap-gutter-sm">
            <span className="font-mono text-mono-sm text-primary uppercase">
              03 / SELECTED WORK
            </span>
            <h2 className="font-display text-editorial-xl-mobile md:text-editorial-xl text-on-ink uppercase">
              {personalInfo.projectsSection.heading}
            </h2>
          </div>
          <p className="hidden md:block md:col-span-4 font-body text-body-md text-muted text-pretty">
            {personalInfo.projectsSection.subtitle}
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg-mobile md:gap-gutter-xl items-stretch">
          {personalInfo.projects.map((project) => (
            <article
              key={project.id}
              className={`group h-full rounded-md liquid-glass-card border border-white/10 p-gutter-lg-mobile md:p-gutter-xl flex flex-col justify-between gap-gutter-md md:gap-gutter-lg ${project.hoverBorderClass} transition-all duration-300 ease-out hover:-translate-y-1`}
            >
              <div className="flex flex-col gap-gutter-md md:gap-gutter-lg">
                <div className="overflow-hidden rounded-sm border border-white/10 bg-ink">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    className="w-full h-44 md:h-56 object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <header className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
                  <h3 className="font-headline text-title-md-mobile md:text-headline-md text-on-ink">
                    {project.title}
                  </h3>
                  <p className="md:hidden font-body text-body-md-mobile text-muted">
                    {project.descriptionMobile}
                  </p>
                  <p className="hidden md:block font-body text-body-md text-muted text-pretty">
                    {project.descriptionDesktop}
                  </p>
                </header>

                {/* Mobile Tags */}
                <div className="flex md:hidden flex-wrap gap-gutter-xs">
                  {project.tagsMobile.map((tag, idx) => {
                    const colorClass =
                      idx === 0
                        ? 'text-secondary'
                        : project.id === 'k8s-pod-failure' && idx === project.tagsMobile.length - 1
                          ? 'text-primary'
                          : 'text-on-surface-chip';
                    return (
                      <span
                        key={tag}
                        className={`px-gutter-sm py-gutter-xs rounded-xs bg-surface-chip border border-outline font-mono text-mono-sm ${colorClass}`}
                      >
                        {tag}
                      </span>
                    );
                  })}
                </div>

                {/* Desktop Tags */}
                <div className="hidden md:flex flex-wrap gap-gutter-sm">
                  {project.tagsDesktop.map((tag, idx) => {
                    const colorClass =
                      idx === 0
                        ? 'text-secondary'
                        : tag === 'Docker'
                          ? 'text-primary'
                          : 'text-on-surface-chip';
                    return (
                      <span
                        key={tag}
                        className={`px-gutter-sm py-gutter-xs rounded-xs bg-surface-chip border border-outline font-mono text-mono-sm ${colorClass}`}
                      >
                        {tag}
                      </span>
                    );
                  })}
                </div>
              </div>

              <footer className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm md:pt-gutter-md border-t border-white/10">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs md:gap-gutter-sm px-gutter-md py-gutter-sm rounded-xs liquid-glass-btn border border-white/15 text-on-surface-chip font-label text-label-md uppercase transition-all duration-200 hover:border-white/30 active:scale-[0.98]"
                >
                  <span className="material-symbols-outlined text-body-md-mobile md:text-body-lg" aria-hidden="true">
                    code
                  </span>
                  <span>GitHub</span>
                </a>
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn inline-flex items-center gap-gutter-xs md:gap-gutter-sm px-gutter-md py-gutter-sm rounded-xs bg-primary text-on-primary font-label text-label-md uppercase transition-all duration-200 hover:brightness-105 hover:-translate-y-0.5 active:scale-[0.98]"
                  >
                    <span className="material-symbols-outlined text-body-md-mobile md:text-body-lg transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" aria-hidden="true">
                      open_in_new
                    </span>
                    <span>Live Demo</span>
                  </a>
                )}
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
