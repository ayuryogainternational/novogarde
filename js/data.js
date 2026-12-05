(function (global) {
  'use strict';

  var Novogarde = (global.Novogarde = global.Novogarde || {});

  var INSURANCE_CATEGORIES = [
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

  var CATEGORY_MAP = INSURANCE_CATEGORIES.reduce(function (acc, category) {
    acc[category.id] = category;
    return acc;
  }, {});

  var WHY_NOVOGARDE_ITEMS = [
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

  var HOW_IT_WORKS_STEPS = [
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

  var INSURANCE_PARTNER_PLACEHOLDERS = [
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

  var SAMPLE_TESTIMONIALS = [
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

  var CATEGORY_DETAIL_FIELDS = {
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

  var FAQ_ITEMS = [
    {
      id: 'what-broker-does',
      question: 'What does an insurance broker do?',
      answer:
        'An insurance broker acts as your adviser and intermediary when seeking insurance cover. Novogarde helps assess your coverage needs, gathers quotations from participating insurance providers, explains key terms and exclusions, and supports you with policy administration and claims guidance.',
    },
    {
      id: 'how-to-get-quote',
      question: 'How can I get an insurance quotation?',
      answer:
        'You can request a quotation directly through the multi-step quote enquiry form on this homepage. Select your insurance category, enter your contact details and cover requirements, and our team will review your enquiry and follow up with suitable options.',
    },
    {
      id: 'compare-options',
      question: 'Can I compare insurance options from different providers?',
      answer:
        'Yes. Subject to insurer participation and underwriting criteria, Novogarde helps you review and compare coverage terms, benefits, and conditions across available provider options so you can choose a policy aligned with your needs.',
    },
    {
      id: 'motor-documents',
      question: 'What documents are required for motor insurance?',
      answer:
        'Typically, insurers in Mauritius ask for a valid driving licence, the vehicle registration book (horsepower / registration details), national identity card or passport, and any existing insurance renewal notice or no-claim bonus certificate if applicable. Specific requirements may vary by insurer.',
    },
    {
      id: 'business-insurance',
      question: 'Can I request insurance for my business?',
      answer:
        'Yes. Select "Business Insurance" in the quotation form and share your company name, sector, and required coverage areas—such as commercial property, public liability, employer liability, or fleet motor cover—and our team will assist with your enquiry.',
    },
    {
      id: 'quotation-turnaround',
      question: 'How long does it take to receive a quotation?',
      answer:
        'Response times depend on the complexity of the coverage requested and insurer underwriting review. Straightforward enquiries are generally processed promptly once complete information is received, while specialised commercial or marine risks may take longer.',
    },
    {
      id: 'policy-renewals',
      question: 'Can Novogarde assist with policy renewals?',
      answer:
        'Yes. Our brokerage team can assist clients in reviewing upcoming renewals, checking whether existing cover still matches current circumstances, and exploring alternative options before the renewal date.',
    },
    {
      id: 'claims-assistance',
      question: 'Can I get assistance with insurance claims?',
      answer:
        'Yes. While claim assessment and settlement decisions remain with the underwriting insurer according to policy terms, Novogarde provides guidance on required documentation and helps coordinate communication during the claims process.',
    },
  ];

  Novogarde.DATA = {
    INSURANCE_CATEGORIES: INSURANCE_CATEGORIES,
    CATEGORY_MAP: CATEGORY_MAP,
    WHY_NOVOGARDE_ITEMS: WHY_NOVOGARDE_ITEMS,
    HOW_IT_WORKS_STEPS: HOW_IT_WORKS_STEPS,
    INSURANCE_PARTNER_PLACEHOLDERS: INSURANCE_PARTNER_PLACEHOLDERS,
    SAMPLE_TESTIMONIALS: SAMPLE_TESTIMONIALS,
    CATEGORY_DETAIL_FIELDS: CATEGORY_DETAIL_FIELDS,
    FAQ_ITEMS: FAQ_ITEMS,
  };
})(window);
