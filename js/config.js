(function (global) {
  'use strict';

  var Novogarde = (global.Novogarde = global.Novogarde || {});

  /**
   * Runtime site configuration.
   * Edit these values directly (or override via window.NOVOGARDE_OVERRIDES before scripts load)
   * without any build step.
   */
  var overrides = global.NOVOGARDE_OVERRIDES || {};

  Novogarde.SITE_CONFIG = {
    brandName: 'Novogarde',
    brandTagline: 'Insurance Broker – Mauritius',
    logoPath: 'assets/novogarde-logo.png',
    footerLogoPath: 'assets/novogarde-footer-logo.png',
    heroImagePath: 'assets/insurance-hero.png',
    apiBaseUrl: (overrides.apiBaseUrl || '').trim(),
    contact: {
      phone: (overrides.phone || '').trim(),
      phonePlaceholder: 'Phone number pending configuration',
      email: (overrides.email || '').trim(),
      emailPlaceholder: 'Email address pending configuration',
      address: (overrides.address || '').trim(),
      addressPlaceholder: 'Mauritius office address pending configuration',
      businessHours: (overrides.businessHours || '').trim(),
      businessHoursPlaceholder: 'Business hours pending configuration',
      whatsappNumber: (overrides.whatsappNumber || '').trim(),
    },
    social: {
      linkedin: (overrides.linkedin || '').trim(),
      facebook: (overrides.facebook || '').trim(),
      instagram: (overrides.instagram || '').trim(),
    },
  };

  Novogarde.MAIN_NAV_ITEMS = [
    { id: 'home', label: 'Home', target: '#top', type: 'section' },
    { id: 'insurance', label: 'Insurance', target: '#insurance-solutions', type: 'dropdown' },
    { id: 'about', label: 'About Us', target: '#why-novogarde', type: 'section' },
    { id: 'partners', label: 'Our Partners', target: '#partners', type: 'section' },
    { id: 'contact', label: 'Contact', target: '#contact', type: 'section' },
  ];
})(window);
