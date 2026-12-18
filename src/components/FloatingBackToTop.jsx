import { useEffect, useState } from 'react';

export default function FloatingBackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href="#hero"
      aria-label="Back to top"
      className={`fixed bottom-20 right-5 z-40 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full liquid-glass-float font-mono text-mono-sm text-on-ink uppercase transition-all duration-300 hover:border-primary/60 hover:text-primary active:scale-[0.97] ${
        visible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
        arrow_upward
      </span>
      <span className="hidden sm:inline">Top</span>
    </a>
  );
}
