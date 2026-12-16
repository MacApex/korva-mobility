import { useState, type FormEvent, type MouseEvent } from 'react';
import {
  ArrowRight,
  CaretDown,
  CheckCircle,
  DownloadSimple,
  EnvelopeSimple,
  FileText,
  MapPin,
  PaperPlaneTilt,
  WarningCircle,
} from '@phosphor-icons/react';
import { FAQS, PRODUCT_MODELS } from '../data/catalog';
import { getCopy } from '../data/i18n';
import { useStore, type PageRoute } from '../context/StoreContext';
import { BrandMark } from './BrandMark';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PAYMENT_METHODS = ['Visa', 'Mastercard', 'Amex', 'Apple Pay', 'Shop Pay', 'PayPal'];

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function routeHref(route: PageRoute): string {
  return route === 'home' ? '#/' : `#/${route}`;
}

export function SupportSection() {
  const { lang } = useStore();
  const copy = getCopy(lang);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [manualNotice, setManualNotice] = useState<string | null>(null);

  const handleInquirySubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (name.trim().length === 0) {
      nextErrors.name = copy.support.errName;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = copy.support.errEmail;
    }
    if (message.trim().length < 10) {
      nextErrors.message = copy.support.errMessage;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    window.setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 350);
  };

  const handleResetInquiry = () => {
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <section id="support" className="bg-[var(--bg-canvas)] pt-6 pb-14 sm:pt-8 sm:pb-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="max-w-xl">
              <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
                {copy.support.heading}
              </h1>
            </div>

            <div className="mt-5 border-t border-[var(--border-hairline)]">
              {FAQS.map((faq) => (
                <details key={faq.id} className="korva-accordion">
                  <summary>
                    <CaretDown
                      size={18}
                      weight="bold"
                      className="accordion-chevron"
                      aria-hidden="true"
                    />
                    <span>{faq.q[lang]}</span>
                  </summary>
                  <div className="pb-4 pl-8 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {faq.a[lang]}
                  </div>
                </details>
              ))}
            </div>

            {/* Compact Official PDF Manuals Bar */}
            <div className="mt-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--ink-primary)]">
                <FileText size={16} weight="bold" className="text-[#FF5500]" aria-hidden="true" />
                <span>{copy.trust.manualTitle}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {[copy.trust.manualGt3, copy.trust.manualAir].map((label) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setManualNotice(label)}
                    className="btn-tactile inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] hover:border-[#FF5500] hover:text-[#FF5500]"
                  >
                    <DownloadSimple size={14} weight="bold" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
              {manualNotice && (
                <p role="status" aria-live="polite" className="mt-2.5 text-xs text-[#FF5500]">
                  {manualNotice}: {copy.trust.manualToast}
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] dark:shadow-none sm:p-8">
              <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                {copy.support.formTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {copy.support.formSub}
              </p>

              {isSubmitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-8 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6"
                >
                  <CheckCircle
                    size={32}
                    weight="fill"
                    className="text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <h4 className="mt-4 font-display text-xl font-semibold text-[var(--ink-primary)]">
                    {copy.support.successTitle}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {copy.support.successBody}
                  </p>
                  <button
                    type="button"
                    onClick={handleResetInquiry}
                    className="btn-tactile mt-6 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <span>{lang === 'en' ? 'Send another message' : '发送新咨询'}</span>
                  </button>
                </div>
              ) : (
                <form noValidate onSubmit={handleInquirySubmit} className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="support-name"
                      className="block text-sm font-medium text-[var(--ink-primary)]"
                    >
                      {copy.support.nameLabel}
                    </label>
                    <input
                      id="support-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder={copy.support.namePlaceholder}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'support-name-err' : undefined}
                      className={`mt-2 block w-full rounded-lg border bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none ${
                        errors.name
                          ? 'border-[var(--accent)]'
                          : 'border-[var(--border-strong)] focus:border-[var(--accent)]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="support-name-err"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--accent)]"
                      >
                        <WarningCircle size={14} weight="fill" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="support-email"
                      className="block text-sm font-medium text-[var(--ink-primary)]"
                    >
                      {copy.support.emailLabel}
                    </label>
                    <input
                      id="support-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder={copy.support.emailPlaceholder}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'support-email-err' : undefined}
                      className={`mt-2 block w-full rounded-lg border bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none ${
                        errors.email
                          ? 'border-[var(--accent)]'
                          : 'border-[var(--border-strong)] focus:border-[var(--accent)]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="support-email-err"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--accent)]"
                      >
                        <WarningCircle size={14} weight="fill" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="support-message"
                      className="block text-sm font-medium text-[var(--ink-primary)]"
                    >
                      {copy.support.messageLabel}
                    </label>
                    <textarea
                      id="support-message"
                      name="message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      placeholder={copy.support.messagePlaceholder}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'support-message-err' : undefined}
                      className={`mt-2 block w-full resize-y rounded-lg border bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none ${
                        errors.message
                          ? 'border-[var(--accent)]'
                          : 'border-[var(--border-strong)] focus:border-[var(--accent)]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="support-message-err"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--accent)]"
                      >
                        <WarningCircle size={14} weight="fill" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-tactile inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <PaperPlaneTilt size={17} weight="bold" aria-hidden="true" />
                    <span>{isSubmitting ? copy.support.sending : copy.support.submit}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  const { lang, navigate } = useStore();
  const copy = getCopy(lang);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [newsletterDone, setNewsletterDone] = useState(false);

  const handleRouteClick = (target: PageRoute) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    navigate(target);
  };

  const handleNewsletterSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!EMAIL_PATTERN.test(newsletterEmail.trim())) {
      setNewsletterError(copy.support.errEmail);
      return;
    }
    setNewsletterError(null);
    setNewsletterDone(true);
    setNewsletterEmail('');
  };

  const resourceLinks: { route: PageRoute; label: string }[] = [
    { route: 'shop', label: copy.nav.shop },
    { route: 'offers', label: copy.nav.offers },
    { route: 'engineering', label: copy.nav.engineering },
    { route: 'affiliate', label: copy.nav.affiliate },
    { route: 'journal', label: copy.nav.journal },
    { route: 'about', label: copy.nav.about },
    { route: 'support', label: copy.nav.support },
  ];

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] dark:bg-[#08090B]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a
              href={routeHref('home')}
              onClick={handleRouteClick('home')}
              className="inline-flex items-center"
              aria-label="KORVA"
            >
              <BrandMark variant="lockup" className="h-7 w-auto" />
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--ink-secondary)]">
              {copy.footer.manifesto}
            </p>

            <form noValidate onSubmit={handleNewsletterSubmit} className="mt-6 max-w-sm">
              <label
                htmlFor="footer-newsletter"
                className="block text-sm font-medium text-[var(--ink-primary)]"
              >
                {copy.footer.insiderTitle}
              </label>

              {newsletterDone ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-3 flex items-center gap-2 rounded-lg border border-[var(--accent)]/35 bg-[var(--accent-soft)] px-3.5 py-2.5 text-xs font-medium text-[var(--ink-primary)]"
                >
                  <CheckCircle
                    size={16}
                    weight="fill"
                    className="shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{copy.footer.insiderDone}</span>
                </div>
              ) : (
                <div className="mt-2.5">
                  <div className="flex gap-2">
                    <input
                      id="footer-newsletter"
                      type="email"
                      autoComplete="email"
                      value={newsletterEmail}
                      onChange={(e) => {
                        setNewsletterEmail(e.target.value);
                        if (newsletterError) setNewsletterError(null);
                      }}
                      placeholder={copy.footer.insiderPlaceholder}
                      aria-invalid={Boolean(newsletterError)}
                      aria-describedby={newsletterError ? 'footer-newsletter-err' : undefined}
                      className="min-w-0 flex-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="btn-tactile inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
                    >
                      <span>{copy.footer.insiderBtn}</span>
                      <ArrowRight size={15} weight="bold" aria-hidden="true" />
                    </button>
                  </div>
                  {newsletterError && (
                    <p
                      id="footer-newsletter-err"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[var(--accent)]"
                    >
                      {newsletterError}
                    </p>
                  )}
                </div>
              )}
            </form>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-[var(--ink-primary)]">
              {copy.footer.colProducts}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--ink-secondary)]">
              {PRODUCT_MODELS.map((model) => (
                <li key={model.id}>
                  <a
                    href={routeHref('shop')}
                    onClick={handleRouteClick('shop')}
                    className="transition-colors hover:text-[var(--accent)]"
                  >
                    {model.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-[var(--ink-primary)]">
              {copy.footer.colCompany}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--ink-secondary)]">
              {resourceLinks.map((item) => (
                <li key={item.route}>
                  <a
                    href={routeHref(item.route)}
                    onClick={handleRouteClick(item.route)}
                    className="transition-colors hover:text-[var(--accent)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-[var(--ink-primary)]">
              {copy.footer.colContact}
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-[var(--ink-secondary)]">
              <li className="flex items-start gap-2.5">
                <MapPin
                  size={18}
                  weight="bold"
                  className="mt-0.5 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">{copy.footer.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <EnvelopeSimple
                  size={18}
                  weight="bold"
                  className="shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${copy.footer.contactEmail}`}
                  className="font-mono-tech text-xs text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)]"
                >
                  {copy.footer.contactEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--border-hairline)] py-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[var(--ink-muted)]">{copy.footer.copyright}</p>

          <div
            className="flex flex-wrap items-center gap-2"
            aria-label={lang === 'en' ? 'Supported payment methods' : '支持的支付方式'}
          >
            {PAYMENT_METHODS.map((method) => (
              <span
                key={method}
                className="rounded border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-secondary)]"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export function SupportAndFooter() {
  return (
    <>
      <SupportSection />
      <SiteFooter />
    </>
  );
}
