import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Search,
  ShoppingBag,
  TrendingUp,
} from 'lucide-react';
import {BRAND_PROFILE, FOCUS_NICHES} from '../data/portfolioData';

interface HeroSectionProps {
  onStartProject: () => void;
}

export function HeroSection({onStartProject}: HeroSectionProps) {
  return (
    <section id="home" className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="aura-hero relative">
        {BRAND_PROFILE.portraitUrl && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-0 flex justify-center overflow-hidden"
          >
            <div className="relative h-[560px] w-full max-w-[920px] sm:h-[680px] lg:h-[780px]">
              <img
                src={BRAND_PROFILE.portraitUrl}
                alt=""
                loading="eager"
                referrerPolicy="no-referrer"
                className="h-full w-full scale-105 object-cover object-[50%_18%] opacity-[0.22] grayscale contrast-[1.05] mix-blend-multiply [mask-image:radial-gradient(ellipse_62%_74%_at_50%_40%,black_32%,transparent_78%)] [-webkit-mask-image:radial-gradient(ellipse_62%_74%_at_50%_40%,black_32%,transparent_78%)]"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-white/15 via-transparent to-white" />
            </div>
          </div>
        )}
        <div className="relative z-10 mx-auto max-w-6xl px-5 pb-14 sm:px-8 sm:pb-20">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-5 text-[13px] font-medium tracking-wide text-[#27272a]">
              {BRAND_PROFILE.roleLine}
            </p>

            <h1 className="text-[clamp(2.35rem,5.2vw,4.35rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#111111]">
              Building High-Converting
              <span className="mt-1 block font-serif font-medium italic tracking-[-0.015em] text-[#111111]">
                Shopify Stores
              </span>
              <span className="mt-1 block text-[clamp(1.65rem,3.3vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.025em] text-[#18181b]">
                That Turn Visitors Into Customers.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-[#27272a] sm:text-[17px]">
              I help e-commerce brands build powerful Shopify experiences and
              execute data-driven marketing strategies that attract customers,
              increase conversions, and accelerate business growth.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-7 py-3 text-sm font-medium text-white whitespace-nowrap transition-all duration-150 hover:bg-[#27272a] sm:w-auto"
              >
                <span>Let&apos;s Grow Your Store</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#projects"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#111111]/15 bg-white/85 px-7 py-3 text-sm font-medium text-[#111111] whitespace-nowrap backdrop-blur-sm transition-colors duration-150 hover:border-[#111111]/40 hover:bg-white sm:w-auto"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-12 grid items-stretch gap-5 lg:mt-16 lg:grid-cols-12 lg:gap-6">
            <div className="flex flex-col justify-between rounded-3xl border border-[#111111]/10 bg-white/85 p-6 backdrop-blur-sm lg:col-span-3">
              <div>
                <p className="text-xs font-medium text-[#52525b]">
                  Who I Partner With
                </p>
                <p className="mt-2.5 text-[15px] font-semibold leading-snug text-[#111111]">
                  Built for product brands ready to grow online sales.
                </p>
              </div>
              <ul className="mt-5 space-y-2 border-t border-neutral-200/80 pt-4 text-[13px] text-[#3f3f46]">
                <li>Beauty &amp; organic skincare</li>
                <li>Fashion &amp; clothing labels</li>
                <li>Shopify &amp; DTC store owners</li>
                <li>Established brands scaling up</li>
              </ul>
            </div>

            <div className="overflow-hidden rounded-[2rem] bg-[#b4ff38] p-3.5 shadow-[0_24px_60px_-24px_rgba(78,122,0,0.28)] sm:p-5 lg:col-span-6">
              <div className="grid h-full gap-3 sm:grid-cols-2">
                <div className="flex flex-col justify-between rounded-2xl bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-neutral-300" />
                      <span className="h-2 w-2 rounded-full bg-neutral-300" />
                      <span className="h-2 w-2 rounded-full bg-neutral-300" />
                    </div>
                    <Globe className="h-3.5 w-3.5 text-[#52525b]" aria-hidden="true" />
                  </div>
                  <div className="my-4 space-y-2.5">
                    <div className="flex items-center gap-2 text-[#111111]">
                      <ShoppingBag className="h-4 w-4 text-[#4e7a00]" aria-hidden="true" />
                      <span className="text-xs font-semibold">
                        Shopify Storefront Architecture
                      </span>
                    </div>
                    <div className="h-16 rounded-xl bg-[#f4f7f1] p-2.5">
                      <div className="h-2 w-20 rounded bg-[#111111]/80" />
                      <div className="mt-1.5 h-1.5 w-32 rounded bg-neutral-300" />
                      <div className="mt-3 inline-block h-4 w-16 rounded-full bg-[#111111]" />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="h-10 rounded-lg bg-neutral-100" />
                      <div className="h-10 rounded-lg bg-neutral-100" />
                    </div>
                  </div>
                  <p className="text-[11px] font-medium text-[#52525b]">
                    Mobile-first product pages &amp; smooth checkout
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex flex-1 flex-col justify-between rounded-2xl bg-[#111111] p-4 text-white">
                    <div className="flex items-center justify-between">
                      <Search className="h-4 w-4 text-[#b4ff38]" aria-hidden="true" />
                      <span className="text-[11px] text-neutral-300">Audit Scope</span>
                    </div>
                    <div className="mt-3 space-y-2">
                      <p className="text-sm font-semibold">Website Auditing</p>
                      <div className="space-y-1.5 text-[11px] text-neutral-300">
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 className="h-3 w-3 text-[#b4ff38]" aria-hidden="true" />
                          <span>UX &amp; conversion friction review</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 className="h-3 w-3 text-[#b4ff38]" aria-hidden="true" />
                          <span>Speed, mobile &amp; SEO hygiene</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white p-4 shadow-sm">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-[#4e7a00]" aria-hidden="true" />
                      <span className="text-xs font-semibold text-[#111111]">
                        Acquisition &amp; Retention
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-[#52525b]">
                      SEO · Facebook Ads · Instagram Ads · TikTok Ads · Google Ads
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-[#111111]/10 bg-white/85 p-6 backdrop-blur-sm lg:col-span-3">
              <div>
                <p className="text-xs font-medium text-[#52525b]">
                  Core Discipline
                </p>
                <p className="mt-2.5 text-[15px] font-semibold leading-snug text-[#111111]">
                  Design, auditing, SEO, and paid media working as one system.
                </p>
              </div>
              <div className="mt-5 border-t border-neutral-200/80 pt-4">
                <p className="text-[13px] leading-relaxed text-[#3f3f46]">
                  {BRAND_PROFILE.availability}.
                </p>
                <a
                  href="#services"
                  className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#111111] underline decoration-[#111111]/30 underline-offset-4 transition-colors hover:decoration-[#111111]"
                >
                  <span>View all 7 services</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="marquee-wrapper border-y border-neutral-200/80 bg-white py-4"
        aria-label="Core e-commerce specialties"
      >
        <div className="marquee-track items-center gap-10">
          {[...FOCUS_NICHES, ...FOCUS_NICHES].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="flex items-center gap-10 text-[13px] font-medium text-[#52525b] whitespace-nowrap"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="text-[#88c700]">
                ·
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
