(function (global) {
  'use strict';

  var Novogarde = (global.Novogarde = global.Novogarde || {});

  var VALID_CATEGORIES = [
    'motor',
    'health',
    'home',
    'travel',
    'life',
    'business',
    'marine',
    'personal-accident',
  ];

  var VALID_CONTACT_METHODS = ['phone', 'email', 'whatsapp'];

  var EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /**
   * Validates Mauritius phone numbers:
   * - Optional +230 or 00230 prefix (with optional spaces/hyphens)
   * - 8-digit mobile starting with 5 (e.g. 5123 4567)
   * - Or 7-digit landline starting with 2, 4, 6, or 8 (e.g. 212 3456)
   */
  function isValidMauritiusPhone(rawValue) {
    var cleaned = String(rawValue || '').replace(/[\s\-().]/g, '');
    var withoutPrefix = cleaned.replace(/^(?:\+230|00230|230)/, '');
    return /^(?:5\d{7}|[2468]\d{6})$/.test(withoutPrefix);
  }

  function validateMauritiusPhone(rawValue) {
    var value = String(rawValue || '').trim();
    if (!value) return 'Phone number is required';
    if (!isValidMauritiusPhone(value)) {
      return 'Enter a valid Mauritius number (e.g. +230 5123 4567 or 5123 4567)';
    }
    return '';
  }

  function validateEmail(rawValue) {
    var value = String(rawValue || '').trim();
    if (!EMAIL_REGEX.test(value)) {
      return 'Please enter a valid email address';
    }
    return '';
  }

  function validateQuoteBaseFields(values) {
    var errors = {};

    if (VALID_CATEGORIES.indexOf(values.insuranceType) === -1) {
      errors.insuranceType = 'Please select a valid insurance category';
    }

    var fullName = String(values.fullName || '').trim();
    if (fullName.length < 2) {
      errors.fullName = 'Please enter your full name (at least 2 characters)';
    } else if (fullName.length > 120) {
      errors.fullName = 'Full name must be under 120 characters';
    }

    var emailError = validateEmail(values.email);
    if (emailError) {
      errors.email = emailError;
    }

    var phoneError = validateMauritiusPhone(values.mobileNumber);
    if (phoneError) {
      errors.mobileNumber = phoneError;
    }

    if (VALID_CONTACT_METHODS.indexOf(values.preferredContactMethod) === -1) {
      errors.preferredContactMethod = 'Please select a preferred contact method';
    }

    return errors;
  }

  function validateQuoteStep3(categoryId, additionalDetails, fieldsConfig) {
    var fields = fieldsConfig[categoryId] || [];
    var errors = {};

    for (var i = 0; i < fields.length; i++) {
      var field = fields[i];
      var value = String((additionalDetails && additionalDetails[field.name]) || '').trim();

      if (field.required && !value) {
        errors[field.name] = field.label + ' is required';
        continue;
      }

      if (value && field.type === 'number') {
        var num = Number(value);
        if (Number.isNaN(num)) {
          errors[field.name] = field.label + ' must be a valid number';
        } else if (field.min !== undefined && num < field.min) {
          errors[field.name] = field.label + ' must be at least ' + field.min;
        } else if (field.max !== undefined && num > field.max) {
          errors[field.name] = field.label + ' must be at most ' + field.max;
        }
      }
    }

    if (
      categoryId === 'travel' &&
      additionalDetails.departureDate &&
      additionalDetails.returnDate &&
      additionalDetails.returnDate < additionalDetails.departureDate
    ) {
      errors.returnDate = 'Return date must be on or after the departure date';
    }

    return errors;
  }

  function validateContactForm(values) {
    var errors = {};

    var name = String(values.name || '').trim();
    if (name.length < 2) {
      errors.name = 'Please enter your name (at least 2 characters)';
    } else if (name.length > 120) {
      errors.name = 'Name must be under 120 characters';
    }

    var emailError = validateEmail(values.email);
    if (emailError) {
      errors.email = emailError;
    }

    var phoneError = validateMauritiusPhone(values.phone);
    if (phoneError) {
      errors.phone = phoneError;
    }

    var subject = String(values.subject || '').trim();
    if (subject.length < 3) {
      errors.subject = 'Please enter a subject (at least 3 characters)';
    } else if (subject.length > 150) {
      errors.subject = 'Subject must be under 150 characters';
    }

    var message = String(values.message || '').trim();
    if (message.length < 10) {
      errors.message = 'Please enter a brief message (at least 10 characters)';
    } else if (message.length > 2000) {
      errors.message = 'Message must be under 2000 characters';
    }

    if (values.privacyConsent !== true) {
      errors.privacyConsent = 'Please confirm your consent to process your enquiry';
    }

    return errors;
  }

  Novogarde.VALIDATION = {
    isValidMauritiusPhone: isValidMauritiusPhone,
    validateQuoteBaseFields: validateQuoteBaseFields,
    validateQuoteStep3: validateQuoteStep3,
    validateContactForm: validateContactForm,
  };
})(window);
