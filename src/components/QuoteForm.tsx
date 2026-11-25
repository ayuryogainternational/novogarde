import { useEffect, useRef, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Edit3,
  Info,
  Loader2,
  Send,
} from 'lucide-react';
import { CATEGORY_MAP, INSURANCE_CATEGORIES } from '../data/insurance';
import { CATEGORY_DETAIL_FIELDS, type DetailFieldConfig } from '../data/quoteFields';
import { submitQuoteEnquiry } from '../services/enquiryService';
import type {
  InsuranceCategoryId,
  PreferredContactMethod,
  SubmissionResult,
} from '../types/insurance';
import { quoteStep2Schema } from '../utils/validation';
import { CategoryIcon } from './CategoryIcon';

interface QuoteFormProps {
  selectedCategory: InsuranceCategoryId;
  onCategoryChange: (categoryId: InsuranceCategoryId) => void;
}

interface QuoteBaseFields {
  insuranceType: InsuranceCategoryId;
  fullName: string;
  email: string;
  mobileNumber: string;
  preferredContactMethod: PreferredContactMethod;
}

const STEPS = [
  { number: 1, label: 'Insurance Type' },
  { number: 2, label: 'Customer Details' },
  { number: 3, label: 'Additional Details' },
  { number: 4, label: 'Confirmation' },
] as const;

const CONTACT_METHOD_LABELS: Record<PreferredContactMethod, string> = {
  phone: 'Phone Call',
  email: 'Email',
  whatsapp: 'WhatsApp',
};

