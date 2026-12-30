import {MessageCircle, Facebook} from 'lucide-react';
import {
  BRAND_PROFILE,
  CONTACT_LINKS,
  EXPERTISE_LEDGER,
  PROCESS_STEPS,
} from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="section-anchor bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-serif text-lg italic text-[#52525b]">
            About {BRAND_PROFILE.name}
          </p>
          <h2 className="mt-4 text-[clamp(1.75rem,3.6vw,2.75rem)] font-medium leading-[1.2] tracking-[-0.025em] text-[#111111]">
            I&apos;m passionate about helping e-commerce businesses turn their
            online stores into{' '}
            <span className="text-[#71717a]">
              effective, repeatable sales channels.
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-[#52525b]">
            Shopify development · Website auditing · E-commerce SEO · Paid
            advertising · Store optimization · Sales growth
          </p>
        </div>

        <div className="aura-band mt-20 rounded-[2rem] py-12 sm:mt-24 sm:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-serif text-base italic text-[#52525b]">
              My Process
            </p>
            <h3 className="mt-2 text-[clamp(1.65rem,3vw,2.35rem)] font-semibold tracking-[-0.025em] text-[#111111]">
              Here&apos;s how it works
            </h3>
          </div>

          <div className="relative mt-12 grid gap-6 md:grid-cols-3 md:gap-5">
            {PROCESS_STEPS.map((step, index) => (
              <div
                key={step.index}
                className={`relative flex flex-col justify-between rounded-3xl border border-neutral-200/80 bg-white p-7 shadow-[0_14px_40px_-24px_rgba(0,0,0,0.12)] transition-transform duration-200 hover:-translate-y-1 ${
                  index === 0
                    ? 'md:-rotate-2'
                    : index === 1
                    ? 'md:translate-y-2 md:rotate-1'
                    : 'md:translate-y-5 md:-rotate-1'
                }`}
              >
                <span className="font-mono text-3xl font-medium tracking-tight text-[#111111] tabular-nums">
                  {step.index}
                </span>
                <div className="mt-10">
                  <h4 className="text-xl font-semibold tracking-tight text-[#111111]">
                    {step.title}
                  </h4>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#52525b]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 grid items-stretch gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div className="overflow-hidden rounded-3xl bg-[#18181b] p-6 text-white sm:p-8">
              {BRAND_PROFILE.portraitUrl ? (
                <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-neutral-900 sm:max-h-[470px]">
                  <img
                    src={BRAND_PROFILE.portraitUrl}
                    alt={BRAND_PROFILE.portraitAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-[50%_18%]"
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_50%_30%,rgba(168,249,46,0.18),rgba(24,24,27,1)_68%)] p-6 text-center">
                  <span className="font-serif text-6xl font-medium italic tracking-tight text-white">
                    {BRAND_PROFILE.initials}
                  </span>
                  <p className="mt-3 text-sm font-medium text-neutral-200">
                    {BRAND_PROFILE.name}
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-neutral-400">
                    Personal portrait frame — drop your headshot into{' '}
                    <code className="font-mono text-[11px] text-[#c8ff66]">
                      portfolioData.ts
                    </code>
                  </p>
                </div>
              )}

              <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                <div className="flex items-center gap-2.5">
                  <a
                    href={CONTACT_LINKS.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat with Damilare Faruq on WhatsApp"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#b4ff38] hover:text-[#b4ff38]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={CONTACT_LINKS.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Connect with Damilare Faruq on Facebook"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#b4ff38] hover:text-[#b4ff38]"
                  >
                    <Facebook className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-white">
                    {BRAND_PROFILE.name}
                  </p>
                  <p className="text-xs text-neutral-400">
                    Shopify &amp; E-commerce Specialist
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="font-serif text-base italic text-[#52525b]">
                Who I Am
              </p>
              <h3 className="mt-2 text-[clamp(1.7rem,3vw,2.35rem)] font-semibold tracking-[-0.025em] text-[#111111]">
                Strategy, Craft &amp;{' '}
                <span className="font-medium text-[#71717a]">
                  Conversion Focus
                </span>
              </h3>
              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[#3f3f46]">
                <p>
                  My approach combines strategic Shopify development, thorough
                  website auditing, conversion-focused store optimization, SEO,
                  and performance marketing to create online shopping
                  experiences that don&apos;t just look polished—they are built
                  to generate results.
                </p>
                <p>
                  Whether you&apos;re launching a new store, rebuilding an
                  existing one, or looking to scale your sales, I focus on
                  identifying practical opportunities and implementing solutions
                  that move your business forward.
                </p>
              </div>
            </div>

            <div className="mt-10 border-t border-neutral-200">
              {EXPERTISE_LEDGER.map((row) => (
                <div
                  key={row.role}
                  className="grid grid-cols-1 gap-1 border-b border-neutral-200 py-4 sm:grid-cols-12 sm:items-center sm:gap-4"
                >
                  <p className="text-[14px] font-semibold text-[#111111] sm:col-span-5">
                    {row.role}
                  </p>
                  <p className="text-[13px] text-[#52525b] sm:col-span-5">
                    {row.focus}
                  </p>
                  <p className="text-[12px] font-medium text-[#4e7a00] sm:col-span-2 sm:text-right">
                    {row.stage}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
