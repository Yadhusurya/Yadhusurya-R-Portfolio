import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, CheckCircle2, Copy, Mail, Phone, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/resumeData';
import {
  validateContactForm,
  type ContactFormValues,
  type ContactValidationErrors,
} from '../utils/portfolioLogic';

interface SubmittedRecord {
  name: string;
  email: string;
  timestamp: string;
}

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  message: '',
};

export default function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedRecord | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback gracefully when clipboard permissions are restricted
    }
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((current) => (current === field ? null : current));
    }, 2000);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(values);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const record: SubmittedRecord = {
      name: values.name.trim(),
      email: values.email.trim(),
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    try {
      localStorage.setItem('yadhusurya_last_inquiry', JSON.stringify(record));
    } catch {
      // Ignore storage quota issues in private mode
    }

    setErrors({});
    setSubmitted(record);
    setValues(INITIAL_VALUES);
  };

  return (
    <section id="contact" className="relative z-10 scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[2400px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Video-matched header (00:32–00:38) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-[0.24em] text-[#FF3B52] uppercase lg:text-sm">
            Get in Touch
          </p>
          <h2 className="mt-3 font-display text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            CONTAC<span className="text-[#EF233C]">T</span>
          </h2>
          <p className="mx-auto mt-4 max-w-4xl text-base leading-relaxed text-zinc-400 lg:text-lg">
            Open to Data Analytics internships, Power BI consulting, ROS robotics
            collaborations, and Computer Science engineering roles.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Direct Quick-Connect Cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-5"
          >
            <div className="ios-notification-glass overflow-hidden rounded-[28px] px-6 py-5 transition-all duration-300 hover:-translate-y-0.5">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
              <div className="relative z-10 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-4">
                  <span className="ios-gloss-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] text-[#FF4D63]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-zinc-400">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={PROFILE.phoneHref}
                      className="mt-0.5 block truncate font-mono text-base font-semibold text-white transition-colors hover:text-[#FF5266]"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Copy phone number"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  className="ios-gloss-chevron inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-zinc-300 transition-colors hover:border-[#EF233C]/60 hover:text-white"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="ios-notification-glass overflow-hidden rounded-[28px] px-6 py-5 transition-all duration-300 hover:-translate-y-0.5">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
              <div className="relative z-10 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-4">
                  <span className="ios-gloss-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] text-[#FF4D63]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-zinc-400">
                      Direct Email
                    </p>
                    <a
                      href={PROFILE.emailHref}
                      className="mt-0.5 block truncate text-base font-semibold text-white transition-colors hover:text-[#FF5266]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Copy email address"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  className="ios-gloss-chevron inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-zinc-300 transition-colors hover:border-[#EF233C]/60 hover:text-white"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="ios-notification-glass hidden overflow-hidden rounded-[28px] p-6 transition-all duration-300 hover:-translate-y-0.5 lg:block">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
              <div className="relative z-10">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#FF5266] uppercase">
                  Location &amp; Profiles
                </p>
                <p className="mt-2.5 text-base font-semibold text-white">
                  {PROFILE.location}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                  Available for remote and on-site analytics, UI/UX, and robotics engineering collaborations.
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="ios-gloss-chevron inline-flex flex-1 min-h-[44px] items-center justify-center gap-1.5 rounded-2xl px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-[#EF233C]/60 hover:text-white"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="ios-gloss-chevron inline-flex flex-1 min-h-[44px] items-center justify-center gap-1.5 rounded-2xl px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-[#EF233C]/60 hover:text-white"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Smoked-Black Glossy Glass Message Panel */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="ios-notification-glass-active overflow-hidden rounded-[28px] p-6 sm:p-8 lg:col-span-7 lg:p-10"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-12 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[#EF233C]/45 to-transparent"
            />
            <div className="relative z-10">
            {submitted ? (
              <div
                role="status"
                data-testid="contact-success"
                className="flex flex-col items-center py-6 text-center"
              >
                <div className="ios-gloss-icon flex h-14 w-14 items-center justify-center rounded-[16px] text-[#FF4D63]">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-white">
                  Message Ready, {submitted.name}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-300 lg:text-base">
                  Thank you for reaching out from {submitted.email}. Your inquiry
                  was logged at {submitted.timestamp}. You can also email{' '}
                  <a
                    href={PROFILE.emailHref}
                    className="font-semibold text-[#FF5266] underline underline-offset-4"
                  >
                    {PROFILE.email}
                  </a>{' '}
                  directly for an immediate reply.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="ios-gloss-chevron mt-6 min-h-[44px] rounded-2xl px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#EF233C]/60"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-zinc-200"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(event) => {
                        setValues((prev) => ({ ...prev, name: event.target.value }));
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className="mt-2 min-h-[50px] w-full rounded-xl border border-white/15 bg-black/55 px-4 py-3 text-base text-white transition-colors focus:border-[#EF233C] focus:outline-none"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 text-xs text-[#FF6B7B]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-zinc-200"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(event) => {
                        setValues((prev) => ({ ...prev, email: event.target.value }));
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className="mt-2 min-h-[50px] w-full rounded-xl border border-white/15 bg-black/55 px-4 py-3 text-base text-white transition-colors focus:border-[#EF233C] focus:outline-none"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 text-xs text-[#FF6B7B]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-zinc-200"
                  >
                    Message &amp; Project Scope
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={(event) => {
                      setValues((prev) => ({ ...prev, message: event.target.value }));
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className="mt-2 w-full resize-none rounded-xl border border-white/15 bg-black/55 px-4 py-3 text-base text-white transition-colors focus:border-[#EF233C] focus:outline-none"
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-xs text-[#FF6B7B]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col items-center justify-between gap-4 pt-2 sm:flex-row">
                  <div className="flex items-center gap-4 text-sm text-zinc-400 lg:invisible">
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-white"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <span aria-hidden="true">·</span>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-white"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#EF233C] to-[#D91632] px-8 py-3 text-base font-semibold text-white shadow-[0_0_28px_rgba(239,35,60,0.48)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(239,35,60,0.68)] sm:w-auto whitespace-nowrap"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
