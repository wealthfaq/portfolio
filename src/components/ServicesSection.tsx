import {
  ArrowRight,
  BarChart3,
  ClipboardCheck,
  MessageSquare,
  RefreshCw,
  Search,
  ShoppingBag,
  Target,
} from 'lucide-react';
import {SERVICES} from '../data/portfolioData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<string, typeof ShoppingBag> = {
  'shopify-development': ShoppingBag,
  'website-auditing': ClipboardCheck,
  'ecommerce-seo': Search,
  'paid-advertising': Target,
  'store-optimization': RefreshCw,
  'sales-growth': BarChart3,
  'free-consultation': MessageSquare,
};

export function ServicesSection({onSelectService}: ServicesSectionProps) {
  const handleRequest = (serviceTitle: string) => {
    onSelectService(serviceTitle);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <section
      id="services"
      className="section-anchor bg-[#f7f8f6] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-serif text-base italic text-[#52525b]">
              What I Offer
            </p>
            <h2 className="mt-2 text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#111111]">
              Services Built to Grow Your Store
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#52525b]">
            Focused e-commerce execution—from building and auditing your Shopify
            storefront to bringing qualified traffic through SEO and paid ads.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id] || ShoppingBag;
            const isFeatured = Boolean(service.featured);
            const isConsultation = Boolean(service.isConsultation);

            return (
              <article
                key={service.id}
                className={`group flex flex-col justify-between rounded-3xl p-7 transition-all duration-200 hover:-translate-y-0.5 ${
                  isConsultation
                    ? 'border border-[#9be622] bg-[#c8ff66] text-[#111111] md:col-span-2 lg:col-span-3'
                    : isFeatured
                    ? 'border border-neutral-200/90 bg-white shadow-[0_10px_30px_-24px_rgba(0,0,0,0.2)] lg:col-span-2'
                    : 'border border-neutral-200/90 bg-white shadow-[0_10px_30px_-24px_rgba(0,0,0,0.12)]'
                }`}
              >
                <div
                  className={
                    isConsultation
                      ? 'flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between'
                      : ''
                  }
                >
                  <div className={isConsultation ? 'max-w-2xl' : ''}>
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl ${
                          isConsultation
                            ? 'bg-[#111111] text-[#c8ff66]'
                            : 'bg-[#f1f3ef] text-[#111111]'
                        }`}
                      >
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <span
                        className={`font-mono text-xs font-medium tabular-nums ${
                          isConsultation ? 'text-[#2f4b00]' : 'text-[#71717a]'
                        }`}
                      >
                        {service.index}.
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-semibold tracking-tight text-[#111111]">
                      {service.title}
                    </h3>

                    <p
                      className={`mt-2.5 text-[14px] leading-relaxed ${
                        isConsultation ? 'text-[#1c2b00]' : 'text-[#52525b]'
                      }`}
                    >
                      {service.description}
                    </p>

                    <p
                      className={`mt-3 text-[13px] font-medium leading-relaxed ${
                        isConsultation ? 'text-[#111111]' : 'text-[#18181b]'
                      }`}
                    >
                      {service.benefit}
                    </p>

                    {service.deliverables && service.deliverables.length > 0 && (
                      <ul className="mt-4 space-y-1.5 border-t border-neutral-100 pt-4 text-[13px] text-[#52525b]">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#4e7a00]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div
                    className={
                      isConsultation
                        ? 'shrink-0'
                        : 'mt-6 border-t border-neutral-100 pt-4'
                    }
                  >
                    <button
                      type="button"
                      onClick={() => handleRequest(service.shortTitle)}
                      className={
                        isConsultation
                          ? 'inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-7 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#27272a] lg:w-auto'
                          : 'inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#111111] transition-colors hover:text-[#4e7a00]'
                      }
                    >
                      <span>
                        {isConsultation
                          ? 'Book Your Free Consultation'
                          : 'Request This Service'}
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
