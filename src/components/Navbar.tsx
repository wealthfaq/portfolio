import {useEffect, useState} from 'react';
import {ArrowUpRight, Menu, X} from 'lucide-react';
import {BRAND_PROFILE, NAV_ITEMS} from '../data/portfolioData';

interface NavbarProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function Navbar({onSelectService}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.replace('#', ''));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveHref(`#${id}`);
            }
          });
        },
        {rootMargin: '-38% 0px -52% 0px', threshold: 0}
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    setActiveHref(href);
  };

  const handleCtaClick = () => {
    setMobileOpen(false);
    onSelectService?.('Free E-commerce Consultation');
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-all duration-200 sm:gap-8 sm:px-5 ${
          scrolled
            ? 'border-neutral-200/90 bg-white/88 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-md'
            : 'border-neutral-200/70 bg-white/75 backdrop-blur-md'
        }`}
      >
        <a
          href="#home"
          onClick={() => handleNavClick('#home')}
          className="font-serif text-xl font-medium italic tracking-tight text-[#111111] whitespace-nowrap shrink-0 focus-visible:rounded-full"
        >
          {BRAND_PROFILE.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                className={`relative text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#111111]'
                    : 'text-[#52525b] hover:text-[#111111]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-1 left-0 h-[1.5px] w-full origin-left bg-[#111111] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCtaClick}
            className="hidden items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-[13px] font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#27272a] sm:inline-flex"
          >
            <span>Let&apos;s Work Together</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#111111] transition-colors hover:bg-neutral-50 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="mx-auto mt-2 max-w-6xl rounded-3xl border border-neutral-200/90 bg-white/95 p-4 shadow-[0_16px_40px_rgba(0,0,0,0.08)] backdrop-blur-md lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`flex min-h-[44px] items-center justify-between border-b border-neutral-100 px-3 text-[15px] font-medium last:border-b-0 ${
                    isActive ? 'text-[#111111]' : 'text-[#52525b]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-normal text-[#4e7a00]">Current</span>
                  )}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={handleCtaClick}
            className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#27272a]"
          >
            <span>Let&apos;s Work Together</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </header>
  );
}
