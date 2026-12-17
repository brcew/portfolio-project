import { personalInfo } from '../config/personalInfo';
import { useReveal } from '../hooks/useReveal';

export default function ContactFooter() {
  const [sectionRef, visible] = useReveal();

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="py-section-y-mobile md:py-section-y px-page-x-mobile md:px-page-x bg-ink"
    >
      <div className={`max-w-7xl mx-auto flex flex-col gap-gutter-xl-mobile md:gap-gutter-2xl reveal ${visible ? 'is-visible' : ''}`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl-mobile md:gap-gutter-2xl items-end">
          {/* Left CTA Block */}
          <div className="lg:col-span-8 flex flex-col items-start gap-gutter-md md:gap-gutter-lg">
            <span className="font-mono text-mono-sm text-primary uppercase">
              07 / CONTACT
            </span>
            <h2 className="font-display text-editorial-xl-mobile md:text-editorial-xl text-on-ink uppercase text-balance">
              Have an interesting idea? Let&apos;s build.
            </h2>

            <div className="w-full flex flex-col md:flex-row md:flex-wrap items-stretch md:items-center gap-gutter-md">
              <a
                href={`mailto:${personalInfo.email}`}
                className="w-full md:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg-mobile md:px-gutter-xl py-gutter-md rounded-sm bg-primary text-on-primary font-label text-label-lg-mobile md:text-label-lg uppercase transition-all duration-200 hover:brightness-105 hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <span className="material-symbols-outlined text-title-md-mobile md:text-body-lg shrink-0" aria-hidden="true">
                  mail
                </span>
                <span className="break-all sm:break-normal">{personalInfo.email}</span>
              </a>

              <a
                href={personalInfo.resumePath}
                download="Shahul_Hussain_Resume.pdf"
                className="resume-glow liquid-glass-btn w-full md:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg-mobile md:px-gutter-xl py-gutter-md rounded-sm border border-secondary/75 hover:border-secondary text-on-ink font-label text-label-lg-mobile md:text-label-lg uppercase transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <span className="material-symbols-outlined text-primary text-title-md-mobile md:text-body-lg shrink-0" aria-hidden="true">
                  description
                </span>
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* Desktop Right Social Links */}
          <div className="hidden md:flex lg:col-span-4 flex-col gap-gutter-md">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between py-gutter-md border-b border-outline font-headline text-title-md text-on-ink hover:text-primary transition-colors duration-200"
            >
              <span>GitHub Profile</span>
              <span className="material-symbols-outlined text-title-md transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">
                north_east
              </span>
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between py-gutter-md border-b border-outline font-headline text-title-md text-on-ink hover:text-primary transition-colors duration-200"
            >
              <span>LinkedIn Profile</span>
              <span className="material-symbols-outlined text-title-md transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">
                north_east
              </span>
            </a>
          </div>
        </div>

        {/* Mobile Bottom Link Bar */}
        <div className="flex md:hidden items-center gap-gutter-xl-mobile pt-gutter-md border-t border-outline">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-mono-sm text-on-ink uppercase hover:text-primary"
          >
            GitHub ↗
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-mono-sm text-on-ink uppercase hover:text-primary"
          >
            LinkedIn ↗
          </a>
          <a
            href="#hero"
            className="ml-auto font-mono text-mono-sm text-muted uppercase hover:text-on-ink"
          >
            Top ↑
          </a>
        </div>

        {/* Desktop Bottom Bar */}
        <div className="hidden md:flex pt-gutter-xl border-t border-outline items-center justify-between">
          <span className="font-mono text-mono-sm text-muted uppercase">
            {personalInfo.name} · {personalInfo.location}
          </span>
          <a
            href="#hero"
            className="font-mono text-mono-sm text-on-ink hover:text-primary uppercase"
          >
            BACK TO TOP ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
