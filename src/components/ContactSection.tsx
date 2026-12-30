import {useEffect, useState} from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Facebook,
  Loader2,
  MessageCircle,
} from 'lucide-react';
import {
  BRAND_PROFILE,
  CONTACT_LINKS,
  SERVICE_OPTIONS,
} from '../data/portfolioData';

interface ContactSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

interface SubmissionReceipt {
  referenceId: string;
  service: string;
  message: string;
  summaryText: string;
}

export function ContactSection({
  selectedService,
  onServiceChange,
}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  useEffect(() => {
    if (selectedService && SERVICE_OPTIONS.includes(selectedService)) {
      setFieldErrors((prev) => ({...prev, service: ''}));
    }
  }, [selectedService]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMsg('');
    setFieldErrors({});

    const localErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      localErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      localErrors.email = 'Please enter a valid email address.';
    }
    if (websiteUrl.trim()) {
      const candidate = /^https?:\/\//i.test(websiteUrl.trim())
        ? websiteUrl.trim()
        : `https://${websiteUrl.trim()}`;
      try {
        const parsed = new URL(candidate);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
          localErrors.websiteUrl = 'Please enter a valid http(s) URL.';
        }
      } catch {
        localErrors.websiteUrl = 'Please enter a valid store URL or leave blank.';
      }
    }
    if (message.trim().length < 10) {
      localErrors.message =
        'Please share a short summary of your store or project goals (10+ characters).';
    }

    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setErrorMsg('Please review the highlighted fields below.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          websiteUrl: websiteUrl.trim(),
          service: selectedService,
          message: message.trim(),
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        service?: string;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setErrorMsg(
          data.error || 'Could not submit your message. Please try again.'
        );
        return;
      }

      const summaryText = `Hi ${BRAND_PROFILE.name}, I submitted an inquiry (${data.referenceId}).\nName: ${fullName.trim()}\nService: ${selectedService}${
        websiteUrl.trim() ? `\nStore: ${websiteUrl.trim()}` : ''
      }\nGoal: ${message.trim()}`;

      setReceipt({
        referenceId: data.referenceId || 'SUBMITTED',
        service: data.service || selectedService,
        message:
          data.message || 'Your inquiry has been successfully recorded.',
        summaryText,
      });

      setFullName('');
      setEmail('');
      setWebsiteUrl('');
      setMessage('');
    } catch {
      setErrorMsg(
        'Unable to reach the server right now. Please try again or reach out via WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappFollowUpUrl = receipt
    ? `${CONTACT_LINKS.whatsappBase}?text=${encodeURIComponent(receipt.summaryText)}`
    : CONTACT_LINKS.whatsappUrl;

  return (
    <section id="contact" className="section-anchor bg-white">
      <div className="aura-cta py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-[clamp(2rem,4.2vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#111111]">
              Ready to Turn Your Store Into a Sales Machine?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-[#27272a] sm:text-[17px]">
              Whether you&apos;re starting a new Shopify store, need a website
              audit, or want to scale an existing e-commerce business,
              let&apos;s discuss how we can move your business forward.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <a
                href={CONTACT_LINKS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-7 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#27272a] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{CONTACT_LINKS.whatsappLabel}</span>
              </a>

              <a
                href={CONTACT_LINKS.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#111111]/20 bg-white/90 px-7 py-3 text-sm font-medium text-[#111111] whitespace-nowrap transition-colors hover:border-[#111111] hover:bg-white sm:w-auto"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
                <span>{CONTACT_LINKS.facebookLabel}</span>
              </a>
            </div>

            {(CONTACT_LINKS.whatsappIsPlaceholder ||
              CONTACT_LINKS.facebookIsPlaceholder) && (
              <p className="mt-3 text-xs text-[#3f3f46]">
                Placeholder WhatsApp &amp; Facebook URLs are wired in{' '}
                <code className="font-mono text-[11px] text-[#111111]">
                  src/data/portfolioData.ts
                </code>{' '}
                — replace them with your real profile links before launch.
              </p>
            )}
          </div>

          <div className="mx-auto mt-14 max-w-2xl rounded-3xl border border-neutral-200/90 bg-white p-6 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.14)] sm:p-9">
            {receipt ? (
              <div className="py-4 text-center">
                <CheckCircle2
                  className="mx-auto h-10 w-10 text-[#4e7a00]"
                  aria-hidden="true"
                />
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#111111]">
                  Inquiry Received
                </h3>
                <p className="mt-2 text-sm text-[#52525b]">{receipt.message}</p>
                <p className="mt-3 font-mono text-xs text-[#52525b] tabular-nums">
                  Reference: {receipt.referenceId} · {receipt.service}
                </p>

                <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <a
                    href={whatsappFollowUpUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#27272a] sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Continue on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-neutral-300 bg-white px-6 py-2.5 text-sm font-medium text-[#111111] hover:bg-neutral-50 sm:w-auto"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="border-b border-neutral-100 pb-4">
                  <h3 className="text-xl font-semibold tracking-tight text-[#111111]">
                    Send a Project Inquiry
                  </h3>
                  <p className="mt-1 text-sm text-[#52525b]">
                    Share a few details about your Shopify store and what
                    you&apos;d like to accomplish.
                  </p>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-xs font-medium text-[#3f3f46]"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(fieldErrors.fullName)}
                      className={`mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#111111] transition-colors focus:border-[#111111] focus:outline-none ${
                        fieldErrors.fullName
                          ? 'border-red-400'
                          : 'border-neutral-300'
                      }`}
                    />
                    {fieldErrors.fullName && (
                      <p className="mt-1 text-xs text-red-700">
                        {fieldErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#3f3f46]"
                    >
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@yourbrand.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      className={`mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#111111] transition-colors focus:border-[#111111] focus:outline-none ${
                        fieldErrors.email
                          ? 'border-red-400'
                          : 'border-neutral-300'
                      }`}
                    />
                    {fieldErrors.email && (
                      <p className="mt-1 text-xs text-red-700">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-website"
                      className="block text-xs font-medium text-[#3f3f46]"
                    >
                      Website URL (optional)
                    </label>
                    <input
                      id="contact-website"
                      type="url"
                      value={websiteUrl}
                      onChange={(e) => setWebsiteUrl(e.target.value)}
                      placeholder="https://yourstore.com"
                      aria-invalid={Boolean(fieldErrors.websiteUrl)}
                      className={`mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#111111] transition-colors focus:border-[#111111] focus:outline-none ${
                        fieldErrors.websiteUrl
                          ? 'border-red-400'
                          : 'border-neutral-300'
                      }`}
                    />
                    {fieldErrors.websiteUrl && (
                      <p className="mt-1 text-xs text-red-700">
                        {fieldErrors.websiteUrl}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-medium text-[#3f3f46]"
                    >
                      Service Required <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="contact-service"
                      value={selectedService}
                      onChange={(e) => onServiceChange(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#111111] transition-colors focus:border-[#111111] focus:outline-none"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#3f3f46]"
                  >
                    Project Description <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your products, current store challenges, and goals..."
                    aria-invalid={Boolean(fieldErrors.message)}
                    className={`mt-1.5 w-full resize-y rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#111111] transition-colors focus:border-[#111111] focus:outline-none ${
                      fieldErrors.message
                        ? 'border-red-400'
                        : 'border-neutral-300'
                    }`}
                  />
                  {fieldErrors.message && (
                    <p className="mt-1 text-xs text-red-700">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#27272a] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Sending Inquiry…</span>
                    </>
                  ) : (
                    <>
                      <span>Send Project Inquiry</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
