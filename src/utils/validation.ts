import { z } from 'zod';

/**
 * Validates Mauritius phone numbers:
 * - Optional +230 or 00230 prefix (with optional spaces/hyphens)
 * - 8-digit mobile starting with 5 (e.g. 5123 4567)
 * - Or 7-digit landline starting with 2, 4, 6, or 8 (e.g. 212 3456)
 */
export function isValidMauritiusPhone(rawValue: string): boolean {
  const cleaned = rawValue.replace(/[\s\-().]/g, '');
  const withoutPrefix = cleaned.replace(/^(?:\+230|00230|230)/, '');
  return /^(?:5\d{7}|[2468]\d{6})$/.test(withoutPrefix);
}

export const mauritiusPhoneSchema = z
  .string()
  .trim()
  .min(1, 'Phone number is required')
  .refine(isValidMauritiusPhone, {
    message: 'Enter a valid Mauritius number (e.g. +230 5123 4567 or 5123 4567)',
  });

export const quoteStep2Schema = z.object({
  insuranceType: z.enum([
    'motor',
    'health',
    'home',
    'travel',
    'life',
    'business',
    'marine',
    'personal-accident',
  ]),
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters)')
    .max(120, 'Full name must be under 120 characters'),
  email: z.string().trim().email('Please enter a valid email address'),
  mobileNumber: mauritiusPhoneSchema,
  preferredContactMethod: z.enum(['phone', 'email', 'whatsapp'], {
    message: 'Please select a preferred contact method',
  }),
});

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters)')
    .max(120, 'Name must be under 120 characters'),
  email: z.string().trim().email('Please enter a valid email address'),
  phone: mauritiusPhoneSchema,
  subject: z
    .string()
    .trim()
    .min(3, 'Please enter a subject (at least 3 characters)')
    .max(150, 'Subject must be under 150 characters'),
  message: z
    .string()
    .trim()
    .min(10, 'Please enter a brief message (at least 10 characters)')
    .max(2000, 'Message must be under 2000 characters'),
  privacyConsent: z.boolean().refine((val) => val === true, {
    message: 'Please confirm your consent to process your enquiry',
  }),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
