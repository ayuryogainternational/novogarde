import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { MAIN_NAV_ITEMS, SITE_CONFIG } from '../config/site';
import { INSURANCE_CATEGORIES } from '../data/insurance';
import type { InsuranceCategoryId } from '../types/insurance';
import { SocialLinks } from './SocialIcons';

interface FooterProps {
  onSelectCategory: (categoryId: InsuranceCategoryId) => void;
  onOpenPlaceholder: (title: string, description: string, badge?: string) => void;
}

export function Footer({ onSelectCategory, onOpenPlaceholder }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const scrollToTarget = (selector: string) => {
    if (selector === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-[#041D40] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget('#top');
              }}
              className="inline-flex items-center py-1"
              aria-label="Novogarde Insurance Broker Home"
            >
              <img
                src={SITE_CONFIG.footerLogoPath}
                alt="Novogarde Insurance Broker"
                className="h-11 w-auto object-contain"
              />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Novogarde is an insurance brokerage focused on helping individuals,
              families, and businesses in Mauritius explore suitable protection
              options with personalised guidance.
            </p>
            <div className="mt-5">
              <SocialLinks
                onOpenPlaceholder={onOpenPlaceholder}
                variant="footer"
              />
            </div>
          </div>

          {/* Insurance Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">
              Insurance Solutions
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {INSURANCE_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category.id)}
                    className="text-left text-slate-300 transition-colors hover:text-[#DDA52F]"
                  >
                    {category.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {MAIN_NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.target}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToTarget(item.target);
                    }}
                    className="text-slate-300 transition-colors hover:text-[#DDA52F]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#faq"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget('#faq');
                  }}
                  className="text-slate-300 transition-colors hover:text-[#DDA52F]"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#quote"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget('#quote');
                  }}
                  className="font-semibold text-[#DDA52F] transition-colors hover:underline"
                >
                  Get a Quote
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#DDA52F]"
                  aria-hidden="true"
                />
                <span>
                  {SITE_CONFIG.contact.phone ||
                    SITE_CONFIG.contact.phonePlaceholder}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#DDA52F]"
                  aria-hidden="true"
                />
                <span>
                  {SITE_CONFIG.contact.email ||
                    SITE_CONFIG.contact.emailPlaceholder}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#DDA52F]"
                  aria-hidden="true"
                />
                <span>
                  {SITE_CONFIG.contact.address ||
                    SITE_CONFIG.contact.addressPlaceholder}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#DDA52F]"
                  aria-hidden="true"
                />
                <span>
                  {SITE_CONFIG.contact.businessHours ||
                    SITE_CONFIG.contact.businessHoursPlaceholder}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {currentYear} Novogarde Insurance Broker. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() =>
                onOpenPlaceholder(
                  'Privacy Policy',
                  'The full Novogarde Privacy Policy page will be published in an upcoming phase. Enquiry details entered on this site are processed strictly for handling your insurance request.',
                  'Policy Placeholder'
                )
              }
              className="transition-colors hover:text-[#DDA52F]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenPlaceholder(
                  'Terms and Conditions',
                  'The full Novogarde Terms and Conditions page will be published in an upcoming phase alongside regulatory disclosures.',
                  'Terms Placeholder'
                )
              }
              className="transition-colors hover:text-[#DDA52F]"
            >
              Terms and Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
