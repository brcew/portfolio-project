import { personalInfo } from '../config/personalInfo';
import { useReveal } from '../hooks/useReveal';

export default function TechStack() {
  const [sectionRef, visible] = useReveal();

  return (
    <section
      id="stack"
      ref={sectionRef}
      className="py-section-y-mobile md:py-section-y px-page-x-mobile md:px-page-x bg-surface border-b border-outline-strong"
    >
      <div className={`max-w-7xl mx-auto flex flex-col gap-gutter-lg-mobile md:gap-gutter-2xl reveal ${visible ? 'is-visible' : ''}`}>
        {/* Section Header */}
        <div className="flex flex-col md:grid md:grid-cols-12 gap-gutter-xs md:gap-gutter-xl items-baseline border-b border-outline pb-gutter-md md:pb-gutter-xl">
          <span className="md:col-span-2 font-mono text-mono-sm text-secondary uppercase">
            04 / TECH STACK
          </span>
          <h2 className="md:col-span-10 font-display text-editorial-xl-mobile md:text-editorial-xl text-on-surface uppercase">
            My technical playground.
          </h2>
        </div>

        {/* Stack Bento Grid (Desktop) / Compact Stack (Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
          {personalInfo.techStack.map((group) => (
            <article
              key={group.title}
              className={`h-full rounded-md bg-surface-container border border-outline-strong hover:border-white/25 transition-colors duration-200 p-gutter-lg-mobile md:p-gutter-xl flex flex-col gap-gutter-sm md:gap-gutter-md ${
                group.spanTwoOnDesktop ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <header className="flex items-center justify-between">
                <h3 className="md:hidden font-headline text-title-md-mobile text-on-surface">
                  {group.titleMobile}
                </h3>
                <h3 className="hidden md:block font-headline text-title-lg text-on-surface">
                  {group.title}
                </h3>
                <span
                  className={`hidden md:inline-block material-symbols-outlined ${group.iconColorClass} text-title-lg`}
                  aria-hidden="true"
                >
                  {group.icon}
                </span>
              </header>

              <div className="flex flex-wrap gap-gutter-xs md:gap-gutter-sm">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-gutter-sm md:px-gutter-md py-gutter-xs rounded-xs bg-surface-chip border border-outline text-on-surface-chip font-mono text-mono-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
