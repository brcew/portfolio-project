import { personalInfo } from '../config/personalInfo';
import { useReveal } from '../hooks/useReveal';

export default function Exploring() {
  const [sectionRef, visible] = useReveal();

  return (
    <section
      id="exploring"
      ref={sectionRef}
      className="py-section-y-mobile md:py-section-y px-page-x-mobile md:px-page-x bg-surface border-b border-outline-strong"
    >
      <div className={`max-w-7xl mx-auto flex flex-col gap-gutter-lg-mobile md:gap-gutter-2xl reveal ${visible ? 'is-visible' : ''}`}>
        {/* Section Header */}
        <div className="flex flex-col md:grid md:grid-cols-12 gap-gutter-xs md:gap-gutter-xl items-baseline border-b border-outline pb-gutter-md md:pb-gutter-xl">
          <span className="md:col-span-2 font-mono text-mono-sm text-secondary uppercase">
            06 / EXPLORING
          </span>
          <h2 className="md:col-span-10 font-display text-editorial-xl-mobile md:text-editorial-xl text-on-surface uppercase">
            What&apos;s next?
          </h2>
        </div>

        {/* Mobile Compact Icon Cards */}
        <div className="flex md:hidden flex-col gap-gutter-sm">
          {personalInfo.exploring.map((item) => (
            <article
              key={item.title}
              className="rounded-md bg-surface-container border border-outline-strong p-gutter-lg-mobile flex items-center justify-between"
            >
              <span className={`font-headline text-title-md-mobile ${item.colorClass}`}>
                {item.title}
              </span>
              <span
                className={`material-symbols-outlined ${item.colorClass} text-title-md-mobile`}
                aria-hidden="true"
              >
                {item.icon}
              </span>
            </article>
          ))}
        </div>

        {/* Desktop Bento Cards */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {personalInfo.exploring.map((item) => (
            <article
              key={item.title}
              className={`h-full rounded-md bg-surface-container border border-outline-strong hover:border-white/25 transition-colors duration-200 p-gutter-xl flex flex-col gap-gutter-sm ${
                item.spanTwoOnDesktop ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <h3 className={`font-headline text-title-lg ${item.colorClass}`}>
                {item.title}
              </h3>
              <p className="font-body text-body-md text-muted">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
