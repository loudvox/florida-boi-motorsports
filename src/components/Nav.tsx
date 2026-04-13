import { useCallback, useEffect, useId, useState } from 'react';

const LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'events', label: 'Events', href: '#events' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('home');
  const panelId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = LINKS.map((l) => l.id);
    const els = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = useCallback(() => setOpen(false), []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 overflow-visible transition-colors duration-300 ${
        scrolled ? 'border-b border-white/10 bg-bg/85 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      {/* Slim bar height; logo is absolutely positioned so it can overlap the hero below */}
      <div className="relative z-[60] mx-auto flex min-h-[3.25rem] max-w-7xl items-center justify-end gap-4 px-4 py-2 sm:min-h-[3.5rem] sm:px-6 lg:px-8">
        <a
          href="#home"
          className="absolute left-4 top-2 z-[70] sm:left-6 sm:top-2.5 lg:left-8 lg:top-3"
          onClick={close}
        >
          <img
            src="/logo.png"
            alt="Florida Boi Motorsports logo"
            width={440}
            height={120}
            className="h-[5.25rem] w-auto drop-shadow-[0_10px_28px_rgba(0,0,0,0.5)] sm:h-24 lg:h-[6.75rem]"
            decoding="async"
          />
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative px-3 py-2 text-sm font-medium tracking-wide text-cream transition-colors hover:text-orange ${
                active === link.id ? 'text-orange' : ''
              }`}
            >
              {link.label}
              <span
                className={`absolute bottom-1 left-3 right-3 h-0.5 rounded-full bg-orange transition-opacity ${
                  active === link.id ? 'opacity-100' : 'opacity-0'
                }`}
                aria-hidden
              />
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-white/15 bg-surface/80 px-3 text-cream transition hover:border-orange hover:text-orange md:hidden"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span aria-hidden className="text-xl leading-none">
            {open ? '✕' : '☰'}
          </span>
        </button>
      </div>

      <div
        id={panelId}
        className={`fixed inset-0 z-50 bg-bg/98 backdrop-blur-md transition-opacity duration-300 md:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!open}
      >
        <nav
          className="flex h-full flex-col items-center justify-center gap-6 px-6 pb-10 pt-24 text-center"
          aria-label="Mobile primary"
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="min-h-[44px] min-w-[44px] px-4 py-3 font-display text-3xl tracking-wide text-cream transition-colors hover:text-orange"
              onClick={close}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
