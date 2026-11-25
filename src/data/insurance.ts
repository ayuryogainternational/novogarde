import type {
  InsuranceCategory,
  InsuranceCategoryId,
  InsurancePartner,
  TestimonialItem,
} from '../types/insurance';

export const INSURANCE_CATEGORIES: InsuranceCategory[] = [
  {
    id: 'motor',
    name: 'Motor Insurance',
    shortLabel: 'Motor',
    description:
      'Protection options for private cars, SUVs, and commercial vehicles across Mauritius, from third-party to comprehensive cover.',
    iconName: 'Car',
  },
  {
    id: 'health',
    name: 'Health Insurance',
    shortLabel: 'Health',
    description:
      'Individual and family medical coverage plans designed to help manage hospitalisation, specialist care, and outpatient expenses.',
    iconName: 'HeartPulse',
  },
  {
    id: 'home',
    name: 'Home Insurance',
    shortLabel: 'Home',
    description:
      'Coverage options for residential buildings and household contents against fire, cyclones, water damage, and theft.',
    iconName: 'Home',
  },
  {
    id: 'travel',
    name: 'Travel Insurance',
    shortLabel: 'Travel',
    description:
      'Single-trip and multi-trip travel protection covering overseas medical emergencies, trip delays, and baggage assistance.',
    iconName: 'Plane',
  },
  {
    id: 'life',
    name: 'Life Insurance',
    shortLabel: 'Life',
    description:
      'Term life and family protection solutions structured to support financial continuity and peace of mind for your loved ones.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'business',
    name: 'Business Insurance',
    shortLabel: 'Business',
    description:
      'Commercial insurance solutions tailored for SMEs and enterprises, covering property, liability, and operational risks.',
    iconName: 'Briefcase',
  },
  {
    id: 'marine',
    name: 'Marine Insurance',
    shortLabel: 'Marine',
    description:
      'Protection for pleasure crafts, vessels, and imported or exported cargo tailored to maritime and logistics requirements.',
    iconName: 'Anchor',
  },
  {
    id: 'personal-accident',
    name: 'Personal Accident Insurance',
    shortLabel: 'Personal Accident',
    description:
      'Financial protection in the event of accidental injury, disability, or loss of income for individuals and teams.',
    iconName: 'UserCheck',
  },
];

export const CATEGORY_MAP: Record<InsuranceCategoryId, InsuranceCategory> =
  INSURANCE_CATEGORIES.reduce(
    (acc, category) => {
      acc[category.id] = category;
      return acc;
    },
    {} as Record<InsuranceCategoryId, InsuranceCategory>
  );

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName: 'Layers' | 'MessageSquareHeart' | 'FileSearch' | 'Headphones';
}

export const WHY_NOVOGARDE_ITEMS: WhyChooseItem[] = [
  {
    id: 'multiple-options',
    title: 'Multiple Insurance Options',
    description: 'Explore suitable insurance options from participating insurance providers.',
    iconName: 'Layers',
  },
  {
    id: 'personalised-advice',
    title: 'Personalised Advice',
    description: 'Receive assistance in understanding insurance coverage.',
    iconName: 'MessageSquareHeart',
  },
  {
    id: 'transparent-guidance',
    title: 'Transparent Guidance',
    description: 'Make informed decisions with clear explanations.',
    iconName: 'FileSearch',
  },
  {
    id: 'dedicated-support',
    title: 'Dedicated Support',
    description: 'Get assistance throughout your insurance journey.',
    iconName: 'Headphones',
  },
];

export interface ProcessStepItem {
  stepNumber: string;
  title: string;
  description: string;
}

export const HOW_IT_WORKS_STEPS: ProcessStepItem[] = [
  {
    stepNumber: '01',
    title: 'Choose Your Insurance',
    description: 'Select the type of coverage you need.',
  },
  {
    stepNumber: '02',
    title: 'Submit Your Details',
    description: 'Provide your requirements through our enquiry form.',
  },
  {
    stepNumber: '03',
    title: 'Compare Your Options',
    description: 'Our team helps you review available quotations.',
  },
  {
    stepNumber: '04',
    title: 'Get Protected',
    description: 'Choose your preferred option and proceed with the appropriate provider.',
  },
];

/**
 * Partner slots are intentionally neutral placeholders until official
 * insurer agreements and authorised logos are configured.
 */
export const INSURANCE_PARTNER_PLACEHOLDERS: InsurancePartner[] = [
  {
    id: 'partner-slot-1',
    name: 'Insurance Partner Slot 01',
    status: 'placeholder',
    categoryFocus: 'Motor & Property Coverage',
  },
  {
    id: 'partner-slot-2',
    name: 'Insurance Partner Slot 02',
    status: 'placeholder',
    categoryFocus: 'Health & Medical Plans',
  },
  {
    id: 'partner-slot-3',
    name: 'Insurance Partner Slot 03',
    status: 'placeholder',
    categoryFocus: 'Life & Personal Protection',
  },
  {
    id: 'partner-slot-4',
    name: 'Insurance Partner Slot 04',
    status: 'placeholder',
    categoryFocus: 'Commercial & SME Solutions',
  },
  {
    id: 'partner-slot-5',
    name: 'Insurance Partner Slot 05',
    status: 'placeholder',
    categoryFocus: 'Travel & Mobility Cover',
  },
  {
    id: 'partner-slot-6',
    name: 'Insurance Partner Slot 06',
    status: 'placeholder',
    categoryFocus: 'Marine & Specialty Risk',
  },
];

/**
 * Sample testimonial content for UI layout and slider verification only.
 * Explicitly marked `isSample: true` so it is never presented as genuine customer feedback.
 */
export const SAMPLE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'sample-1',
    customerName: 'Sample Client A.',
    location: 'Port Louis, Mauritius',
    categoryLabel: 'Motor Insurance Enquiry',
    review:
      'Sample preview text: Clear communication throughout the quotation enquiry process, with policy terms explained in straightforward language before making a decision.',
    rating: 5,
    isSample: true,
  },
  {
    id: 'sample-2',
    customerName: 'Sample Client B.',
    location: 'Ebène, Mauritius',
    categoryLabel: 'Business Insurance Enquiry',
    review:
      'Sample preview text: Having one dedicated point of contact to help structure our commercial and staff cover requirements saved our team significant time.',
    rating: 5,
    isSample: true,
  },
  {
    id: 'sample-3',
    customerName: 'Sample Client C.',
    location: 'Grand Baie, Mauritius',
    categoryLabel: 'Home & Health Enquiry',
    review:
      'Sample preview text: Helpful guidance on comparing coverage inclusions and exclusions for both household protection and family medical cover.',
    rating: 5,
    isSample: true,
  },
  {
    id: 'sample-4',
    customerName: 'Sample Client D.',
    location: 'Moka, Mauritius',
    categoryLabel: 'Travel Insurance Enquiry',
    review:
      'Sample preview text: Straightforward enquiry journey with prompt follow-up to clarify traveller details and destination coverage options.',
    rating: 5,
    isSample: true,
  },
];
