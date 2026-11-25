export interface NavLinkItem {
  id: string;
  label: string;
  target: string;
  type: 'section' | 'dropdown' | 'future';
  futureTitle?: string;
  futureDescription?: string;
}

const env = import.meta.env;

export const SITE_CONFIG = {
  brandName: 'Novogarde',
  brandTagline: 'Insurance Broker – Mauritius',
  logoPath: '/assets/novogarde-logo.png',
  footerLogoPath: '/assets/novogarde-footer-logo.png',
  heroImagePath: '/images/insurance-hero.png',
  apiBaseUrl: (env.VITE_API_BASE_URL as string | undefined)?.trim() || '',
  contact: {
    phone: (env.VITE_CONTACT_PHONE as string | undefined)?.trim() || '',
    phonePlaceholder: 'Phone number pending configuration',
    email: (env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || '',
    emailPlaceholder: 'Email address pending configuration',
    address: (env.VITE_CONTACT_ADDRESS as string | undefined)?.trim() || '',
    addressPlaceholder: 'Mauritius office address pending configuration',
    businessHours: (env.VITE_BUSINESS_HOURS as string | undefined)?.trim() || '',
    businessHoursPlaceholder: 'Business hours pending configuration',
    whatsappNumber: (env.VITE_WHATSAPP_NUMBER as string | undefined)?.trim() || '',
  },
  social: {
    linkedin: (env.VITE_SOCIAL_LINKEDIN as string | undefined)?.trim() || '',
    facebook: (env.VITE_SOCIAL_FACEBOOK as string | undefined)?.trim() || '',
    instagram: (env.VITE_SOCIAL_INSTAGRAM as string | undefined)?.trim() || '',
  },
  routes: {
    home: '/',
    aboutPlaceholder: '/about',
    insurancePlaceholder: '/insurance',
    partnersPlaceholder: '/partners',
    contactPlaceholder: '/contact',
    loginPlaceholder: '/client-portal',
    privacyPlaceholder: '/privacy-policy',
    termsPlaceholder: '/terms-and-conditions',
  },
} as const;

export const MAIN_NAV_ITEMS: NavLinkItem[] = [
  { id: 'home', label: 'Home', target: '#top', type: 'section' },
  { id: 'insurance', label: 'Insurance', target: '#insurance-solutions', type: 'dropdown' },
  {
    id: 'about',
    label: 'About Us',
    target: '#why-novogarde',
    type: 'section',
  },
  { id: 'partners', label: 'Our Partners', target: '#partners', type: 'section' },
  { id: 'contact', label: 'Contact', target: '#contact', type: 'section' },
];
