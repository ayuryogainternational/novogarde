import type { InsuranceCategoryId } from '../types/insurance';

export interface DetailFieldConfig {
  name: string;
  label: string;
  type: 'text' | 'number' | 'date' | 'select' | 'textarea';
  required: boolean;
  placeholder?: string;
  helperText?: string;
  options?: { value: string; label: string }[];
  min?: number;
  max?: number;
}

export const CATEGORY_DETAIL_FIELDS: Record<
  InsuranceCategoryId,
  DetailFieldConfig[]
> = {
  motor: [
    {
      name: 'vehicleMake',
      label: 'Vehicle Make',
      type: 'text',
      required: true,
      placeholder: 'e.g. Toyota, BMW, Suzuki',
    },
    {
      name: 'vehicleModel',
      label: 'Vehicle Model',
      type: 'text',
      required: true,
      placeholder: 'e.g. Corolla, X3, Swift',
    },
    {
      name: 'vehicleYear',
      label: 'Vehicle Year',
      type: 'number',
      required: true,
      placeholder: 'e.g. 2022',
      min: 1960,
      max: new Date().getFullYear() + 1,
    },
    {
      name: 'registrationNumber',
      label: 'Vehicle Registration Number (Optional)',
      type: 'text',
      required: false,
      placeholder: 'e.g. 1234 AB 22',
    },
    {
      name: 'existingInsuranceStatus',
      label: 'Existing Insurance Status',
      type: 'select',
      required: true,
      options: [
        { value: 'new-purchase', label: 'New Vehicle / Not Yet Insured' },
        { value: 'comprehensive-renewal', label: 'Currently Comprehensive (Renewal)' },
        { value: 'third-party-renewal', label: 'Currently Third-Party (Renewal)' },
        { value: 'lapsed', label: 'Previously Insured / Lapsed' },
      ],
    },
  ],
  travel: [
    {
      name: 'destination',
      label: 'Destination',
      type: 'text',
      required: true,
      placeholder: 'e.g. France, United Kingdom, Schengen, Dubai',
    },
    {
      name: 'departureDate',
      label: 'Departure Date',
      type: 'date',
      required: true,
    },
    {
      name: 'returnDate',
      label: 'Return Date',
      type: 'date',
      required: true,
    },
    {
      name: 'numberOfTravellers',
      label: 'Number of Travellers',
      type: 'number',
      required: true,
      placeholder: 'e.g. 2',
      min: 1,
      max: 50,
    },
  ],
  home: [
    {
      name: 'propertyType',
      label: 'Property Type',
      type: 'select',
      required: true,
      options: [
        { value: 'house', label: 'Detached House' },
        { value: 'apartment', label: 'Apartment / Penthouse' },
        { value: 'villa', label: 'Villa' },
        { value: 'townhouse', label: 'Townhouse / Duplex' },
      ],
    },
    {
      name: 'propertyLocation',
      label: 'Property Location',
      type: 'text',
      required: true,
      placeholder: 'e.g. Moka, Curepipe, Grand Baie, Tamarin',
    },
    {
      name: 'propertyValue',
      label: 'Estimated Property / Contents Value (Optional)',
      type: 'text',
      required: false,
      placeholder: 'e.g. MUR 6,500,000',
      helperText: 'Optional indicative sum insured in Mauritian Rupees (MUR).',
    },
  ],
  health: [
    {
      name: 'coverageType',
      label: 'Individual or Family',
      type: 'select',
      required: true,
      options: [
        { value: 'individual', label: 'Individual' },
        { value: 'family', label: 'Family' },
      ],
    },
    {
      name: 'peopleToCover',
      label: 'Number of People to Cover',
      type: 'number',
      required: true,
      placeholder: 'e.g. 1 or 4',
      min: 1,
      max: 20,
    },
    {
      name: 'preferredCoverage',
      label: 'Preferred Coverage',
      type: 'select',
      required: true,
      options: [
        { value: 'inpatient-only', label: 'Inpatient / Hospitalisation Cover' },
        { value: 'inpatient-outpatient', label: 'Inpatient & Outpatient Cover' },
        { value: 'international', label: 'Local & International Medical Cover' },
        { value: 'guidance-needed', label: 'Unsure — Need Broker Guidance' },
      ],
    },
  ],
  business: [
    {
      name: 'businessName',
      label: 'Business Name',
      type: 'text',
      required: true,
      placeholder: 'Registered company or trading name',
    },
    {
      name: 'businessType',
      label: 'Business Type / Sector',
      type: 'text',
      required: true,
      placeholder: 'e.g. Retail, Hospitality, Logistics, Consultancy',
    },
    {
      name: 'requiredCoverage',
      label: 'Required Coverage',
      type: 'textarea',
      required: true,
      placeholder:
        'Describe the cover you are exploring (e.g. commercial property, public liability, employer liability, motor fleet)',
    },
  ],
  life: [
    {
      name: 'coverPurpose',
      label: 'Primary Purpose of Cover',
      type: 'select',
      required: true,
      options: [
        { value: 'family-protection', label: 'Family Income & Protection' },
        { value: 'mortgage-protection', label: 'Mortgage / Loan Protection' },
        { value: 'key-person', label: 'Business / Key Person Cover' },
        { value: 'other', label: 'Other / General Advisory' },
      ],
    },
    {
      name: 'preferredTerm',
      label: 'Preferred Policy Term',
      type: 'select',
      required: true,
      options: [
        { value: '10-years', label: '10 Years' },
        { value: '15-years', label: '15 Years' },
        { value: '20-plus-years', label: '20+ Years' },
        { value: 'flexible', label: 'Flexible — Need Guidance' },
      ],
    },
    {
      name: 'ageBracket',
      label: 'Applicant Age Bracket',
      type: 'select',
      required: true,
      options: [
        { value: '18-30', label: '18 – 30 years' },
        { value: '31-45', label: '31 – 45 years' },
        { value: '46-60', label: '46 – 60 years' },
        { value: '61-plus', label: '61+ years' },
      ],
    },
    {
      name: 'lifeNotes',
      label: 'Additional Requirements (Optional)',
      type: 'textarea',
      required: false,
      placeholder: 'Any specific protection preferences or questions',
    },
  ],
  marine: [
    {
      name: 'marineAssetType',
      label: 'Vessel or Cargo Type',
      type: 'select',
      required: true,
      options: [
        { value: 'pleasure-craft', label: 'Pleasure Craft / Boat / Yacht' },
        { value: 'commercial-vessel', label: 'Commercial Vessel' },
        { value: 'cargo-import-export', label: 'Import / Export Cargo' },
        { value: 'other', label: 'Other Marine Risk' },
      ],
    },
    {
      name: 'routeOrUsage',
      label: 'Usage or Shipping Route',
      type: 'text',
      required: true,
      placeholder: 'e.g. Mauritius coastal waters or Port Louis – Europe',
    },
    {
      name: 'marineCoverScope',
      label: 'Preferred Coverage Scope',
      type: 'select',
      required: true,
      options: [
        { value: 'hull-machinery', label: 'Hull & Machinery' },
        { value: 'cargo-transit', label: 'Cargo / Goods in Transit' },
        { value: 'third-party', label: 'Third-Party Marine Liability' },
        { value: 'comprehensive', label: 'Combined Marine Protection' },
      ],
    },
  ],
  'personal-accident': [
    {
      name: 'accidentScope',
      label: 'Coverage Scope',
      type: 'select',
      required: true,
      options: [
        { value: 'individual', label: 'Individual' },
        { value: 'family', label: 'Family' },
        { value: 'group', label: 'Group / Employer Staff Cover' },
      ],
    },
    {
      name: 'occupationClass',
      label: 'Occupation or Activity Profile',
      type: 'text',
      required: true,
      placeholder: 'e.g. Office / Professional, Engineering, Field Operations',
    },
    {
      name: 'accidentNotes',
      label: 'Additional Coverage Notes (Optional)',
      type: 'textarea',
      required: false,
      placeholder: 'Specify 24-hour cover, travel add-ons, or group headcount',
    },
  ],
};
