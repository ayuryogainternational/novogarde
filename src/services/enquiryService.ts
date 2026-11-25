import { SITE_CONFIG } from '../config/site';
import {
  INSURANCE_CATEGORIES,
  INSURANCE_PARTNER_PLACEHOLDERS,
} from '../data/insurance';
import type {
  ContactEnquiryPayload,
  InsuranceCategory,
  InsurancePartner,
  QuoteEnquiryPayload,
  SubmissionResult,
} from '../types/insurance';

const REQUEST_TIMEOUT_MS = 15000;

function generateReferenceId(prefix: string): string {
  const randomPart = Math.random().toString(36).slice(2, 7).toUpperCase();
  const timePart = Date.now().toString(36).slice(-4).toUpperCase();
  return `${prefix}-${timePart}${randomPart}`;
}

async function postEnquiry<T>(
  endpointPath: string,
  payload: T,
  referencePrefix: string
): Promise<SubmissionResult> {
  const baseUrl = SITE_CONFIG.apiBaseUrl.replace(/\/+$/, '');

  if (!baseUrl) {
    // Explicit development/demo mode: never pretend data was delivered to Novogarde.
    await new Promise((resolve) => setTimeout(resolve, 450));
    return {
      mode: 'demo',
      referenceId: generateReferenceId(`DEMO-${referencePrefix}`),
      deliveredToBackend: false,
      message:
        'Development / Demo Mode: No backend API (VITE_API_BASE_URL) is configured. Your enquiry passed client-side validation for preview purposes and was NOT transmitted to Novogarde.',
    };
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${baseUrl}${endpointPath}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (!response.ok) {
      let errorDetail = `Server responded with status ${response.status}`;
      try {
        const errorJson = (await response.json()) as { message?: string };
        if (errorJson?.message) {
          errorDetail = errorJson.message;
        }
      } catch {
        // Ignore JSON parse errors on non-JSON error responses
      }
      throw new Error(errorDetail);
    }

    const data = (await response.json().catch(() => ({}))) as {
      referenceId?: string;
      message?: string;
    };

    return {
      mode: 'api',
      referenceId: data.referenceId || generateReferenceId(referencePrefix),
      deliveredToBackend: true,
      message:
        data.message ||
        'Thank you. Your enquiry has been received by Novogarde and a broker adviser will follow up with you.',
    };
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error('The request timed out. Please try again shortly.');
    }
    throw err instanceof Error
      ? err
      : new Error('Unable to submit your enquiry right now. Please try again.');
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export async function submitQuoteEnquiry(
  payload: QuoteEnquiryPayload
): Promise<SubmissionResult> {
  return postEnquiry('/enquiries/quote', payload, 'NVQ');
}

export async function submitContactEnquiry(
  payload: ContactEnquiryPayload
): Promise<SubmissionResult> {
  return postEnquiry('/enquiries/contact', payload, 'NVC');
}

export async function getInsuranceCategories(): Promise<InsuranceCategory[]> {
  const baseUrl = SITE_CONFIG.apiBaseUrl.replace(/\/+$/, '');
  if (!baseUrl) {
    return INSURANCE_CATEGORIES;
  }

  try {
    const response = await fetch(`${baseUrl}/insurance/categories`, {
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) {
      return INSURANCE_CATEGORIES;
    }
    const data = (await response.json()) as InsuranceCategory[];
    return Array.isArray(data) && data.length > 0 ? data : INSURANCE_CATEGORIES;
  } catch {
    return INSURANCE_CATEGORIES;
  }
}

export async function getInsurancePartners(): Promise<InsurancePartner[]> {
  const baseUrl = SITE_CONFIG.apiBaseUrl.replace(/\/+$/, '');
  if (!baseUrl) {
    return INSURANCE_PARTNER_PLACEHOLDERS;
  }

  try {
    const response = await fetch(`${baseUrl}/insurance/partners`, {
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) {
      return INSURANCE_PARTNER_PLACEHOLDERS;
    }
    const data = (await response.json()) as InsurancePartner[];
    return Array.isArray(data) && data.length > 0
      ? data
      : INSURANCE_PARTNER_PLACEHOLDERS;
  } catch {
    return INSURANCE_PARTNER_PLACEHOLDERS;
  }
}
