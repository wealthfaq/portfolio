import {ArrowUp} from 'lucide-react';
import {BRAND_PROFILE, CONTACT_LINKS, NAV_ITEMS} from '../data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <footer className="overflow-hidden border-t border-neutral-200 bg-white pt-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 pb-10 md:flex-row md:items-start">
          <div className="max-w-sm">
            <a
              href="#home"
              className="font-serif text-xl font-medium italic tracking-tight text-[#111111]"
            >
              {BRAND_PROFILE.name}
            </a>
            <p className="mt-2.5 text-[13px] leading-relaxed text-[#52525b]">
              E-commerce Expert specializing in Shopify store development,
              website auditing, SEO, store optimization, and paid advertising.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] font-medium text-[#3f3f46]">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-[#111111]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-5 text-[13px] font-medium text-[#111111]">
            <a
              href={CONTACT_LINKS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-[#111111]"
            >
              WhatsApp
            </a>
            <a
              href={CONTACT_LINKS.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-[#111111]"
            >
              Facebook
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-3.5 py-1.5 text-xs font-medium text-[#111111] transition-colors hover:bg-neutral-50"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-neutral-100 py-5 text-xs text-[#71717a] sm:flex-row sm:items-center">
          <p>
            &copy; {BRAND_PROFILE.year} {BRAND_PROFILE.name}. All rights
            reserved.
          </p>
          <p>{BRAND_PROFILE.locationNote}</p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="select-none overflow-hidden px-3 pt-2 text-center leading-[0.82]"
      >
        <p className="font-serif text-[clamp(3.6rem,14.5vw,13.5rem)] font-medium italic tracking-[-0.03em] text-[#111111] whitespace-nowrap">
          {BRAND_PROFILE.name}
        </p>
      </div>
    </footer>
  );
}
