import {useEffect, useState} from 'react';
import {BarChart2, Maximize2, X} from 'lucide-react';
import {RESULT_SLOTS, type ResultSlot} from '../data/portfolioData';

export function ResultsSection() {
  const [lightboxItem, setLightboxItem] = useState<ResultSlot | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const markFailed = (id: string) => {
    setFailedIds((prev) => ({...prev, [id]: true}));
  };

  return (
    <section id="results" className="section-anchor bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-serif text-base italic text-[#52525b]">
              Proof &amp; Performance
            </p>
            <h2 className="mt-2 text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#111111]">
              Client Results &amp; Sales Snapshots
            </h2>
          </div>

          <p className="max-w-md text-[14px] leading-relaxed text-[#52525b] md:text-right">
            Shopify analytics captures across revenue, orders, and conversion
            performance. Click any screenshot to inspect it full size.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {RESULT_SLOTS.map((slot, index) => {
            const isTopRow = index < 2;
            const imgFailed = Boolean(failedIds[slot.id]);

            return (
              <article
                key={slot.id}
                className={`flex flex-col justify-between rounded-3xl border border-neutral-200/90 bg-[#f7f8f6] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-28px_rgba(0,0,0,0.18)] sm:p-6 ${
                  isTopRow
                    ? 'lg:col-span-3'
                    : index === 4
                    ? 'md:col-span-2 lg:col-span-2'
                    : 'lg:col-span-2'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#52525b]">
                    <span>{slot.evidenceCategory}</span>
                    <span>{slot.timeframeLabel}</span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-mono text-2xl font-semibold tracking-tight text-[#111111] tabular-nums sm:text-[1.7rem]">
                      {slot.metricValue}
                    </p>
                    {slot.metricDelta && (
                      <span className="text-xs font-semibold text-[#3f6b00] tabular-nums">
                        {slot.metricDelta}
                      </span>
                    )}
                  </div>

                  {slot.secondaryMetric && (
                    <p className="mt-1 text-xs font-medium text-[#52525b] tabular-nums">
                      {slot.secondaryMetric}
                    </p>
                  )}

                  <div className="mt-4 overflow-hidden rounded-2xl border border-neutral-200/90 bg-white">
                    {!imgFailed && slot.screenshotUrl ? (
                      <button
                        type="button"
                        onClick={() => setLightboxItem(slot)}
                        className={`group relative flex w-full items-center justify-center overflow-hidden bg-white p-2 text-left ${
                          isTopRow ? 'h-[360px] sm:h-[420px]' : 'h-[320px] sm:h-[360px]'
                        }`}
                        aria-label={`Open full preview of ${slot.title}`}
                      >
                        <img
                          src={slot.screenshotUrl}
                          alt={`Shopify analytics screenshot showing ${slot.metricValue} for ${slot.title}`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() => markFailed(slot.id)}
                          className="h-full w-auto max-w-full rounded-xl object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                        />
                        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#111111]/85 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-sm transition-colors group-hover:bg-[#111111]">
                          <Maximize2 className="h-3 w-3" aria-hidden="true" />
                          <span>Expand</span>
                        </span>
                      </button>
                    ) : (
                      <div className="flex h-[320px] w-full flex-col items-center justify-center bg-[#f7f8f6] p-6 text-center">
                        <BarChart2
                          className="h-7 w-7 text-[#71717a]"
                          aria-hidden="true"
                        />
                        <p className="mt-3 text-sm font-semibold text-[#111111]">
                          {slot.title}
                        </p>
                        <p className="mt-1 text-xs text-[#52525b]">
                          {slot.metricValue}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-5 border-t border-neutral-200/80 pt-4">
                  <h3 className="text-base font-semibold tracking-tight text-[#111111]">
                    {slot.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#52525b]">
                    {slot.workPerformed}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {lightboxItem && lightboxItem.screenshotUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Fullscreen view: ${lightboxItem.title}`}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0a0a0a]/85 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-neutral-200 px-5 py-4">
              <div>
                <h3 className="text-base font-semibold text-[#111111]">
                  {lightboxItem.title}
                </h3>
                <p className="text-xs text-[#52525b] tabular-nums">
                  {lightboxItem.metricValue}
                  {lightboxItem.metricDelta ? ` · ${lightboxItem.metricDelta}` : ''}
                  {` · ${lightboxItem.timeframeLabel}`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close fullscreen preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-neutral-200 text-[#111111] hover:bg-neutral-100"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex max-h-[78vh] justify-center overflow-auto bg-[#f7f8f6] p-4">
              <img
                src={lightboxItem.screenshotUrl}
                alt={`Full view Shopify analytics screenshot for ${lightboxItem.title}`}
                className="max-h-[70vh] w-auto rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
