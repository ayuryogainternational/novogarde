# Novogarde – Insurance Broker Mauritius

Responsive **HTML5**, **CSS3**, and **Vanilla JavaScript** homepage for **Novogarde Insurance Broker** targeting the Mauritius insurance market.

## Tech Stack

- **HTML5** (semantic landmarks, accessible forms, ARIA attributes)
- **CSS3** (custom properties, CSS Grid, Flexbox, responsive media queries, transitions)
- **Vanilla JavaScript (ES5/ES6+)** (zero build step, zero runtime dependencies)
- **Inline SVG Icons** (crisp vector icons with zero external icon library overhead)

## Project Structure

```text
novogarde/
├── assets/
│   ├── insurance-hero.png
│   ├── novogarde-footer-logo.png
│   └── novogarde-logo.png
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   ├── config.js
│   ├── data.js
│   ├── enquiryService.js
│   ├── icons.js
│   └── validation.js
├── index.html
├── robots.txt
├── sitemap.xml
└── README.md
```

## Local Preview

Because the site uses pure HTML5, CSS3, and JavaScript with no build step, you can preview it directly by opening `index.html` in a browser or serving the folder with any static HTTP server:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080/`.

## Configuration & Backend Integration

- Edit `js/config.js` (or define `window.NOVOGARDE_OVERRIDES` before scripts load) to set `apiBaseUrl`, contact details (`phone`, `email`, `address`, `businessHours`, `whatsappNumber`), and social media URLs.
- `js/enquiryService.js` exposes `submitQuoteEnquiry()`, `submitContactEnquiry()`, and `getInsurancePartners()` on `window.Novogarde.SERVICE`.
- When `apiBaseUrl` is configured, enquiries are sent as JSON `POST` requests to `${apiBaseUrl}/enquiries/quote` and `${apiBaseUrl}/enquiries/contact`.
- When `apiBaseUrl` is unset, forms operate in an explicitly labelled **Development / Demo Mode** that validates inputs locally without claiming transmission to Novogarde.
- No customer form inputs are stored in `localStorage`, and no API keys or secrets are embedded in frontend code.
