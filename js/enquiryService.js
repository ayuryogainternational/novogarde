(function (global) {
  'use strict';

  var Novogarde = (global.Novogarde = global.Novogarde || {});

  var REQUEST_TIMEOUT_MS = 15000;

  function generateReferenceId(prefix) {
    var randomPart = Math.random().toString(36).slice(2, 7).toUpperCase();
    var timePart = Date.now().toString(36).slice(-4).toUpperCase();
    return prefix + '-' + timePart + randomPart;
  }

  function getBaseUrl() {
    return (Novogarde.SITE_CONFIG.apiBaseUrl || '').replace(/\/+$/, '');
  }

  async function postEnquiry(endpointPath, payload, referencePrefix) {
    var baseUrl = getBaseUrl();

    if (!baseUrl) {
      await new Promise(function (resolve) {
        global.setTimeout(resolve, 450);
      });
      return {
        mode: 'demo',
        referenceId: generateReferenceId('DEMO-' + referencePrefix),
        deliveredToBackend: false,
        message:
          'Development / Demo Mode: No backend API (apiBaseUrl) is configured. Your enquiry passed client-side validation for preview purposes and was NOT transmitted to Novogarde.',
      };
    }

    var controller = new AbortController();
    var timeoutId = global.setTimeout(function () {
      controller.abort();
    }, REQUEST_TIMEOUT_MS);

    try {
      var response = await fetch(baseUrl + endpointPath, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      if (!response.ok) {
        var errorDetail = 'Server responded with status ' + response.status;
        try {
          var errorJson = await response.json();
          if (errorJson && errorJson.message) {
            errorDetail = errorJson.message;
          }
        } catch (_err) {
          // Ignore non-JSON error body
        }
        throw new Error(errorDetail);
      }

      var data = await response.json().catch(function () {
        return {};
      });

      return {
        mode: 'api',
        referenceId: data.referenceId || generateReferenceId(referencePrefix),
        deliveredToBackend: true,
        message:
          data.message ||
          'Thank you. Your enquiry has been received by Novogarde and a broker adviser will follow up with you.',
      };
    } catch (err) {
      if (err && err.name === 'AbortError') {
        throw new Error('The request timed out. Please try again shortly.');
      }
      if (err instanceof Error) {
        throw err;
      }
      throw new Error('Unable to submit your enquiry right now. Please try again.');
    } finally {
      global.clearTimeout(timeoutId);
    }
  }

  async function submitQuoteEnquiry(payload) {
    return postEnquiry('/enquiries/quote', payload, 'NVQ');
  }

  async function submitContactEnquiry(payload) {
    return postEnquiry('/enquiries/contact', payload, 'NVC');
  }

  async function getInsurancePartners() {
    var fallback = Novogarde.DATA.INSURANCE_PARTNER_PLACEHOLDERS;
    var baseUrl = getBaseUrl();
    if (!baseUrl) {
      return fallback;
    }

    try {
      var response = await fetch(baseUrl + '/insurance/partners', {
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) {
        return fallback;
      }
      var data = await response.json();
      return Array.isArray(data) && data.length > 0 ? data : fallback;
    } catch (_err) {
      return fallback;
    }
  }

  Novogarde.SERVICE = {
    submitQuoteEnquiry: submitQuoteEnquiry,
    submitContactEnquiry: submitContactEnquiry,
    getInsurancePartners: getInsurancePartners,
  };
})(window);
