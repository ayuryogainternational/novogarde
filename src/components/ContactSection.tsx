import { useRef, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Info,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { submitContactEnquiry } from '../services/enquiryService';
import type { SubmissionResult } from '../types/insurance';
import { contactFormSchema, type ContactFormValues } from '../utils/validation';
import { SocialLinks } from './SocialIcons';

interface ContactSectionProps {
  onOpenPlaceholder: (title: string, description: string, badge?: string) => void;
}

export function ContactSection({ onOpenPlaceholder }: ContactSectionProps) {
  const [submitError, setSubmitError] = useState('');
  const [submissionResult, setSubmissionResult] =
    useState<SubmissionResult | null>(null);
  const submittingRef = useRef(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    mode: 'onTouched',
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      privacyConsent: false,
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    if (submittingRef.current || submissionResult) return;

    setSubmitError('');
    submittingRef.current = true;

    try {
      const result = await submitContactEnquiry({
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
        privacyConsent: true,
        submittedAt: new Date().toISOString(),
        source: 'homepage-contact-form',
      });
      setSubmissionResult(result);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to send your message right now. Please try again.'
      );
    } finally {
      submittingRef.current = false;
    }
  };

  const handleReset = () => {
    reset();
    setSubmitError('');
    setSubmissionResult(null);
  };

  return (
    <section
      id="contact"
      className="bg-white py-16 sm:py-20"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Configurable Contact Placeholders */}
          <div className="lg:col-span-5">
            <span className="inline-block rounded-full bg-[#DDA52F]/15 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#062653] uppercase">
              Contact Novogarde
            </span>
            <h2
              id="contact-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-[#062653] sm:text-3xl lg:text-4xl"
            >
              Let&apos;s Talk About Your Insurance Needs
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#64748B]">
              Have a question about coverage options, renewals, or business
              protection in Mauritius? Send us a message using the form and our
              team will respond as soon as channels are active.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-[#F5F7FA] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#062653] text-[#DDA52F]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#64748B] uppercase">
                    Telephone
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#062653]">
                    {SITE_CONFIG.contact.phone ||
                      SITE_CONFIG.contact.phonePlaceholder}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-[#F5F7FA] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#062653] text-[#DDA52F]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#64748B] uppercase">
                    Email Address
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#062653]">
                    {SITE_CONFIG.contact.email ||
                      SITE_CONFIG.contact.emailPlaceholder}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-[#F5F7FA] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#062653] text-[#DDA52F]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#64748B] uppercase">
                    Office Address
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#062653]">
                    {SITE_CONFIG.contact.address ||
                      SITE_CONFIG.contact.addressPlaceholder}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-[#F5F7FA] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#062653] text-[#DDA52F]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#64748B] uppercase">
                    Business Hours
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#062653]">
                    {SITE_CONFIG.contact.businessHours ||
                      SITE_CONFIG.contact.businessHoursPlaceholder}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <span className="text-xs font-semibold tracking-wide text-[#64748B] uppercase">
                Connect:
              </span>
              <SocialLinks
                onOpenPlaceholder={onOpenPlaceholder}
                variant="contact"
              />
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6 shadow-sm sm:p-8">
              {submissionResult ? (
                <div className="py-8 text-center" role="status" aria-live="polite">
                  <div
                    className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full ${
                      submissionResult.mode === 'demo'
                        ? 'bg-[#DDA52F]/20 text-[#062653]'
                        : 'bg-emerald-100 text-emerald-700'
                    }`}
                  >
                    {submissionResult.mode === 'demo' ? (
                      <Info className="h-7 w-7" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                    )}
                  </div>
                  <span
                    className={`mt-4 inline-block rounded-full px-3 py-1 text-xs font-bold uppercase ${
                      submissionResult.mode === 'demo'
                        ? 'bg-[#DDA52F]/20 text-[#062653]'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {submissionResult.mode === 'demo'
                      ? 'Development / Demo Mode — Not Sent'
                      : 'Message Received'}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-[#062653]">
                    {submissionResult.mode === 'demo'
                      ? 'Contact Form Validated (Preview Mode)'
                      : 'Thank You for Contacting Novogarde'}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {submissionResult.message}
                  </p>
                  <p className="mt-3 font-mono text-xs font-semibold text-[#062653]">
                    Reference: {submissionResult.referenceId}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#062653] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0a346e]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-5"
                  noValidate
                >
                  <div>
                    <h3 className="text-xl font-bold text-[#062653]">
                      Send Us an Enquiry
                    </h3>
                    <p className="mt-1 text-sm text-[#64748B]">
                      Fields marked with <span className="text-red-600">*</span>{' '}
                      are required.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-[#062653]"
                      >
                        Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        {...register('name')}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#062653] placeholder:text-slate-400 focus:border-[#062653] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-600" role="alert">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-[#062653]"
                      >
                        Email <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        placeholder="name@example.com"
                        aria-invalid={Boolean(errors.email)}
                        {...register('email')}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#062653] placeholder:text-slate-400 focus:border-[#062653] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600" role="alert">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-semibold text-[#062653]"
                      >
                        Phone <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+230 5XXX XXXX"
                        aria-invalid={Boolean(errors.phone)}
                        {...register('phone')}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#062653] placeholder:text-slate-400 focus:border-[#062653] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600" role="alert">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-sm font-semibold text-[#062653]"
                      >
                        Subject <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        placeholder="How can we assist you?"
                        aria-invalid={Boolean(errors.subject)}
                        {...register('subject')}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#062653] placeholder:text-slate-400 focus:border-[#062653] focus:outline-none"
                      />
                      {errors.subject && (
                        <p className="mt-1 text-xs text-red-600" role="alert">
                          {errors.subject.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#062653]"
                    >
                      Message <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder="Tell us about your insurance question or enquiry..."
                      aria-invalid={Boolean(errors.message)}
                      {...register('message')}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#062653] placeholder:text-slate-400 focus:border-[#062653] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600" role="alert">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="flex cursor-pointer items-start gap-3 text-sm text-[#64748B]">
                      <input
                        type="checkbox"
                        {...register('privacyConsent')}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#062653]"
                      />
                      <span>
                        I agree to Novogarde using my contact information to
                        respond to this enquiry.
                      </span>
                    </label>
                    {errors.privacyConsent && (
                      <p className="mt-1 text-xs text-red-600" role="alert">
                        {errors.privacyConsent.message}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700"
                      role="alert"
                    >
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#DDA52F] px-6 py-3.5 text-sm font-bold text-[#062653] shadow-xs transition-all hover:bg-[#c99220] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Send Message</span>
                      </>
                    )}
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