export function QuoteForm({
  selectedCategory,
  onCategoryChange,
}: QuoteFormProps) {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [additionalDetails, setAdditionalDetails] = useState<
    Record<string, string>
  >({});
  const [detailErrors, setDetailErrors] = useState<Record<string, string>>({});
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [consentError, setConsentError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submissionResult, setSubmissionResult] =
    useState<SubmissionResult | null>(null);
  const submittingRef = useRef(false);

  const {
    register,
    watch,
    setValue,
    getValues,
    trigger,
    reset,
    formState: { errors },
  } = useForm<QuoteBaseFields>({
    resolver: zodResolver(quoteStep2Schema),
    mode: 'onTouched',
    defaultValues: {
      insuranceType: selectedCategory,
      fullName: '',
      email: '',
      mobileNumber: '',
      preferredContactMethod: 'phone',
    },
  });

  const activeCategory = watch('insuranceType');

  // Sync external category selection (from category cards, nav dropdown, or footer)
  useEffect(() => {
    if (selectedCategory !== getValues('insuranceType')) {
      setValue('insuranceType', selectedCategory, { shouldValidate: true });
      setAdditionalDetails({});
      setDetailErrors({});
      setSubmissionResult(null);
      setSubmitError('');
    }
  }, [selectedCategory, getValues, setValue]);

  const handleCategorySelect = (categoryId: InsuranceCategoryId) => {
    if (categoryId !== activeCategory) {
      setValue('insuranceType', categoryId, { shouldValidate: true });
      onCategoryChange(categoryId);
      setAdditionalDetails({});
      setDetailErrors({});
      setSubmissionResult(null);
    }
  };

  const handleDetailChange = (fieldName: string, value: string) => {
    setAdditionalDetails((prev) => ({ ...prev, [fieldName]: value }));
    if (detailErrors[fieldName]) {
      setDetailErrors((prev) => {
        const next = { ...prev };
        delete next[fieldName];
        return next;
      });
    }
  };

  const validateStep3 = (): boolean => {
    const fields = CATEGORY_DETAIL_FIELDS[activeCategory];
    const nextErrors: Record<string, string> = {};

    for (const field of fields) {
      const value = (additionalDetails[field.name] || '').trim();
      if (field.required && !value) {
        nextErrors[field.name] = `${field.label} is required`;
        continue;
      }

      if (value && field.type === 'number') {
        const num = Number(value);
        if (Number.isNaN(num)) {
          nextErrors[field.name] = `${field.label} must be a valid number`;
        } else if (field.min !== undefined && num < field.min) {
          nextErrors[field.name] = `${field.label} must be at least ${field.min}`;
        } else if (field.max !== undefined && num > field.max) {
          nextErrors[field.name] = `${field.label} must be at most ${field.max}`;
        }
      }
    }

    if (
      activeCategory === 'travel' &&
      additionalDetails.departureDate &&
      additionalDetails.returnDate
    ) {
      if (additionalDetails.returnDate < additionalDetails.departureDate) {
        nextErrors.returnDate =
          'Return date must be on or after the departure date';
      }
    }

    setDetailErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = async () => {
    setSubmitError('');
    if (currentStep === 1) {
      const valid = await trigger('insuranceType');
      if (valid) setCurrentStep(2);
      return;
    }

    if (currentStep === 2) {
      const valid = await trigger([
        'fullName',
        'email',
        'mobileNumber',
        'insuranceType',
        'preferredContactMethod',
      ]);
      if (valid) {
        onCategoryChange(getValues('insuranceType'));
        setCurrentStep(3);
      }
      return;
    }

    if (currentStep === 3) {
      if (validateStep3()) {
        setCurrentStep(4);
      }
    }
  };

  const handlePrevious = () => {
    setSubmitError('');
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as 1 | 2 | 3 | 4);
    }
  };

  const handleFinalSubmit = async () => {
    if (submittingRef.current || isSubmitting || submissionResult) {
      return;
    }

    if (!privacyConsent) {
      setConsentError('Please confirm your consent so we can review your enquiry');
      return;
    }

    const baseValid = await trigger();
    if (!baseValid) {
      setCurrentStep(2);
      return;
    }

    if (!validateStep3()) {
      setCurrentStep(3);
      return;
    }

    setConsentError('');
    setSubmitError('');
    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      const baseValues = getValues();
      const result = await submitQuoteEnquiry({
        insuranceType: baseValues.insuranceType,
        fullName: baseValues.fullName.trim(),
        email: baseValues.email.trim(),
        mobileNumber: baseValues.mobileNumber.trim(),
        preferredContactMethod: baseValues.preferredContactMethod,
        additionalDetails: Object.fromEntries(
          Object.entries(additionalDetails)
            .map(([k, v]) => [k, v.trim()])
            .filter(([, v]) => v.length > 0)
        ),
        privacyConsent: true,
        submittedAt: new Date().toISOString(),
        source: 'homepage-quote-form',
      });
      setSubmissionResult(result);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Failed to submit enquiry. Please check your connection and try again.'
      );
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    reset({
      insuranceType: activeCategory,
      fullName: '',
      email: '',
      mobileNumber: '',
      preferredContactMethod: 'phone',
    });
    setAdditionalDetails({});
    setDetailErrors({});
    setPrivacyConsent(false);
    setConsentError('');
    setSubmitError('');
    setSubmissionResult(null);
    setCurrentStep(1);
  };

  const formatOptionLabel = (
    field: DetailFieldConfig,
    rawValue: string | undefined
  ): string => {
    if (!rawValue) return 'Not provided';
    if (field.type === 'select' && field.options) {
      const match = field.options.find((opt) => opt.value === rawValue);
      return match ? match.label : rawValue;
    }
    return rawValue;
  };

  const selectedCategoryInfo = CATEGORY_MAP[activeCategory];
  const step3Fields = CATEGORY_DETAIL_FIELDS[activeCategory];
  const currentValues = getValues();

  return (
    <section
      id="quote"
      className="bg-white py-16 sm:py-20"
      aria-labelledby="quote-heading"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#DDA52F]/15 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#062653] uppercase">
            Quick Insurance Quotation
          </span>
          <h2
            id="quote-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-[#062653] sm:text-3xl lg:text-4xl"
          >
            Get Your Insurance Quote
          </h2>
          <p className="mt-3 text-base text-[#64748B] sm:text-lg">
            Tell us what you need. Our team will help you explore suitable
            insurance options.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
          {/* Progress Header */}
          <div className="border-b border-slate-100 bg-[#F5F7FA] px-4 py-5 sm:px-8">
            <nav aria-label="Quotation form progress">
              <ol className="grid grid-cols-4 gap-2 sm:gap-4">
                {STEPS.map((step) => {
                  const isCompleted =
                    submissionResult !== null || currentStep > step.number;
                  const isCurrent =
                    submissionResult === null && currentStep === step.number;
                  return (
                    <li key={step.number} className="flex flex-col items-center text-center">
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold transition-colors sm:h-10 sm:w-10 sm:text-sm ${
                          isCompleted
                            ? 'bg-[#062653] text-[#DDA52F]'
                            : isCurrent
                              ? 'bg-[#DDA52F] text-[#062653] ring-4 ring-[#DDA52F]/25'
                              : 'border border-slate-300 bg-white text-[#64748B]'
                        }`}
                      >
                        {isCompleted ? (
                          <Check className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          step.number
                        )}
                      </div>
                      <span
                        className={`mt-2 text-[11px] font-semibold sm:text-xs ${
                          isCurrent || isCompleted
                            ? 'text-[#062653]'
                            : 'text-[#64748B]'
                        }`}
                      >
                        {step.label}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </div>

          <div className="p-5 sm:p-8 lg:p-10">
            {submissionResult ? (
              <div
                className="mx-auto max-w-xl py-4 text-center"
                role="status"
                aria-live="polite"
              >
                <div
                  className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${
                    submissionResult.mode === 'demo'
                      ? 'bg-[#DDA52F]/20 text-[#062653]'
                      : 'bg-emerald-100 text-emerald-700'
                  }`}
                >
                  {submissionResult.mode === 'demo' ? (
                    <Info className="h-8 w-8" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  )}
                </div>

                <span
                  className={`mt-4 inline-block rounded-full px-3 py-1 text-xs font-bold tracking-wide uppercase ${
                    submissionResult.mode === 'demo'
                      ? 'bg-[#DDA52F]/20 text-[#062653]'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {submissionResult.mode === 'demo'
                    ? 'Development / Demo Mode — Not Sent'
                    : 'Enquiry Submitted'}
                </span>

                <h3 className="mt-3 text-2xl font-bold text-[#062653]">
                  {submissionResult.mode === 'demo'
                    ? 'Quotation Form Validated (Preview Mode)'
                    : 'Thank You for Your Enquiry'}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                  {submissionResult.message}
                </p>

                <div className="mt-6 rounded-xl border border-slate-200 bg-[#F5F7FA] p-4 text-left text-sm">
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="text-[#64748B]">Reference ID:</span>
                    <span className="font-mono font-semibold text-[#062653]">
                      {submissionResult.referenceId}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap justify-between gap-2">
                    <span className="text-[#64748B]">Insurance Category:</span>
                    <span className="font-semibold text-[#062653]">
                      {selectedCategoryInfo.name}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap justify-between gap-2">
                    <span className="text-[#64748B]">Backend Delivery:</span>
                    <span className="font-semibold text-[#062653]">
                      {submissionResult.deliveredToBackend
                        ? 'Delivered to API'
                        : 'Not delivered (Demo Mode)'}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-[#062653] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0a346e]"
                >
                  <span>Start Another Enquiry</span>
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (currentStep === 4) {
                    void handleFinalSubmit();
                  } else {
                    void handleNext();
                  }
                }}
                noValidate
              >
                {/* STEP 1: Select Insurance Type */}
                {currentStep === 1 && (
                  <div>
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-bold text-[#062653] sm:text-xl">
                          Step 1 – Select Insurance Type
                        </h3>
                        <p className="mt-1 text-sm text-[#64748B]">
                          Choose the insurance category you would like assistance
                          with.
                        </p>
                      </div>
                      <span className="rounded-lg bg-[#F5F7FA] px-3 py-1.5 text-xs font-semibold text-[#062653]">
                        Selected: {selectedCategoryInfo.name}
                      </span>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      {INSURANCE_CATEGORIES.map((category) => {
                        const isSelected = activeCategory === category.id;
                        return (
                          <button
                            key={category.id}
                            type="button"
                            onClick={() => handleCategorySelect(category.id)}
                            aria-pressed={isSelected}
                            className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all ${
                              isSelected
                                ? 'border-[#062653] bg-[#062653] text-white shadow-sm'
                                : 'border-slate-200 bg-white text-[#062653] hover:border-[#DDA52F] hover:bg-[#F5F7FA]'
                            }`}
                          >
                            <span
                              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                                isSelected
                                  ? 'bg-[#DDA52F] text-[#062653]'
                                  : 'bg-[#062653]/6 text-[#062653]'
                              }`}
                            >
                              <CategoryIcon
                                name={category.iconName}
                                className="h-5 w-5"
                              />
                            </span>
                            <span className="text-sm font-semibold leading-snug">
                              {category.shortLabel}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.insuranceType && (
                      <p className="mt-3 text-sm text-red-600" role="alert">
                        {errors.insuranceType.message}
                      </p>
                    )}
                  </div>
                )}

                {/* STEP 2: Customer Details */}
                {currentStep === 2 && (
                  <div>
                    <h3 className="text-lg font-bold text-[#062653] sm:text-xl">
                      Step 2 – Customer Details
                    </h3>
                    <p className="mt-1 text-sm text-[#64748B]">
                      Share your contact preferences so our brokerage team can
                      reach you.
                    </p>

                    <div className="mt-6 grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="quote-fullName"
                          className="block text-sm font-semibold text-[#062653]"
                        >
                          Full Name <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="quote-fullName"
                          type="text"
                          autoComplete="name"
                          placeholder="Enter your full name"
                          aria-invalid={Boolean(errors.fullName)}
                          {...register('fullName')}
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#062653] placeholder:text-slate-400 focus:border-[#062653] focus:outline-none"
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 text-xs text-red-600" role="alert">
                            {errors.fullName.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="quote-email"
                          className="block text-sm font-semibold text-[#062653]"
                        >
                          Email Address <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="quote-email"
                          type="email"
                          autoComplete="email"
                          placeholder="name@example.com"
                          aria-invalid={Boolean(errors.email)}
                          {...register('email')}
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#062653] placeholder:text-slate-400 focus:border-[#062653] focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-red-600" role="alert">
                            {errors.email.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="quote-mobileNumber"
                          className="block text-sm font-semibold text-[#062653]"
                        >
                          Mobile Number <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="quote-mobileNumber"
                          type="tel"
                          autoComplete="tel"
                          placeholder="+230 5XXX XXXX"
                          aria-invalid={Boolean(errors.mobileNumber)}
                          {...register('mobileNumber')}
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#062653] placeholder:text-slate-400 focus:border-[#062653] focus:outline-none"
                        />
                        <p className="mt-1 text-xs text-[#64748B]">
                          Mauritius format: e.g. +230 5123 4567 or 5123 4567
                        </p>
                        {errors.mobileNumber && (
                          <p className="mt-1 text-xs text-red-600" role="alert">
                            {errors.mobileNumber.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="quote-insuranceType"
                          className="block text-sm font-semibold text-[#062653]"
                        >
                          Insurance Type <span className="text-red-600">*</span>
                        </label>
                        <select
                          id="quote-insuranceType"
                          {...register('insuranceType', {
                            onChange: (e) => {
                              const nextCat = e.target.value as InsuranceCategoryId;
                              onCategoryChange(nextCat);
                              setAdditionalDetails({});
                              setDetailErrors({});
                            },
                          })}
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#062653] focus:border-[#062653] focus:outline-none"
                        >
                          {INSURANCE_CATEGORIES.map((category) => (
                            <option key={category.id} value={category.id}>
                              {category.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <span className="block text-sm font-semibold text-[#062653]">
                          Preferred Contact Method{' '}
                          <span className="text-red-600">*</span>
                        </span>
                        <div className="mt-2 grid gap-3 sm:grid-cols-3">
                          {(['phone', 'email', 'whatsapp'] as const).map(
                            (method) => (
                              <label
                                key={method}
                                className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
                                  watch('preferredContactMethod') === method
                                    ? 'border-[#062653] bg-[#062653]/5 text-[#062653]'
                                    : 'border-slate-200 bg-white text-[#64748B] hover:border-slate-300'
                                }`}
                              >
                                <input
                                  type="radio"
                                  value={method}
                                  {...register('preferredContactMethod')}
                                  className="h-4 w-4 accent-[#062653]"
                                />
                                <span>{CONTACT_METHOD_LABELS[method]}</span>
                              </label>
                            )
                          )}
                        </div>
                        {errors.preferredContactMethod && (
                          <p className="mt-1.5 text-xs text-red-600" role="alert">
                            {errors.preferredContactMethod.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 3: Additional Details */}
                {currentStep === 3 && (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-bold text-[#062653] sm:text-xl">
                          Step 3 – {selectedCategoryInfo.name} Details
                        </h3>
                        <p className="mt-1 text-sm text-[#64748B]">
                          Provide key details to help our team prepare relevant
                          coverage options.
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#062653]/6 px-3 py-1.5 text-xs font-semibold text-[#062653]">
                        <CategoryIcon
                          name={selectedCategoryInfo.iconName}
                          className="h-4 w-4 text-[#DDA52F]"
                        />
                        {selectedCategoryInfo.shortLabel}
                      </span>
                    </div>

                    <div className="mt-6 grid gap-5 sm:grid-cols-2">
                      {step3Fields.map((field) => {
                        const fieldId = `detail-${activeCategory}-${field.name}`;
                        const value = additionalDetails[field.name] || '';
                        const error = detailErrors[field.name];
                        const isFullWidth = field.type === 'textarea';

                        return (
                          <div
                            key={field.name}
                            className={isFullWidth ? 'sm:col-span-2' : ''}
                          >
                            <label
                              htmlFor={fieldId}
                              className="block text-sm font-semibold text-[#062653]"
                            >
                              {field.label}{' '}
                              {field.required && (
                                <span className="text-red-600">*</span>
                              )}
                            </label>

                            {field.type === 'select' ? (
                              <select
                                id={fieldId}
                                value={value}
                                aria-invalid={Boolean(error)}
                                onChange={(e) =>
                                  handleDetailChange(field.name, e.target.value)
                                }
                                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#062653] focus:border-[#062653] focus:outline-none"
                              >
                                <option value="">Select an option</option>
                                {field.options?.map((opt) => (
                                  <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                  </option>
                                ))}
                              </select>
                            ) : field.type === 'textarea' ? (
                              <textarea
                                id={fieldId}
                                rows={3}
                                value={value}
                                placeholder={field.placeholder}
                                aria-invalid={Boolean(error)}
                                onChange={(e) =>
                                  handleDetailChange(field.name, e.target.value)
                                }
                                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#062653] placeholder:text-slate-400 focus:border-[#062653] focus:outline-none"
                              />
                            ) : (
                              <input
                                id={fieldId}
                                type={field.type}
                                value={value}
                                min={field.min}
                                max={field.max}
                                placeholder={field.placeholder}
                                aria-invalid={Boolean(error)}
                                onChange={(e) =>
                                  handleDetailChange(field.name, e.target.value)
                                }
                                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#062653] placeholder:text-slate-400 focus:border-[#062653] focus:outline-none"
                              />
                            )}

                            {field.helperText && (
                              <p className="mt-1 text-xs text-[#64748B]">
                                {field.helperText}
                              </p>
                            )}
                            {error && (
                              <p className="mt-1 text-xs text-red-600" role="alert">
                                {error}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 4: Confirmation */}
                {currentStep === 4 && (
                  <div>
                    <h3 className="text-lg font-bold text-[#062653] sm:text-xl">
                      Step 4 – Confirm Your Enquiry Details
                    </h3>
                    <p className="mt-1 text-sm text-[#64748B]">
                      Review your entered information below. You can edit any
                      section before submitting.
                    </p>

                    <div className="mt-6 space-y-4">
                      {/* Summary Block 1: Insurance Type */}
                      <div className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-4">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-sm font-bold text-[#062653]">
                            Insurance Category
                          </h4>
                          <button
                            type="button"
                            onClick={() => setCurrentStep(1)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#062653] hover:text-[#DDA52F]"
                          >
                            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Edit</span>
                          </button>
                        </div>
                        <p className="mt-1.5 text-sm font-medium text-[#062653]">
                          {selectedCategoryInfo.name}
                        </p>
                      </div>

                      {/* Summary Block 2: Customer Details */}
                      <div className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-4">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-sm font-bold text-[#062653]">
                            Customer Details
                          </h4>
                          <button
                            type="button"
                            onClick={() => setCurrentStep(2)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#062653] hover:text-[#DDA52F]"
                          >
                            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Edit</span>
                          </button>
                        </div>
                        <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                          <div>
                            <dt className="text-xs text-[#64748B]">Full Name</dt>
                            <dd className="font-medium text-[#062653]">
                              {currentValues.fullName}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-xs text-[#64748B]">
                              Email Address
                            </dt>
                            <dd className="font-medium text-[#062653]">
                              {currentValues.email}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-xs text-[#64748B]">
                              Mobile Number
                            </dt>
                            <dd className="font-medium text-[#062653]">
                              {currentValues.mobileNumber}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-xs text-[#64748B]">
                              Preferred Contact Method
                            </dt>
                            <dd className="font-medium text-[#062653]">
                              {
                                CONTACT_METHOD_LABELS[
                                  currentValues.preferredContactMethod
                                ]
                              }
                            </dd>
                          </div>
                        </dl>
                      </div>

                      {/* Summary Block 3: Category Specific Details */}
                      <div className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-4">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-sm font-bold text-[#062653]">
                            {selectedCategoryInfo.shortLabel} Details
                          </h4>
                          <button
                            type="button"
                            onClick={() => setCurrentStep(3)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#062653] hover:text-[#DDA52F]"
                          >
                            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Edit</span>
                          </button>
                        </div>
                        <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                          {step3Fields.map((field) => (
                            <div
                              key={field.name}
                              className={
                                field.type === 'textarea' ? 'sm:col-span-2' : ''
                              }
                            >
                              <dt className="text-xs text-[#64748B]">
                                {field.label}
                              </dt>
                              <dd className="font-medium text-[#062653]">
                                {formatOptionLabel(
                                  field,
                                  additionalDetails[field.name]
                                )}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>

                      {/* Privacy Consent */}
                      <div className="pt-2">
                        <label className="flex cursor-pointer items-start gap-3 text-sm text-[#64748B]">
                          <input
                            type="checkbox"
                            checked={privacyConsent}
                            onChange={(e) => {
                              setPrivacyConsent(e.target.checked);
                              if (e.target.checked) setConsentError('');
                            }}
                            className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#062653]"
                          />
                          <span>
                            I consent to Novogarde processing the information
                            provided above to review my insurance enquiry and
                            contact me regarding suitable insurance options.
                          </span>
                        </label>
                        {consentError && (
                          <p className="mt-1.5 text-xs text-red-600" role="alert">
                            {consentError}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {submitError && (
                  <div
                    className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                    role="alert"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}

                {/* Navigation Controls */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-6">
                  {currentStep > 1 ? (
                    <button
                      type="button"
                      onClick={handlePrevious}
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#062653] transition-colors hover:bg-[#F5F7FA] disabled:opacity-50"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Previous</span>
                    </button>
                  ) : (
                    <div />
                  )}

                  {currentStep < 4 ? (
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#062653] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0a346e]"
                    >
                      <span>Next</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#DDA52F] px-6 py-3 text-sm font-bold text-[#062653] shadow-xs transition-all hover:bg-[#c99220] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            aria-hidden="true"
                          />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>Submit Enquiry</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
