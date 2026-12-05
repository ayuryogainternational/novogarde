(function (global) {
  'use strict';

  var Novogarde = (global.Novogarde = global.Novogarde || {});

  var SECTION_IDS = [
    'top',
    'insurance-solutions',
    'quote',
    'why-novogarde',
    'how-it-works',
    'partners',
    'testimonials',
    'faq',
    'contact',
  ];

  var QUOTE_STEPS = [
    { number: 1, label: 'Insurance Type' },
    { number: 2, label: 'Customer Details' },
    { number: 3, label: 'Additional Details' },
    { number: 4, label: 'Confirmation' },
  ];

  var CONTACT_METHOD_LABELS = {
    phone: 'Phone Call',
    email: 'Email',
    whatsapp: 'WhatsApp',
  };

  var SOCIAL_PLATFORMS = [
    {
      key: 'linkedin',
      label: 'LinkedIn',
      ariaLabel: 'Novogarde on LinkedIn',
      path: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z M2 9h4v12H2z M4 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4z',
    },
    {
      key: 'facebook',
      label: 'Facebook',
      ariaLabel: 'Novogarde on Facebook',
      path: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z',
    },
    {
      key: 'instagram',
      label: 'Instagram',
      ariaLabel: 'Novogarde on Instagram',
      path: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z M17.5 6.5h.01 M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z',
    },
  ];

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function init() {
    var SITE_CONFIG = Novogarde.SITE_CONFIG;
    var DATA = Novogarde.DATA;
    var ICONS = Novogarde.ICONS;
    var VALIDATION = Novogarde.VALIDATION;
    var SERVICE = Novogarde.SERVICE;

    // ------------------------------------------------------------------
    // Application State
    // ------------------------------------------------------------------
    var state = {
      selectedCategory: 'motor',
      activeSection: 'top',
      mobileMenuOpen: false,
      mobileInsuranceOpen: false,
      hoverDropdownOpen: false,
      clickDropdownOpen: false,
      testimonialIndex: 0,
      openFaqId: DATA.FAQ_ITEMS[0] ? DATA.FAQ_ITEMS[0].id : null,
      partners: DATA.INSURANCE_PARTNER_PLACEHOLDERS.slice(),
      quote: {
        currentStep: 1,
        baseValues: {
          insuranceType: 'motor',
          fullName: '',
          email: '',
          mobileNumber: '',
          preferredContactMethod: 'phone',
        },
        touchedBase: {},
        baseErrors: {},
        additionalDetails: {},
        detailErrors: {},
        privacyConsent: false,
        consentError: '',
        isSubmitting: false,
        submitError: '',
        submissionResult: null,
      },
      contact: {
        values: {
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
          privacyConsent: false,
        },
        touched: {},
        errors: {},
        isSubmitting: false,
        submitError: '',
        submissionResult: null,
      },
      modal: {
        isOpen: false,
        title: '',
        description: '',
        badge: '',
      },
    };

    var lastFocusedElement = null;

    // ------------------------------------------------------------------
    // Navigation & Scroll Helpers
    // ------------------------------------------------------------------
    function scrollToTarget(selector) {
      setMobileMenuOpen(false);
      closeDesktopDropdown();
      if (selector === '#top') {
        global.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      var el = document.querySelector(selector);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    function selectCategory(categoryId, shouldScrollToQuote) {
      if (!DATA.CATEGORY_MAP[categoryId]) return;
      var changed = state.selectedCategory !== categoryId;
      state.selectedCategory = categoryId;
      state.quote.baseValues.insuranceType = categoryId;

      if (changed) {
        state.quote.additionalDetails = {};
        state.quote.detailErrors = {};
        state.quote.submissionResult = null;
        state.quote.submitError = '';
      }

      renderCategoriesSection();
      renderQuoteForm();

      if (shouldScrollToQuote) {
        closeDesktopDropdown();
        setMobileMenuOpen(false);
        scrollToTarget('#quote');
      }
    }

    // ------------------------------------------------------------------
    // Modal
    // ------------------------------------------------------------------
    var modalEl = document.getElementById('placeholder-modal');
    var modalBadgeEl = document.getElementById('placeholder-modal-badge');
    var modalTitleEl = document.getElementById('placeholder-modal-title');
    var modalDescEl = document.getElementById('placeholder-modal-description');
    var modalCloseBtn = document.getElementById('placeholder-modal-close');
    var modalConfirmBtn = document.getElementById('placeholder-modal-confirm');

    function openPlaceholderModal(title, description, badge) {
      lastFocusedElement = document.activeElement;
      state.modal.isOpen = true;
      state.modal.title = title;
      state.modal.description = description;
      state.modal.badge = badge || '';

      if (badge) {
        modalBadgeEl.textContent = badge;
        modalBadgeEl.classList.remove('hidden');
      } else {
        modalBadgeEl.textContent = '';
        modalBadgeEl.classList.add('hidden');
      }
      modalTitleEl.textContent = title;
      modalDescEl.textContent = description;
      modalEl.classList.remove('hidden');
      if (modalCloseBtn) modalCloseBtn.focus();
    }

    function closePlaceholderModal() {
      if (!state.modal.isOpen) return;
      state.modal.isOpen = false;
      modalEl.classList.add('hidden');
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    }

    if (modalEl) {
      modalEl.addEventListener('click', function (e) {
        if (e.target === modalEl) {
          closePlaceholderModal();
        }
      });
    }
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closePlaceholderModal);
    if (modalConfirmBtn) modalConfirmBtn.addEventListener('click', closePlaceholderModal);

    // ------------------------------------------------------------------
    // Config Hydration (Contact Info, Images, Copyright Year)
    // ------------------------------------------------------------------
    function hydrateStaticConfig() {
      var yearEl = document.getElementById('footer-year');
      if (yearEl) yearEl.textContent = String(new Date().getFullYear());

      var headerPhoneWrap = document.getElementById('topbar-phone-wrap');
      if (headerPhoneWrap) {
        if (SITE_CONFIG.contact.phone) {
          var telHref = 'tel:' + SITE_CONFIG.contact.phone.replace(/\s+/g, '');
          headerPhoneWrap.innerHTML =
            '<a href="' +
            escapeHtml(telHref) +
            '" class="top-bar__contact-item">' +
            headerPhoneWrap.getAttribute('data-icon') +
            '<span>' +
            escapeHtml(SITE_CONFIG.contact.phone) +
            '</span></a>';
        } else {
          headerPhoneWrap.innerHTML =
            '<button type="button" class="top-bar__contact-item top-bar__phone-btn" data-scroll-target="#contact">' +
            headerPhoneWrap.getAttribute('data-icon') +
            '<span>' +
            escapeHtml(SITE_CONFIG.contact.phonePlaceholder) +
            '</span></button>';
        }
      }

      var headerEmailWrap = document.getElementById('topbar-email-wrap');
      if (headerEmailWrap) {
        if (SITE_CONFIG.contact.email) {
          headerEmailWrap.innerHTML =
            '<a href="mailto:' +
            escapeHtml(SITE_CONFIG.contact.email) +
            '" class="top-bar__contact-item top-bar__email-item">' +
            headerEmailWrap.getAttribute('data-icon') +
            '<span>' +
            escapeHtml(SITE_CONFIG.contact.email) +
            '</span></a>';
        } else {
          headerEmailWrap.innerHTML =
            '<button type="button" class="top-bar__contact-item top-bar__email-item" data-scroll-target="#contact">' +
            headerEmailWrap.getAttribute('data-icon') +
            '<span>' +
            escapeHtml(SITE_CONFIG.contact.emailPlaceholder) +
            '</span></button>';
        }
      }

      var contactMappings = [
        ['contact-phone-value', SITE_CONFIG.contact.phone || SITE_CONFIG.contact.phonePlaceholder],
        ['contact-email-value', SITE_CONFIG.contact.email || SITE_CONFIG.contact.emailPlaceholder],
        ['contact-address-value', SITE_CONFIG.contact.address || SITE_CONFIG.contact.addressPlaceholder],
        ['contact-hours-value', SITE_CONFIG.contact.businessHours || SITE_CONFIG.contact.businessHoursPlaceholder],
        ['footer-phone-value', SITE_CONFIG.contact.phone || SITE_CONFIG.contact.phonePlaceholder],
        ['footer-email-value', SITE_CONFIG.contact.email || SITE_CONFIG.contact.emailPlaceholder],
        ['footer-address-value', SITE_CONFIG.contact.address || SITE_CONFIG.contact.addressPlaceholder],
        ['footer-hours-value', SITE_CONFIG.contact.businessHours || SITE_CONFIG.contact.businessHoursPlaceholder],
      ];

      for (var i = 0; i < contactMappings.length; i++) {
        var targetEl = document.getElementById(contactMappings[i][0]);
        if (targetEl) targetEl.textContent = contactMappings[i][1];
      }

      var headerLogo = document.getElementById('header-logo-img');
      if (headerLogo) headerLogo.src = SITE_CONFIG.logoPath;
      var footerLogo = document.getElementById('footer-logo-img');
      if (footerLogo) footerLogo.src = SITE_CONFIG.footerLogoPath;
      var heroImg = document.getElementById('hero-main-img');
      if (heroImg) heroImg.src = SITE_CONFIG.heroImagePath;
    }

    // ------------------------------------------------------------------
    // Social Links Rendering
    // ------------------------------------------------------------------
    function renderSocialContainers() {
      var containers = document.querySelectorAll('[data-social-variant]');
      for (var c = 0; c < containers.length; c++) {
        var container = containers[c];
        var variant = container.getAttribute('data-social-variant');
        var iconSize = variant === 'header' ? 'icon-xs' : 'icon-sm';
        var btnClass =
          variant === 'header'
            ? 'social-btn--header'
            : variant === 'contact'
              ? 'social-btn--contact'
              : 'social-btn--footer';

        var html = '';
        for (var p = 0; p < SOCIAL_PLATFORMS.length; p++) {
          var platform = SOCIAL_PLATFORMS[p];
          html +=
            '<button type="button" class="' +
            btnClass +
            '" data-social-key="' +
            platform.key +
            '" aria-label="' +
            escapeHtml(platform.ariaLabel) +
            '">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="' +
            iconSize +
            '" aria-hidden="true">' +
            '<path d="' +
            platform.path +
            '"></path>' +
            '</svg></button>';
        }
        container.innerHTML = html;
      }
    }

    // ------------------------------------------------------------------
    // Header Dropdown, Mobile Menu, & Scroll Spy
    // ------------------------------------------------------------------
    var dropdownWrap = document.getElementById('desktop-insurance-dropdown');
    var dropdownBtn = document.getElementById('desktop-insurance-btn');
    var dropdownList = document.getElementById('desktop-insurance-list');
    var mobileDrawer = document.getElementById('mobile-drawer');
    var mobileToggleBtn = document.getElementById('mobile-toggle-btn');
    var mobileMenuIcon = document.getElementById('mobile-toggle-icon');
    var mobileInsuranceTrigger = document.getElementById('mobile-insurance-trigger');
    var mobileSubmenuGrid = document.getElementById('mobile-submenu-grid');
    var mobileInsuranceList = document.getElementById('mobile-insurance-list');

    function syncDesktopDropdown() {
      var isOpen = state.hoverDropdownOpen || state.clickDropdownOpen;
      if (dropdownWrap) dropdownWrap.classList.toggle('is-open', isOpen);
      if (dropdownBtn) dropdownBtn.setAttribute('aria-expanded', String(isOpen));
    }

    function closeDesktopDropdown() {
      state.hoverDropdownOpen = false;
      state.clickDropdownOpen = false;
      syncDesktopDropdown();
    }

    function setMobileMenuOpen(open) {
      state.mobileMenuOpen = open;
      if (mobileDrawer) {
        mobileDrawer.classList.toggle('is-open', open);
        mobileDrawer.setAttribute('aria-hidden', String(!open));
      }
      if (mobileToggleBtn) {
        mobileToggleBtn.setAttribute('aria-expanded', String(open));
        mobileToggleBtn.setAttribute(
          'aria-label',
          open ? 'Close navigation menu' : 'Open navigation menu'
        );
      }
      if (mobileMenuIcon) {
        mobileMenuIcon.innerHTML = ICONS.renderIcon(open ? 'X' : 'Menu', 'icon-md');
      }
    }

    function setMobileInsuranceOpen(open) {
      state.mobileInsuranceOpen = open;
      if (mobileInsuranceTrigger) {
        mobileInsuranceTrigger.setAttribute('aria-expanded', String(open));
      }
      if (mobileSubmenuGrid) {
        mobileSubmenuGrid.classList.toggle('is-open', open);
        mobileSubmenuGrid.setAttribute('aria-hidden', String(!open));
      }
    }

    function populateNavCategories() {
      if (dropdownList) {
        dropdownList.innerHTML = DATA.INSURANCE_CATEGORIES.map(function (cat) {
          return (
            '<button type="button" class="nav-dropdown__item" data-select-category="' +
            cat.id +
            '">' +
            '<span class="nav-dropdown__item-icon">' +
            ICONS.renderIcon(cat.iconName, 'icon-sm') +
            '</span>' +
            '<span class="nav-dropdown__item-label">' +
            escapeHtml(cat.name) +
            '</span>' +
            '</button>'
          );
        }).join('');
      }

      if (mobileInsuranceList) {
        mobileInsuranceList.innerHTML = DATA.INSURANCE_CATEGORIES.map(function (cat) {
          return (
            '<button type="button" class="mobile-submenu-item" data-select-category="' +
            cat.id +
            '">' +
            ICONS.renderIcon(cat.iconName, 'icon-sm icon-gold') +
            '<span>' +
            escapeHtml(cat.name) +
            '</span>' +
            '</button>'
          );
        }).join('');
      }
    }

    if (dropdownWrap && dropdownBtn) {
      dropdownWrap.addEventListener('mouseenter', function () {
        state.hoverDropdownOpen = true;
        syncDesktopDropdown();
      });
      dropdownWrap.addEventListener('mouseleave', function () {
        state.hoverDropdownOpen = false;
        syncDesktopDropdown();
      });
      dropdownBtn.addEventListener('click', function () {
        if (state.clickDropdownOpen) {
          closeDesktopDropdown();
        } else {
          state.clickDropdownOpen = true;
          syncDesktopDropdown();
        }
      });
    }

    if (mobileToggleBtn) {
      mobileToggleBtn.addEventListener('click', function () {
        setMobileMenuOpen(!state.mobileMenuOpen);
      });
    }

    if (mobileInsuranceTrigger) {
      mobileInsuranceTrigger.addEventListener('click', function () {
        setMobileInsuranceOpen(!state.mobileInsuranceOpen);
      });
    }

    document.addEventListener('mousedown', function (e) {
      if (dropdownWrap && !dropdownWrap.contains(e.target)) {
        closeDesktopDropdown();
      }
    });

    global.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeDesktopDropdown();
        setMobileMenuOpen(false);
        closePlaceholderModal();
      }
    });

    function updateActiveNav() {
      var scrollY = global.scrollY;
      var current = SECTION_IDS[0];
      if (scrollY >= 120) {
        var offset = 150;
        for (var i = 0; i < SECTION_IDS.length; i++) {
          var id = SECTION_IDS[i];
          var el = document.getElementById(id);
          if (!el) continue;
          var top = el.getBoundingClientRect().top + global.scrollY - offset;
          if (scrollY >= top) {
            current = id;
          }
        }
      }
      state.activeSection = current;

      var navItems = document.querySelectorAll('[data-nav-id]');
      for (var n = 0; n < navItems.length; n++) {
        var item = navItems[n];
        var navId = item.getAttribute('data-nav-id');
        var target = item.getAttribute('data-nav-target');
        var isActive = false;
        if (navId === 'home') {
          isActive = current === 'top';
        } else if (navId === 'insurance') {
          isActive = current === 'insurance-solutions' || current === 'quote';
        } else if (navId === 'about') {
          isActive = current === 'why-novogarde' || current === 'how-it-works';
        } else {
          isActive = '#' + current === target;
        }
        item.classList.toggle('nav-link--active', isActive);
      }
    }

    global.addEventListener('scroll', updateActiveNav, { passive: true });

    // ------------------------------------------------------------------
    // Render Static-Data Sections (Categories, Why, How It Works, Footer)
    // ------------------------------------------------------------------
    function renderCategoriesSection() {
      var grid = document.getElementById('categories-grid');
      if (!grid) return;

      grid.innerHTML = DATA.INSURANCE_CATEGORIES.map(function (cat) {
        var isSelected = state.selectedCategory === cat.id;
        return (
          '<button type="button" class="category-card' +
          (isSelected ? ' is-selected' : '') +
          '" data-card-category="' +
          cat.id +
          '">' +
          '<div>' +
          '<div class="category-card__top">' +
          '<div class="category-card__icon">' +
          ICONS.renderIcon(cat.iconName, 'icon-lg') +
          '</div>' +
          (isSelected
            ? '<span class="category-card__selected-pill">Selected</span>'
            : '') +
          '</div>' +
          '<h3 class="category-card__title">' +
          escapeHtml(cat.name) +
          '</h3>' +
          '<p class="category-card__desc">' +
          escapeHtml(cat.description) +
          '</p>' +
          '</div>' +
          '<div class="category-card__cta">' +
          '<span>Learn More</span>' +
          ICONS.renderIcon('ArrowRight', 'icon-sm') +
          '</div>' +
          '</button>'
        );
      }).join('');
    }

    function renderWhySection() {
      var grid = document.getElementById('why-grid');
      if (!grid) return;

      grid.innerHTML = DATA.WHY_NOVOGARDE_ITEMS.map(function (item) {
        return (
          '<div class="why-card">' +
          '<div class="why-card__icon">' +
          ICONS.renderIcon(item.iconName, 'icon-lg') +
          '</div>' +
          '<h3 class="why-card__title">' +
          escapeHtml(item.title) +
          '</h3>' +
          '<p class="why-card__desc">' +
          escapeHtml(item.description) +
          '</p>' +
          '</div>'
        );
      }).join('');
    }

    function renderHowItWorksSection() {
      var grid = document.getElementById('steps-grid');
      if (!grid) return;

      grid.innerHTML = DATA.HOW_IT_WORKS_STEPS.map(function (step) {
        return (
          '<div class="step-card">' +
          '<div class="step-card__num">' +
          escapeHtml(step.stepNumber) +
          '</div>' +
          '<h3 class="step-card__title">' +
          escapeHtml(step.title) +
          '</h3>' +
          '<p class="step-card__desc">' +
          escapeHtml(step.description) +
          '</p>' +
          '</div>'
        );
      }).join('');
    }

    function renderFooterCategories() {
      var list = document.getElementById('footer-categories-list');
      if (!list) return;

      list.innerHTML = DATA.INSURANCE_CATEGORIES.map(function (cat) {
        return (
          '<li>' +
          '<button type="button" class="footer-link" data-card-category="' +
          cat.id +
          '">' +
          escapeHtml(cat.name) +
          '</button>' +
          '</li>'
        );
      }).join('');
    }

    // ------------------------------------------------------------------
    // Partners Section
    // ------------------------------------------------------------------
    function renderPartners() {
      var grid = document.getElementById('partners-grid');
      if (!grid) return;

      grid.innerHTML = state.partners
        .map(function (partner) {
          if (partner.status === 'active' && partner.logoUrl) {
            return (
              '<div class="partner-card">' +
              '<img src="' +
              escapeHtml(partner.logoUrl) +
              '" alt="' +
              escapeHtml(partner.name) +
              '" class="partner-card__logo" loading="lazy" />' +
              '</div>'
            );
          }

          return (
            '<div class="partner-card">' +
            '<div class="partner-card__icon">' +
            ICONS.renderIcon('Building2', 'icon-md') +
            '</div>' +
            '<p class="partner-card__name">' +
            escapeHtml(partner.name) +
            '</p>' +
            '<p class="partner-card__focus">' +
            escapeHtml(partner.categoryFocus) +
            '</p>' +
            '<span class="partner-card__status">Verified Partner Logo Pending</span>' +
            '</div>'
          );
        })
        .join('');
    }

    // ------------------------------------------------------------------
    // Testimonials Carousel
    // ------------------------------------------------------------------
    function renderTestimonials() {
      var grid = document.getElementById('testimonials-grid');
      var dotsWrap = document.getElementById('testimonials-dots');
      var items = DATA.SAMPLE_TESTIMONIALS;
      var total = items.length;

      if (grid && total > 0) {
        var indices = [
          state.testimonialIndex,
          (state.testimonialIndex + 1) % total,
          (state.testimonialIndex + 2) % total,
        ];

        grid.innerHTML = indices
          .map(function (idx, pos) {
            var item = items[idx];
            var posClass = pos === 1 ? ' testimonial-card--pos-1' : pos === 2 ? ' testimonial-card--pos-2' : '';
            var starsHtml = '';
            for (var s = 0; s < item.rating; s++) {
              starsHtml += ICONS.renderIcon('Star', 'icon-sm', true);
            }
            return (
              '<article class="testimonial-card' +
              posClass +
              '">' +
              '<div>' +
              '<div class="testimonial-card__head">' +
              '<div class="testimonial-stars" aria-label="' +
              item.rating +
              ' out of 5 stars (sample)">' +
              starsHtml +
              '</div>' +
              '<span class="testimonial-sample-pill">Sample Content</span>' +
              '</div>' +
              ICONS.renderIcon('Quote', 'testimonial-quote-icon') +
              '<p class="testimonial-text">&ldquo;' +
              escapeHtml(item.review) +
              '&rdquo;</p>' +
              '</div>' +
              '<div class="testimonial-author">' +
              '<div class="testimonial-avatar">' +
              escapeHtml(item.customerName.charAt(0)) +
              '</div>' +
              '<div>' +
              '<p class="testimonial-author__name">' +
              escapeHtml(item.customerName) +
              '</p>' +
              '<p class="testimonial-author__meta">' +
              escapeHtml(item.categoryLabel) +
              ' &middot; ' +
              escapeHtml(item.location) +
              '</p>' +
              '</div>' +
              '</div>' +
              '</article>'
            );
          })
          .join('');
      }

      if (dotsWrap) {
        dotsWrap.innerHTML = items
          .map(function (_item, idx) {
            var isActive = state.testimonialIndex === idx;
            return (
              '<button type="button" role="tab" aria-selected="' +
              String(isActive) +
              '" aria-label="View sample testimonial ' +
              (idx + 1) +
              '" class="carousel-dot' +
              (isActive ? ' is-active' : '') +
              '" data-testimonial-dot="' +
              idx +
              '"></button>'
            );
          })
          .join('');
      }
    }

    var prevTestimonialBtn = document.getElementById('testimonial-prev-btn');
    var nextTestimonialBtn = document.getElementById('testimonial-next-btn');
    if (prevTestimonialBtn) {
      prevTestimonialBtn.addEventListener('click', function () {
        var total = DATA.SAMPLE_TESTIMONIALS.length;
        state.testimonialIndex = (state.testimonialIndex - 1 + total) % total;
        renderTestimonials();
      });
    }
    if (nextTestimonialBtn) {
      nextTestimonialBtn.addEventListener('click', function () {
        var total = DATA.SAMPLE_TESTIMONIALS.length;
        state.testimonialIndex = (state.testimonialIndex + 1) % total;
        renderTestimonials();
      });
    }

    // ------------------------------------------------------------------
    // FAQ Accordion
    // ------------------------------------------------------------------
    function renderFAQ() {
      var list = document.getElementById('faq-list');
      if (!list) return;

      list.innerHTML = DATA.FAQ_ITEMS.map(function (item) {
        var isOpen = state.openFaqId === item.id;
        var panelId = 'faq-panel-' + item.id;
        var buttonId = 'faq-button-' + item.id;
        return (
          '<div class="faq-item' +
          (isOpen ? ' is-open' : '') +
          '">' +
          '<h3>' +
          '<button id="' +
          buttonId +
          '" type="button" aria-expanded="' +
          String(isOpen) +
          '" aria-controls="' +
          panelId +
          '" class="faq-question-btn" data-faq-toggle="' +
          item.id +
          '">' +
          '<span>' +
          escapeHtml(item.question) +
          '</span>' +
          ICONS.renderIcon('ChevronDown', 'faq-chevron') +
          '</button>' +
          '</h3>' +
          '<div id="' +
          panelId +
          '" role="region" aria-labelledby="' +
          buttonId +
          '" class="faq-answer-grid">' +
          '<div class="faq-answer-inner">' +
          '<p class="faq-answer-text">' +
          escapeHtml(item.answer) +
          '</p>' +
          '</div>' +
          '</div>' +
          '</div>'
        );
      }).join('');
    }

    // ------------------------------------------------------------------
    // Quote Form Wizard (4 Steps)
    // ------------------------------------------------------------------
    function formatOptionLabel(field, rawValue) {
      if (!rawValue) return 'Not provided';
      if (field.type === 'select' && field.options) {
        for (var i = 0; i < field.options.length; i++) {
          if (field.options[i].value === rawValue) {
            return field.options[i].label;
          }
        }
      }
      return rawValue;
    }

    function renderQuoteProgress() {
      var list = document.getElementById('quote-progress-list');
      if (!list) return;

      var q = state.quote;
      list.innerHTML = QUOTE_STEPS.map(function (step) {
        var isCompleted = q.submissionResult !== null || q.currentStep > step.number;
        var isCurrent = q.submissionResult === null && q.currentStep === step.number;
        var circleClass = isCompleted
          ? 'is-completed'
          : isCurrent
            ? 'is-current'
            : '';
        var labelClass = isCurrent || isCompleted ? 'is-active' : '';
        return (
          '<li class="quote-progress__step">' +
          '<div class="quote-progress__circle ' +
          circleClass +
          '">' +
          (isCompleted ? ICONS.renderIcon('Check', 'icon-sm') : String(step.number)) +
          '</div>' +
          '<span class="quote-progress__label ' +
          labelClass +
          '">' +
          escapeHtml(step.label) +
          '</span>' +
          '</li>'
        );
      }).join('');
    }

    function renderQuoteForm() {
      renderQuoteProgress();
      var body = document.getElementById('quote-body');
      if (!body) return;

      var q = state.quote;
      var activeCategory = q.baseValues.insuranceType;
      var selectedCategoryInfo = DATA.CATEGORY_MAP[activeCategory];

      if (q.submissionResult) {
        var isDemo = q.submissionResult.mode === 'demo';
        body.innerHTML =
          '<div class="result-panel" role="status" aria-live="polite">' +
          '<div class="result-icon ' +
          (isDemo ? 'result-icon--demo' : 'result-icon--api') +
          '">' +
          ICONS.renderIcon(isDemo ? 'Info' : 'CheckCircle2', 'icon-2xl') +
          '</div>' +
          '<span class="result-badge ' +
          (isDemo ? 'result-badge--demo' : 'result-badge--api') +
          '">' +
          (isDemo ? 'Development / Demo Mode — Not Sent' : 'Enquiry Submitted') +
          '</span>' +
          '<h3 class="result-title">' +
          (isDemo
            ? 'Quotation Form Validated (Preview Mode)'
            : 'Thank You for Your Enquiry') +
          '</h3>' +
          '<p class="result-message result-message--lg">' +
          escapeHtml(q.submissionResult.message) +
          '</p>' +
          '<div class="result-meta-box">' +
          '<div class="result-meta-row">' +
          '<span class="result-meta-label">Reference ID:</span>' +
          '<span class="result-meta-value font-mono">' +
          escapeHtml(q.submissionResult.referenceId) +
          '</span>' +
          '</div>' +
          '<div class="result-meta-row">' +
          '<span class="result-meta-label">Insurance Category:</span>' +
          '<span class="result-meta-value">' +
          escapeHtml(selectedCategoryInfo.name) +
          '</span>' +
          '</div>' +
          '<div class="result-meta-row">' +
          '<span class="result-meta-label">Backend Delivery:</span>' +
          '<span class="result-meta-value">' +
          (q.submissionResult.deliveredToBackend
            ? 'Delivered to API'
            : 'Not delivered (Demo Mode)') +
          '</span>' +
          '</div>' +
          '</div>' +
          '<button type="button" id="quote-reset-btn" class="btn-navy result-reset-btn">' +
          '<span>Start Another Enquiry</span>' +
          '</button>' +
          '</div>';

        var resetBtn = document.getElementById('quote-reset-btn');
        if (resetBtn) {
          resetBtn.addEventListener('click', resetQuoteForm);
        }
        return;
      }

      var stepContentHtml = '';

      if (q.currentStep === 1) {
        stepContentHtml =
          '<div>' +
          '<div class="step-header step-header--spaced">' +
          '<div>' +
          '<h3 class="step-title">Step 1 – Select Insurance Type</h3>' +
          '<p class="step-subtitle">Choose the insurance category you would like assistance with.</p>' +
          '</div>' +
          '<span class="step-selected-badge">Selected: ' +
          escapeHtml(selectedCategoryInfo.name) +
          '</span>' +
          '</div>' +
          '<div class="quote-type-grid">' +
          DATA.INSURANCE_CATEGORIES.map(function (cat) {
            var isSelected = activeCategory === cat.id;
            return (
              '<button type="button" class="quote-type-btn' +
              (isSelected ? ' is-selected' : '') +
              '" data-quote-category="' +
              cat.id +
              '" aria-pressed="' +
              String(isSelected) +
              '">' +
              '<span class="quote-type-btn__icon">' +
              ICONS.renderIcon(cat.iconName, 'icon-md') +
              '</span>' +
              '<span class="quote-type-btn__label">' +
              escapeHtml(cat.shortLabel) +
              '</span>' +
              '</button>'
            );
          }).join('') +
          '</div>' +
          (q.baseErrors.insuranceType
            ? '<p class="form-error--lg" role="alert">' +
              escapeHtml(q.baseErrors.insuranceType) +
              '</p>'
            : '') +
          '</div>';
      } else if (q.currentStep === 2) {
        var b = q.baseValues;
        var err = q.baseErrors;
        stepContentHtml =
          '<div>' +
          '<h3 class="step-title">Step 2 – Customer Details</h3>' +
          '<p class="step-subtitle">Share your contact preferences so our brokerage team can reach you.</p>' +
          '<div class="form-grid-2">' +
          '<div>' +
          '<label for="quote-fullName" class="form-label">Full Name <span class="required-star">*</span></label>' +
          '<input id="quote-fullName" name="fullName" type="text" autocomplete="name" placeholder="Enter your full name" value="' +
          escapeHtml(b.fullName) +
          '" aria-invalid="' +
          String(Boolean(err.fullName)) +
          '" class="form-control" />' +
          (err.fullName
            ? '<p class="form-error" role="alert" data-quote-error="fullName">' +
              escapeHtml(err.fullName) +
              '</p>'
            : '<p class="form-error hidden" role="alert" data-quote-error="fullName"></p>') +
          '</div>' +
          '<div>' +
          '<label for="quote-email" class="form-label">Email Address <span class="required-star">*</span></label>' +
          '<input id="quote-email" name="email" type="email" autocomplete="email" placeholder="name@example.com" value="' +
          escapeHtml(b.email) +
          '" aria-invalid="' +
          String(Boolean(err.email)) +
          '" class="form-control" />' +
          (err.email
            ? '<p class="form-error" role="alert" data-quote-error="email">' +
              escapeHtml(err.email) +
              '</p>'
            : '<p class="form-error hidden" role="alert" data-quote-error="email"></p>') +
          '</div>' +
          '<div>' +
          '<label for="quote-mobileNumber" class="form-label">Mobile Number <span class="required-star">*</span></label>' +
          '<input id="quote-mobileNumber" name="mobileNumber" type="tel" autocomplete="tel" placeholder="+230 5XXX XXXX" value="' +
          escapeHtml(b.mobileNumber) +
          '" aria-invalid="' +
          String(Boolean(err.mobileNumber)) +
          '" class="form-control" />' +
          '<p class="form-helper">Mauritius format: e.g. +230 5123 4567 or 5123 4567</p>' +
          (err.mobileNumber
            ? '<p class="form-error" role="alert" data-quote-error="mobileNumber">' +
              escapeHtml(err.mobileNumber) +
              '</p>'
            : '<p class="form-error hidden" role="alert" data-quote-error="mobileNumber"></p>') +
          '</div>' +
          '<div>' +
          '<label for="quote-insuranceType" class="form-label">Insurance Type <span class="required-star">*</span></label>' +
          '<select id="quote-insuranceType" name="insuranceType" class="form-control">' +
          DATA.INSURANCE_CATEGORIES.map(function (cat) {
            return (
              '<option value="' +
              cat.id +
              '"' +
              (b.insuranceType === cat.id ? ' selected' : '') +
              '>' +
              escapeHtml(cat.name) +
              '</option>'
            );
          }).join('') +
          '</select>' +
          '</div>' +
          '<div class="col-span-2">' +
          '<span class="form-label">Preferred Contact Method <span class="required-star">*</span></span>' +
          '<div class="radio-group-grid">' +
          ['phone', 'email', 'whatsapp']
            .map(function (method) {
              var checked = b.preferredContactMethod === method;
              return (
                '<label class="radio-card' +
                (checked ? ' is-checked' : '') +
                '" data-radio-card="' +
                method +
                '">' +
                '<input type="radio" name="preferredContactMethod" value="' +
                method +
                '"' +
                (checked ? ' checked' : '') +
                ' class="radio-input" />' +
                '<span>' +
                escapeHtml(CONTACT_METHOD_LABELS[method]) +
                '</span>' +
                '</label>'
              );
            })
            .join('') +
          '</div>' +
          (err.preferredContactMethod
            ? '<p class="form-error" role="alert" data-quote-error="preferredContactMethod">' +
              escapeHtml(err.preferredContactMethod) +
              '</p>'
            : '') +
          '</div>' +
          '</div>' +
          '</div>';
      } else if (q.currentStep === 3) {
        var step3Fields = DATA.CATEGORY_DETAIL_FIELDS[activeCategory] || [];
        stepContentHtml =
          '<div>' +
          '<div class="step-header">' +
          '<div>' +
          '<h3 class="step-title">Step 3 – ' +
          escapeHtml(selectedCategoryInfo.name) +
          ' Details</h3>' +
          '<p class="step-subtitle">Provide key details to help our team prepare relevant coverage options.</p>' +
          '</div>' +
          '<span class="step-selected-badge step-selected-badge--tint">' +
          ICONS.renderIcon(selectedCategoryInfo.iconName, 'icon-sm icon-gold') +
          escapeHtml(selectedCategoryInfo.shortLabel) +
          '</span>' +
          '</div>' +
          '<div class="form-grid-2">' +
          step3Fields
            .map(function (field) {
              var fieldId = 'detail-' + activeCategory + '-' + field.name;
              var val = q.additionalDetails[field.name] || '';
              var errMsg = q.detailErrors[field.name] || '';
              var isFullWidth = field.type === 'textarea';
              var controlHtml = '';

              if (field.type === 'select') {
                controlHtml =
                  '<select id="' +
                  fieldId +
                  '" data-detail-field="' +
                  field.name +
                  '" aria-invalid="' +
                  String(Boolean(errMsg)) +
                  '" class="form-control">' +
                  '<option value="">Select an option</option>' +
                  (field.options || [])
                    .map(function (opt) {
                      return (
                        '<option value="' +
                        escapeHtml(opt.value) +
                        '"' +
                        (val === opt.value ? ' selected' : '') +
                        '>' +
                        escapeHtml(opt.label) +
                        '</option>'
                      );
                    })
                    .join('') +
                  '</select>';
              } else if (field.type === 'textarea') {
                controlHtml =
                  '<textarea id="' +
                  fieldId +
                  '" rows="3" data-detail-field="' +
                  field.name +
                  '" placeholder="' +
                  escapeHtml(field.placeholder || '') +
                  '" aria-invalid="' +
                  String(Boolean(errMsg)) +
                  '" class="form-control">' +
                  escapeHtml(val) +
                  '</textarea>';
              } else {
                controlHtml =
                  '<input id="' +
                  fieldId +
                  '" type="' +
                  escapeHtml(field.type) +
                  '" data-detail-field="' +
                  field.name +
                  '" value="' +
                  escapeHtml(val) +
                  '"' +
                  (field.min !== undefined ? ' min="' + field.min + '"' : '') +
                  (field.max !== undefined ? ' max="' + field.max + '"' : '') +
                  (field.placeholder
                    ? ' placeholder="' + escapeHtml(field.placeholder) + '"'
                    : '') +
                  ' aria-invalid="' +
                  String(Boolean(errMsg)) +
                  '" class="form-control" />';
              }

              return (
                '<div class="' +
                (isFullWidth ? 'col-span-2' : '') +
                '">' +
                '<label for="' +
                fieldId +
                '" class="form-label">' +
                escapeHtml(field.label) +
                (field.required ? ' <span class="required-star">*</span>' : '') +
                '</label>' +
                controlHtml +
                (field.helperText
                  ? '<p class="form-helper">' + escapeHtml(field.helperText) + '</p>'
                  : '') +
                '<p class="form-error' +
                (errMsg ? '' : ' hidden') +
                '" role="alert" data-detail-error="' +
                field.name +
                '">' +
                escapeHtml(errMsg) +
                '</p>' +
                '</div>'
              );
            })
            .join('') +
          '</div>' +
          '</div>';
      } else {
        var b4 = q.baseValues;
        var fields4 = DATA.CATEGORY_DETAIL_FIELDS[activeCategory] || [];
        stepContentHtml =
          '<div>' +
          '<h3 class="step-title">Step 4 – Confirm Your Enquiry Details</h3>' +
          '<p class="step-subtitle">Review your entered information below. You can edit any section before submitting.</p>' +
          '<div class="summary-stack">' +
          '<div class="summary-box">' +
          '<div class="summary-box__header">' +
          '<h4 class="summary-box__title">Insurance Category</h4>' +
          '<button type="button" class="summary-edit-btn" data-jump-step="1">' +
          ICONS.renderIcon('Edit3', 'icon-xs') +
          '<span>Edit</span>' +
          '</button>' +
          '</div>' +
          '<p class="summary-single-value">' +
          escapeHtml(selectedCategoryInfo.name) +
          '</p>' +
          '</div>' +
          '<div class="summary-box">' +
          '<div class="summary-box__header">' +
          '<h4 class="summary-box__title">Customer Details</h4>' +
          '<button type="button" class="summary-edit-btn" data-jump-step="2">' +
          ICONS.renderIcon('Edit3', 'icon-xs') +
          '<span>Edit</span>' +
          '</button>' +
          '</div>' +
          '<dl class="summary-dl">' +
          '<div><dt>Full Name</dt><dd>' +
          escapeHtml(b4.fullName) +
          '</dd></div>' +
          '<div><dt>Email Address</dt><dd>' +
          escapeHtml(b4.email) +
          '</dd></div>' +
          '<div><dt>Mobile Number</dt><dd>' +
          escapeHtml(b4.mobileNumber) +
          '</dd></div>' +
          '<div><dt>Preferred Contact Method</dt><dd>' +
          escapeHtml(CONTACT_METHOD_LABELS[b4.preferredContactMethod]) +
          '</dd></div>' +
          '</dl>' +
          '</div>' +
          '<div class="summary-box">' +
          '<div class="summary-box__header">' +
          '<h4 class="summary-box__title">' +
          escapeHtml(selectedCategoryInfo.shortLabel) +
          ' Details</h4>' +
          '<button type="button" class="summary-edit-btn" data-jump-step="3">' +
          ICONS.renderIcon('Edit3', 'icon-xs') +
          '<span>Edit</span>' +
          '</button>' +
          '</div>' +
          '<dl class="summary-dl">' +
          fields4
            .map(function (field) {
              return (
                '<div class="' +
                (field.type === 'textarea' ? 'col-span-2' : '') +
                '">' +
                '<dt>' +
                escapeHtml(field.label) +
                '</dt>' +
                '<dd>' +
                escapeHtml(formatOptionLabel(field, q.additionalDetails[field.name])) +
                '</dd>' +
                '</div>'
              );
            })
            .join('') +
          '</dl>' +
          '</div>' +
          '<div class="consent-wrap">' +
          '<label class="consent-label">' +
          '<input id="quote-privacyConsent" type="checkbox"' +
          (q.privacyConsent ? ' checked' : '') +
          ' class="consent-checkbox" />' +
          '<span>I consent to Novogarde processing the information provided above to review my insurance enquiry and contact me regarding suitable insurance options.</span>' +
          '</label>' +
          '<p id="quote-consent-error" class="form-error' +
          (q.consentError ? '' : ' hidden') +
          '" role="alert">' +
          escapeHtml(q.consentError) +
          '</p>' +
          '</div>' +
          '</div>' +
          '</div>';
      }

      var submitBtnHtml = '';
      if (q.currentStep < 4) {
        submitBtnHtml =
          '<button type="submit" class="btn-navy">' +
          '<span>Next</span>' +
          ICONS.renderIcon('ArrowRight', 'icon-sm') +
          '</button>';
      } else {
        submitBtnHtml =
          '<button type="submit" class="btn-submit-gold"' +
          (q.isSubmitting ? ' disabled' : '') +
          '>' +
          (q.isSubmitting
            ? ICONS.renderIcon('Loader2', 'icon-sm animate-spin') +
              '<span>Submitting...</span>'
            : ICONS.renderIcon('Send', 'icon-sm') + '<span>Submit Enquiry</span>') +
          '</button>';
      }

      body.innerHTML =
        '<form id="quote-form" novalidate>' +
        stepContentHtml +
        (q.submitError
          ? '<div class="alert-error" role="alert">' +
            ICONS.renderIcon('AlertCircle', 'icon-sm') +
            '<span>' +
            escapeHtml(q.submitError) +
            '</span>' +
            '</div>'
          : '') +
        '<div class="quote-actions">' +
        (q.currentStep > 1
          ? '<button type="button" id="quote-prev-btn" class="btn-prev"' +
            (q.isSubmitting ? ' disabled' : '') +
            '>' +
            ICONS.renderIcon('ArrowLeft', 'icon-sm') +
            '<span>Previous</span>' +
            '</button>'
          : '<div></div>') +
        submitBtnHtml +
        '</div>' +
        '</form>';

      bindQuoteFormEvents();
    }

    function updateStep2FieldError(fieldName) {
      var errors = VALIDATION.validateQuoteBaseFields(state.quote.baseValues);
      if (errors[fieldName]) {
        state.quote.baseErrors[fieldName] = errors[fieldName];
      } else {
        delete state.quote.baseErrors[fieldName];
      }
      var inputEl = document.getElementById('quote-' + fieldName);
      var errorEl = document.querySelector('[data-quote-error="' + fieldName + '"]');
      if (inputEl) {
        inputEl.setAttribute('aria-invalid', String(Boolean(state.quote.baseErrors[fieldName])));
      }
      if (errorEl) {
        errorEl.textContent = state.quote.baseErrors[fieldName] || '';
        errorEl.classList.toggle('hidden', !state.quote.baseErrors[fieldName]);
      }
    }

    function bindQuoteFormEvents() {
      var form = document.getElementById('quote-form');
      if (!form) return;

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (state.quote.currentStep === 4) {
          handleQuoteFinalSubmit();
        } else {
          handleQuoteNext();
        }
      });

      var prevBtn = document.getElementById('quote-prev-btn');
      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          state.quote.submitError = '';
          if (state.quote.currentStep > 1) {
            state.quote.currentStep -= 1;
            renderQuoteForm();
          }
        });
      }

      if (state.quote.currentStep === 1) {
        var typeBtns = form.querySelectorAll('[data-quote-category]');
        for (var i = 0; i < typeBtns.length; i++) {
          typeBtns[i].addEventListener('click', function () {
            var catId = this.getAttribute('data-quote-category');
            selectCategory(catId, false);
          });
        }
      }

      if (state.quote.currentStep === 2) {
        ['fullName', 'email', 'mobileNumber'].forEach(function (fieldName) {
          var inputEl = document.getElementById('quote-' + fieldName);
          if (!inputEl) return;
          inputEl.addEventListener('input', function () {
            state.quote.baseValues[fieldName] = inputEl.value;
            if (state.quote.touchedBase[fieldName]) {
              updateStep2FieldError(fieldName);
            }
          });
          inputEl.addEventListener('blur', function () {
            state.quote.touchedBase[fieldName] = true;
            state.quote.baseValues[fieldName] = inputEl.value;
            updateStep2FieldError(fieldName);
          });
        });

        var selectEl = document.getElementById('quote-insuranceType');
        if (selectEl) {
          selectEl.addEventListener('change', function () {
            selectCategory(selectEl.value, false);
          });
        }

        var radios = form.querySelectorAll('input[name="preferredContactMethod"]');
        for (var r = 0; r < radios.length; r++) {
          radios[r].addEventListener('change', function () {
            state.quote.baseValues.preferredContactMethod = this.value;
            var cards = form.querySelectorAll('[data-radio-card]');
            for (var c = 0; c < cards.length; c++) {
              cards[c].classList.toggle(
                'is-checked',
                cards[c].getAttribute('data-radio-card') === this.value
              );
            }
          });
        }
      }

      if (state.quote.currentStep === 3) {
        var detailInputs = form.querySelectorAll('[data-detail-field]');
        for (var d = 0; d < detailInputs.length; d++) {
          (function (el) {
            var fieldName = el.getAttribute('data-detail-field');
            var eventName = el.tagName === 'SELECT' ? 'change' : 'input';
            el.addEventListener(eventName, function () {
              state.quote.additionalDetails[fieldName] = el.value;
              if (state.quote.detailErrors[fieldName]) {
                delete state.quote.detailErrors[fieldName];
                el.setAttribute('aria-invalid', 'false');
                var errEl = form.querySelector('[data-detail-error="' + fieldName + '"]');
                if (errEl) {
                  errEl.textContent = '';
                  errEl.classList.add('hidden');
                }
              }
            });
          })(detailInputs[d]);
        }
      }

      if (state.quote.currentStep === 4) {
        var jumpBtns = form.querySelectorAll('[data-jump-step]');
        for (var j = 0; j < jumpBtns.length; j++) {
          jumpBtns[j].addEventListener('click', function () {
            state.quote.submitError = '';
            state.quote.currentStep = Number(this.getAttribute('data-jump-step'));
            renderQuoteForm();
          });
        }

        var consentCheckbox = document.getElementById('quote-privacyConsent');
        if (consentCheckbox) {
          consentCheckbox.addEventListener('change', function () {
            state.quote.privacyConsent = consentCheckbox.checked;
            if (consentCheckbox.checked) {
              state.quote.consentError = '';
              var errEl = document.getElementById('quote-consent-error');
              if (errEl) {
                errEl.textContent = '';
                errEl.classList.add('hidden');
              }
            }
          });
        }
      }
    }

    function handleQuoteNext() {
      state.quote.submitError = '';
      if (state.quote.currentStep === 1) {
        var errs1 = VALIDATION.validateQuoteBaseFields(state.quote.baseValues);
        if (errs1.insuranceType) {
          state.quote.baseErrors.insuranceType = errs1.insuranceType;
          renderQuoteForm();
          return;
        }
        state.quote.currentStep = 2;
        renderQuoteForm();
        return;
      }

      if (state.quote.currentStep === 2) {
        state.quote.touchedBase.fullName = true;
        state.quote.touchedBase.email = true;
        state.quote.touchedBase.mobileNumber = true;
        var errs2 = VALIDATION.validateQuoteBaseFields(state.quote.baseValues);
        state.quote.baseErrors = errs2;
        if (Object.keys(errs2).length > 0) {
          renderQuoteForm();
          return;
        }
        state.quote.currentStep = 3;
        renderQuoteForm();
        return;
      }

      if (state.quote.currentStep === 3) {
        var errs3 = VALIDATION.validateQuoteStep3(
          state.quote.baseValues.insuranceType,
          state.quote.additionalDetails,
          DATA.CATEGORY_DETAIL_FIELDS
        );
        state.quote.detailErrors = errs3;
        if (Object.keys(errs3).length > 0) {
          renderQuoteForm();
          return;
        }
        state.quote.currentStep = 4;
        renderQuoteForm();
      }
    }

    async function handleQuoteFinalSubmit() {
      if (state.quote.isSubmitting || state.quote.submissionResult) return;

      if (!state.quote.privacyConsent) {
        state.quote.consentError =
          'Please confirm your consent so we can review your enquiry';
        renderQuoteForm();
        return;
      }

      var baseErrors = VALIDATION.validateQuoteBaseFields(state.quote.baseValues);
      if (Object.keys(baseErrors).length > 0) {
        state.quote.baseErrors = baseErrors;
        state.quote.currentStep = 2;
        renderQuoteForm();
        return;
      }

      var step3Errors = VALIDATION.validateQuoteStep3(
        state.quote.baseValues.insuranceType,
        state.quote.additionalDetails,
        DATA.CATEGORY_DETAIL_FIELDS
      );
      if (Object.keys(step3Errors).length > 0) {
        state.quote.detailErrors = step3Errors;
        state.quote.currentStep = 3;
        renderQuoteForm();
        return;
      }

      state.quote.consentError = '';
      state.quote.submitError = '';
      state.quote.isSubmitting = true;
      renderQuoteForm();

      try {
        var cleanDetails = {};
        var detailKeys = Object.keys(state.quote.additionalDetails);
        for (var i = 0; i < detailKeys.length; i++) {
          var k = detailKeys[i];
          var trimmed = String(state.quote.additionalDetails[k] || '').trim();
          if (trimmed.length > 0) {
            cleanDetails[k] = trimmed;
          }
        }

        var b = state.quote.baseValues;
        var result = await SERVICE.submitQuoteEnquiry({
          insuranceType: b.insuranceType,
          fullName: b.fullName.trim(),
          email: b.email.trim(),
          mobileNumber: b.mobileNumber.trim(),
          preferredContactMethod: b.preferredContactMethod,
          additionalDetails: cleanDetails,
          privacyConsent: true,
          submittedAt: new Date().toISOString(),
          source: 'homepage-quote-form',
        });

        state.quote.submissionResult = result;
      } catch (err) {
        state.quote.submitError =
          err instanceof Error
            ? err.message
            : 'Failed to submit enquiry. Please check your connection and try again.';
      } finally {
        state.quote.isSubmitting = false;
        renderQuoteForm();
      }
    }

    function resetQuoteForm() {
      var activeCategory = state.quote.baseValues.insuranceType;
      state.quote.currentStep = 1;
      state.quote.baseValues = {
        insuranceType: activeCategory,
        fullName: '',
        email: '',
        mobileNumber: '',
        preferredContactMethod: 'phone',
      };
      state.quote.touchedBase = {};
      state.quote.baseErrors = {};
      state.quote.additionalDetails = {};
      state.quote.detailErrors = {};
      state.quote.privacyConsent = false;
      state.quote.consentError = '';
      state.quote.submitError = '';
      state.quote.submissionResult = null;
      renderQuoteForm();
    }

    // ------------------------------------------------------------------
    // Contact Form
    // ------------------------------------------------------------------
    function renderContactForm() {
      var card = document.getElementById('contact-form-card');
      if (!card) return;

      var c = state.contact;

      if (c.submissionResult) {
        var isDemo = c.submissionResult.mode === 'demo';
        card.innerHTML =
          '<div class="result-panel result-panel--contact" role="status" aria-live="polite">' +
          '<div class="result-icon result-icon--sm ' +
          (isDemo ? 'result-icon--demo' : 'result-icon--api') +
          '">' +
          ICONS.renderIcon(isDemo ? 'Info' : 'CheckCircle2', 'icon-xl') +
          '</div>' +
          '<span class="result-badge ' +
          (isDemo ? 'result-badge--demo' : 'result-badge--api') +
          '">' +
          (isDemo ? 'Development / Demo Mode — Not Sent' : 'Message Received') +
          '</span>' +
          '<h3 class="result-title result-title--sm">' +
          (isDemo
            ? 'Contact Form Validated (Preview Mode)'
            : 'Thank You for Contacting Novogarde') +
          '</h3>' +
          '<p class="result-message">' +
          escapeHtml(c.submissionResult.message) +
          '</p>' +
          '<p class="result-ref-inline">Reference: ' +
          escapeHtml(c.submissionResult.referenceId) +
          '</p>' +
          '<button type="button" id="contact-reset-btn" class="btn-navy result-reset-btn--contact">' +
          'Send Another Message' +
          '</button>' +
          '</div>';

        var resetBtn = document.getElementById('contact-reset-btn');
        if (resetBtn) {
          resetBtn.addEventListener('click', resetContactForm);
        }
        return;
      }

      var v = c.values;
      var e = c.errors;

      card.innerHTML =
        '<form id="contact-form" class="contact-form-stack" novalidate>' +
        '<div>' +
        '<h3 class="contact-form__title">Send Us an Enquiry</h3>' +
        '<p class="contact-form__note">Fields marked with <span class="required-star">*</span> are required.</p>' +
        '</div>' +
        '<div class="form-grid-compact">' +
        '<div>' +
        '<label for="contact-name" class="form-label">Name <span class="required-star">*</span></label>' +
        '<input id="contact-name" name="name" type="text" autocomplete="name" placeholder="Your full name" value="' +
        escapeHtml(v.name) +
        '" aria-invalid="' +
        String(Boolean(e.name)) +
        '" class="form-control" />' +
        '<p class="form-error' +
        (e.name ? '' : ' hidden') +
        '" role="alert" data-contact-error="name">' +
        escapeHtml(e.name || '') +
        '</p>' +
        '</div>' +
        '<div>' +
        '<label for="contact-email" class="form-label">Email <span class="required-star">*</span></label>' +
        '<input id="contact-email" name="email" type="email" autocomplete="email" placeholder="name@example.com" value="' +
        escapeHtml(v.email) +
        '" aria-invalid="' +
        String(Boolean(e.email)) +
        '" class="form-control" />' +
        '<p class="form-error' +
        (e.email ? '' : ' hidden') +
        '" role="alert" data-contact-error="email">' +
        escapeHtml(e.email || '') +
        '</p>' +
        '</div>' +
        '<div>' +
        '<label for="contact-phone" class="form-label">Phone <span class="required-star">*</span></label>' +
        '<input id="contact-phone" name="phone" type="tel" autocomplete="tel" placeholder="+230 5XXX XXXX" value="' +
        escapeHtml(v.phone) +
        '" aria-invalid="' +
        String(Boolean(e.phone)) +
        '" class="form-control" />' +
        '<p class="form-error' +
        (e.phone ? '' : ' hidden') +
        '" role="alert" data-contact-error="phone">' +
        escapeHtml(e.phone || '') +
        '</p>' +
        '</div>' +
        '<div>' +
        '<label for="contact-subject" class="form-label">Subject <span class="required-star">*</span></label>' +
        '<input id="contact-subject" name="subject" type="text" placeholder="How can we assist you?" value="' +
        escapeHtml(v.subject) +
        '" aria-invalid="' +
        String(Boolean(e.subject)) +
        '" class="form-control" />' +
        '<p class="form-error' +
        (e.subject ? '' : ' hidden') +
        '" role="alert" data-contact-error="subject">' +
        escapeHtml(e.subject || '') +
        '</p>' +
        '</div>' +
        '</div>' +
        '<div>' +
        '<label for="contact-message" class="form-label">Message <span class="required-star">*</span></label>' +
        '<textarea id="contact-message" name="message" rows="4" placeholder="Tell us about your insurance question or enquiry..." aria-invalid="' +
        String(Boolean(e.message)) +
        '" class="form-control">' +
        escapeHtml(v.message) +
        '</textarea>' +
        '<p class="form-error' +
        (e.message ? '' : ' hidden') +
        '" role="alert" data-contact-error="message">' +
        escapeHtml(e.message || '') +
        '</p>' +
        '</div>' +
        '<div>' +
        '<label class="consent-label">' +
        '<input id="contact-privacyConsent" type="checkbox"' +
        (v.privacyConsent ? ' checked' : '') +
        ' class="consent-checkbox" />' +
        '<span>I agree to Novogarde using my contact information to respond to this enquiry.</span>' +
        '</label>' +
        '<p class="form-error' +
        (e.privacyConsent ? '' : ' hidden') +
        '" role="alert" data-contact-error="privacyConsent">' +
        escapeHtml(e.privacyConsent || '') +
        '</p>' +
        '</div>' +
        (c.submitError
          ? '<div class="alert-error alert-error--compact" role="alert">' +
            ICONS.renderIcon('AlertCircle', 'icon-sm') +
            '<span>' +
            escapeHtml(c.submitError) +
            '</span>' +
            '</div>'
          : '') +
        '<button type="submit" class="btn-contact-submit"' +
        (c.isSubmitting ? ' disabled' : '') +
        '>' +
        (c.isSubmitting
          ? ICONS.renderIcon('Loader2', 'icon-sm animate-spin') +
            '<span>Sending...</span>'
          : ICONS.renderIcon('Send', 'icon-sm') + '<span>Send Message</span>') +
        '</button>' +
        '</form>';

      bindContactFormEvents();
    }

    function updateContactFieldError(fieldName) {
      var errs = VALIDATION.validateContactForm(state.contact.values);
      if (errs[fieldName]) {
        state.contact.errors[fieldName] = errs[fieldName];
      } else {
        delete state.contact.errors[fieldName];
      }
      var inputEl = document.getElementById('contact-' + fieldName);
      var errorEl = document.querySelector('[data-contact-error="' + fieldName + '"]');
      if (inputEl && fieldName !== 'privacyConsent') {
        inputEl.setAttribute('aria-invalid', String(Boolean(state.contact.errors[fieldName])));
      }
      if (errorEl) {
        errorEl.textContent = state.contact.errors[fieldName] || '';
        errorEl.classList.toggle('hidden', !state.contact.errors[fieldName]);
      }
    }

    function bindContactFormEvents() {
      var form = document.getElementById('contact-form');
      if (!form) return;

      ['name', 'email', 'phone', 'subject', 'message'].forEach(function (fieldName) {
        var el = document.getElementById('contact-' + fieldName);
        if (!el) return;
        el.addEventListener('input', function () {
          state.contact.values[fieldName] = el.value;
          if (state.contact.touched[fieldName]) {
            updateContactFieldError(fieldName);
          }
        });
        el.addEventListener('blur', function () {
          state.contact.touched[fieldName] = true;
          state.contact.values[fieldName] = el.value;
          updateContactFieldError(fieldName);
        });
      });

      var consentEl = document.getElementById('contact-privacyConsent');
      if (consentEl) {
        consentEl.addEventListener('change', function () {
          state.contact.values.privacyConsent = consentEl.checked;
          state.contact.touched.privacyConsent = true;
          updateContactFieldError('privacyConsent');
        });
      }

      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        if (state.contact.isSubmitting || state.contact.submissionResult) return;

        ['name', 'email', 'phone', 'subject', 'message', 'privacyConsent'].forEach(
          function (fieldName) {
            state.contact.touched[fieldName] = true;
          }
        );

        var errs = VALIDATION.validateContactForm(state.contact.values);
        state.contact.errors = errs;
        if (Object.keys(errs).length > 0) {
          renderContactForm();
          return;
        }

        state.contact.submitError = '';
        state.contact.isSubmitting = true;
        renderContactForm();

        try {
          var v = state.contact.values;
          var result = await SERVICE.submitContactEnquiry({
            name: v.name.trim(),
            email: v.email.trim(),
            phone: v.phone.trim(),
            subject: v.subject.trim(),
            message: v.message.trim(),
            privacyConsent: true,
            submittedAt: new Date().toISOString(),
            source: 'homepage-contact-form',
          });
          state.contact.submissionResult = result;
        } catch (err) {
          state.contact.submitError =
            err instanceof Error
              ? err.message
              : 'Unable to send your message right now. Please try again.';
        } finally {
          state.contact.isSubmitting = false;
          renderContactForm();
        }
      });
    }

    function resetContactForm() {
      state.contact.values = {
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        privacyConsent: false,
      };
      state.contact.touched = {};
      state.contact.errors = {};
      state.contact.submitError = '';
      state.contact.submissionResult = null;
      renderContactForm();
    }

    // ------------------------------------------------------------------
    // Global Event Delegation for Dynamic Sections
    // ------------------------------------------------------------------
    document.addEventListener('click', function (e) {
      var scrollTrigger = e.target.closest('[data-scroll-target]');
      if (scrollTrigger) {
        if (scrollTrigger.tagName === 'A') e.preventDefault();
        scrollToTarget(scrollTrigger.getAttribute('data-scroll-target'));
        return;
      }

      var navCatTrigger = e.target.closest('[data-select-category]');
      if (navCatTrigger) {
        selectCategory(navCatTrigger.getAttribute('data-select-category'), true);
        return;
      }

      var cardCatTrigger = e.target.closest('[data-card-category]');
      if (cardCatTrigger) {
        selectCategory(cardCatTrigger.getAttribute('data-card-category'), true);
        return;
      }

      var faqToggle = e.target.closest('[data-faq-toggle]');
      if (faqToggle) {
        var faqId = faqToggle.getAttribute('data-faq-toggle');
        state.openFaqId = state.openFaqId === faqId ? null : faqId;
        renderFAQ();
        return;
      }

      var dotTrigger = e.target.closest('[data-testimonial-dot]');
      if (dotTrigger) {
        state.testimonialIndex = Number(dotTrigger.getAttribute('data-testimonial-dot'));
        renderTestimonials();
        return;
      }

      var socialBtn = e.target.closest('[data-social-key]');
      if (socialBtn) {
        var key = socialBtn.getAttribute('data-social-key');
        var url = SITE_CONFIG.social[key];
        if (url) {
          global.open(url, '_blank', 'noopener,noreferrer');
          return;
        }
        var labelMap = {
          linkedin: 'LinkedIn',
          facebook: 'Facebook',
          instagram: 'Instagram',
        };
        var label = labelMap[key] || 'Social';
        openPlaceholderModal(
          label + ' Profile',
          "Novogarde's official " +
            label +
            ' link is configurable via js/config.js and will be connected once social handles are finalised.',
          'Configurable Link'
        );
        return;
      }

      var placeholderBtn = e.target.closest('[data-placeholder-modal]');
      if (placeholderBtn) {
        var type = placeholderBtn.getAttribute('data-placeholder-modal');
        setMobileMenuOpen(false);
        if (type === 'login') {
          openPlaceholderModal(
            'Client Portal Login',
            'The Novogarde Client Portal is scheduled for a future phase. Once enabled, policyholders will be able to sign in here to review enquiries, policy documents, and renewal updates.',
            'Future Phase'
          );
        } else if (type === 'privacy') {
          openPlaceholderModal(
            'Privacy Policy',
            'The full Novogarde Privacy Policy page will be published in an upcoming phase. Enquiry details entered on this site are processed strictly for handling your insurance request.',
            'Policy Placeholder'
          );
        } else if (type === 'terms') {
          openPlaceholderModal(
            'Terms and Conditions',
            'The full Novogarde Terms and Conditions page will be published in an upcoming phase alongside regulatory disclosures.',
            'Terms Placeholder'
          );
        }
      }
    });

    // ------------------------------------------------------------------
    // Initial Render & Async Partner Load
    // ------------------------------------------------------------------
    hydrateStaticConfig();
    renderSocialContainers();
    populateNavCategories();
    renderCategoriesSection();
    renderQuoteForm();
    renderWhySection();
    renderHowItWorksSection();
    renderPartners();
    renderTestimonials();
    renderFAQ();
    renderContactForm();
    renderFooterCategories();
    updateActiveNav();

    SERVICE.getInsurancePartners().then(function (items) {
      state.partners = items;
      renderPartners();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
