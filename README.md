# Novogarde – Insurance Broker Mauritius

Modern, responsive React + TypeScript + Vite + Tailwind CSS homepage for **Novogarde Insurance Broker** targeting the Mauritius insurance market.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite**
- **Tailwind CSS v4**
- **Lucide React** icons
- **React Router** (prepared for multi-page expansion)
- **React Hook Form** + **Zod** validation

## Project Structure

```text
novogarde/
├── public/
│   ├── assets/
│   │   └── novogarde-logo.png
│   ├── images/
│   │   └── insurance-hero.png
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── CategoryIcon.tsx
│   │   ├── ContactSection.tsx
│   │   ├── CTABanner.tsx
│   │   ├── FAQ.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── InsuranceCategories.tsx
│   │   ├── Partners.tsx
│   │   ├── PlaceholderModal.tsx
│   │   ├── QuoteForm.tsx
│   │   ├── Testimonials.tsx
│   │   └── WhyNovogarde.tsx
│   ├── config/
│   │   └── site.ts
│   ├── data/
│   │   ├── faq.ts
│   │   ├── insurance.ts
│   │   └── quoteFields.ts
│   ├── hooks/
│   │   └── useActiveSection.ts
│   ├── pages/
│   │   └── Home.tsx
│   ├── services/
│   │   └── enquiryService.ts
│   ├── types/
│   │   └── insurance.ts
│   ├── utils/
│   │   └── validation.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── index.html
├── package.json
└── README.md
```

## Setup & Development

1. Install dependencies:

   ```bash
   npm install
   ```

2. Configure environment variables (optional during local preview):

   ```bash
   cp .env.example .env
   ```

   Edit `.env` to provide `VITE_API_BASE_URL`, verified contact placeholders (`VITE_CONTACT_PHONE`, `VITE_CONTACT_EMAIL`, `VITE_CONTACT_ADDRESS`, `VITE_BUSINESS_HOURS`), and social links.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Run typechecking and production build:

   ```bash
   npm run build
   ```

5. Preview the production build locally:

   ```bash
   npm run preview
   ```

## Backend Integration Notes

- `src/services/enquiryService.ts` exposes `submitQuoteEnquiry()`, `submitContactEnquiry()`, `getInsuranceCategories()`, and `getInsurancePartners()`.
- When `VITE_API_BASE_URL` is configured, enquiries are sent as JSON `POST` requests to `${VITE_API_BASE_URL}/enquiries/quote` and `${VITE_API_BASE_URL}/enquiries/contact`.
- When `VITE_API_BASE_URL` is unset, forms operate in an explicitly labelled **Development / Demo Mode** that validates inputs locally without claiming transmission to Novogarde.
- No customer form inputs are stored in `localStorage`, and no API keys or secrets are embedded in frontend code.
