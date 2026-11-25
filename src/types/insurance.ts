export type InsuranceCategoryId =
  | 'motor'
  | 'health'
  | 'home'
  | 'travel'
  | 'life'
  | 'business'
  | 'marine'
  | 'personal-accident';

export type PreferredContactMethod = 'phone' | 'email' | 'whatsapp';

export interface InsuranceCategory {
  id: InsuranceCategoryId;
  name: string;
  shortLabel: string;
  description: string;
  iconName:
    | 'Car'
    | 'HeartPulse'
    | 'Home'
    | 'Plane'
    | 'ShieldCheck'
    | 'Briefcase'
    | 'Anchor'
    | 'UserCheck';
}

export interface InsurancePartner {
  id: string;
  name: string;
  status: 'placeholder' | 'active';
  categoryFocus: string;
  logoUrl?: string;
}

export interface TestimonialItem {
  id: string;
  customerName: string;
  location: string;
  categoryLabel: string;
  review: string;
  rating: number;
  isSample: boolean;
  avatarUrl?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface QuoteEnquiryPayload {
  insuranceType: InsuranceCategoryId;
  fullName: string;
  email: string;
  mobileNumber: string;
  preferredContactMethod: PreferredContactMethod;
  additionalDetails: Record<string, string>;
  privacyConsent: boolean;
  submittedAt: string;
  source: 'homepage-quote-form';
}

export interface ContactEnquiryPayload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  privacyConsent: boolean;
  submittedAt: string;
  source: 'homepage-contact-form';
}

export interface SubmissionResult {
  mode: 'api' | 'demo';
  referenceId: string;
  deliveredToBackend: boolean;
  message: string;
}
