import { personalInfo } from '../config/personalInfo';
import { useReveal } from '../hooks/useReveal';

export default function Journey() {
  const [sectionRef, visible] = useReveal();

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="py-section-y-mobile md:py-section-y px-page-x-mobile md:px-page-x bg-ink border-b border-outline-strong"
    >
      <div className={`max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg-mobile md:gap-gutter-2xl items-start reveal ${visible ? 'is-visible' : ''}`}>
        {/* Left Heading */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-xs md:gap-gutter-md border-b md:border-b-0 border-outline pb-gutter-md md:pb-0 lg:sticky lg:top-24">
          <span className="font-mono text-mono-sm text-primary uppercase">
            05 / MY JOURNEY
          </span>
          <h2 className="font-display text-editorial-xl-mobile md:text-editorial-lg text-on-ink uppercase text-balance">
            Learning, experimenting, building.
          </h2>
        </div>

        {/* Right Timeline List */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-outline border-y border-outline">
          {personalInfo.journey.map((item) => (
            <article
              key={item.title}
              className="group py-gutter-lg-mobile md:py-gutter-xl flex flex-col gap-gutter-xs transition-colors duration-200"
            >
              <h3 className="font-headline text-title-md-mobile md:text-title-lg text-on-ink group-hover:text-primary transition-colors duration-200">
                {item.title}
              </h3>
              <p className="md:hidden font-body text-body-md-mobile text-muted">
                {item.descriptionMobile}
              </p>
              <p className="hidden md:block font-body text-body-md text-muted">
                {item.descriptionDesktop}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
