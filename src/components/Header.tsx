import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Lock,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { MAIN_NAV_ITEMS, SITE_CONFIG } from '../config/site';
import { INSURANCE_CATEGORIES } from '../data/insurance';
import { useActiveSection } from '../hooks/useActiveSection';
import type { InsuranceCategoryId } from '../types/insurance';
import { CategoryIcon } from './CategoryIcon';
import { SocialLinks } from './SocialIcons';

interface HeaderProps {
  onSelectCategory: (categoryId: InsuranceCategoryId) => void;
  onOpenPlaceholder: (title: string, description: string, badge?: string) => void;
}

const SECTION_IDS = [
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

export function Header({ onSelectCategory, onOpenPlaceholder }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileInsuranceOpen, setMobileInsuranceOpen] = useState(false);
  const [hoverDropdownOpen, setHoverDropdownOpen] = useState(false);
  const [clickDropdownOpen, setClickDropdownOpen] = useState(false);
  const desktopDropdownOpen = hoverDropdownOpen || clickDropdownOpen;
  const dropdownRef = useRef<HTMLDivElement>(null);
  const activeSection = useActiveSection(SECTION_IDS);

  const closeDesktopDropdown = () => {
    setHoverDropdownOpen(false);
    setClickDropdownOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        closeDesktopDropdown();
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeDesktopDropdown();
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const scrollToTarget = (selector: string) => {
    setMobileMenuOpen(false);
    closeDesktopDropdown();
    if (selector === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCategoryClick = (categoryId: InsuranceCategoryId) => {
    closeDesktopDropdown();
    setMobileMenuOpen(false);
    onSelectCategory(categoryId);
  };

  const isNavItemActive = (itemId: string, target: string): boolean => {
    if (itemId === 'home') return activeSection === 'top';
    if (itemId === 'insurance') {
      return activeSection === 'insurance-solutions' || activeSection === 'quote';
    }
    if (itemId === 'about') {
      return activeSection === 'why-novogarde' || activeSection === 'how-it-works';
    }
    return `#${activeSection}` === target;
  };

  return (
    <header className="sticky top-0 z-40 w-full shadow-xs">
      {/* Section 1: Top Information Bar */}
      <div className="bg-[#062653] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-medium text-white">
              <MapPin className="h-3.5 w-3.5 text-[#DDA52F]" aria-hidden="true" />
              {SITE_CONFIG.brandTagline}
            </span>
            {SITE_CONFIG.contact.phone ? (
              <a
                href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-[#DDA52F]"
              >
                <Phone className="h-3.5 w-3.5 text-[#DDA52F]" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.phone}</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => scrollToTarget('#contact')}
                className="hidden items-center gap-1.5 text-slate-200 transition-colors hover:text-[#DDA52F] sm:inline-flex"
              >
                <Phone className="h-3.5 w-3.5 text-[#DDA52F]" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.phonePlaceholder}</span>
              </button>
            )}
            {SITE_CONFIG.contact.email ? (
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="hidden items-center gap-1.5 text-slate-200 transition-colors hover:text-[#DDA52F] md:inline-flex"
              >
                <Mail className="h-3.5 w-3.5 text-[#DDA52F]" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.email}</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => scrollToTarget('#contact')}
                className="hidden items-center gap-1.5 text-slate-200 transition-colors hover:text-[#DDA52F] md:inline-flex"
              >
                <Mail className="h-3.5 w-3.5 text-[#DDA52F]" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.emailPlaceholder}</span>
              </button>
            )}
          </div>

          <SocialLinks onOpenPlaceholder={onOpenPlaceholder} variant="header" />
        </div>
      </div>

      {/* Section 2: Main Navigation */}
      <div className="border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget('#top');
            }}
            className="flex shrink-0 items-center py-1"
            aria-label="Novogarde Insurance Broker Home"
          >
            <img
              src={SITE_CONFIG.logoPath}
              alt="Novogarde Insurance Broker"
              className="h-10 w-auto object-contain sm:h-11"
            />
          </a>

          {/* Centre: Desktop Navigation */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary navigation"
          >
            {MAIN_NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item.id, item.target);
              if (item.type === 'dropdown') {
                return (
                  <div
                    key={item.id}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setHoverDropdownOpen(true)}
                    onMouseLeave={() => setHoverDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={desktopDropdownOpen}
                      aria-haspopup="true"
                      onClick={() => {
                        if (clickDropdownOpen) {
                          closeDesktopDropdown();
                        } else {
                          setClickDropdownOpen(true);
                        }
                      }}
                      className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                        active
                          ? 'bg-[#062653]/6 text-[#062653] font-semibold'
                          : 'text-[#062653]/80 hover:bg-slate-100 hover:text-[#062653]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          desktopDropdownOpen ? 'rotate-180 text-[#DDA52F]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {desktopDropdownOpen && (
                      <div className="absolute left-0 top-full w-80 pt-2">
                        <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                          <div className="mb-1 flex items-center justify-between px-3 py-1.5">
                            <span className="text-xs font-semibold tracking-wider text-[#64748B] uppercase">
                              Insurance Categories
                            </span>
                            <button
                              type="button"
                              onClick={() => scrollToTarget('#insurance-solutions')}
                              className="text-xs font-semibold text-[#062653] hover:text-[#DDA52F]"
                            >
                              View All
                            </button>
                          </div>
                          <div className="grid gap-1">
                            {INSURANCE_CATEGORIES.map((category) => (
                              <button
                                key={category.id}
                                type="button"
                                onClick={() => handleCategoryClick(category.id)}
                                className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-[#F5F7FA]"
                              >
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#062653]/6 text-[#062653]">
                                  <CategoryIcon
                                    name={category.iconName}
                                    className="h-4 w-4 text-[#DDA52F]"
                                  />
                                </span>
                                <span className="text-sm font-medium text-[#062653]">
                                  {category.name}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={item.id}
                  href={item.target}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget(item.target);
                  }}
                  className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#062653]/6 text-[#062653] font-semibold'
                      : 'text-[#062653]/80 hover:bg-slate-100 hover:text-[#062653]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Login Placeholder + Get a Quote CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() =>
                onOpenPlaceholder(
                  'Client Portal Login',
                  'The Novogarde Client Portal is scheduled for a future phase. Once enabled, policyholders will be able to sign in here to review enquiries, policy documents, and renewal updates.',
                  'Future Phase'
                )
              }
              className="hidden items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-semibold text-[#062653] transition-colors hover:border-[#062653]/30 hover:bg-[#F5F7FA] sm:inline-flex"
            >
              <Lock className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
              <span>Login</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToTarget('#quote')}
              className="rounded-xl bg-[#DDA52F] px-4 py-2.5 text-sm font-bold text-[#062653] shadow-xs transition-all hover:bg-[#c99220] hover:shadow-sm sm:px-5"
            >
              Get a Quote
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-[#062653] transition-colors hover:bg-[#F5F7FA] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Animated Mobile Navigation Drawer */}
        <div
          className={`overflow-hidden border-t border-slate-100 bg-white transition-all duration-300 ease-in-out lg:hidden ${
            mobileMenuOpen
              ? 'max-h-[80vh] opacity-100'
              : 'pointer-events-none invisible max-h-0 border-t-0 opacity-0'
          }`}
          aria-hidden={!mobileMenuOpen}
        >
          <nav
            className="mx-auto max-w-7xl space-y-1 overflow-y-auto px-4 py-4 sm:px-6"
            aria-label="Mobile navigation"
          >
            {MAIN_NAV_ITEMS.map((item) => {
              if (item.type === 'dropdown') {
                return (
                  <div key={item.id} className="rounded-xl">
                    <button
                      type="button"
                      aria-expanded={mobileInsuranceOpen}
                      onClick={() => setMobileInsuranceOpen((prev) => !prev)}
                      className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-[#062653] hover:bg-[#F5F7FA]"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          mobileInsuranceOpen ? 'rotate-180 text-[#DDA52F]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      className={`grid transition-all duration-200 ${
                        mobileInsuranceOpen
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'pointer-events-none invisible grid-rows-[0fr] opacity-0'
                      }`}
                      aria-hidden={!mobileInsuranceOpen}
                    >
                      <div className="overflow-hidden">
                        <div className="mt-1 space-y-1 pl-3">
                          {INSURANCE_CATEGORIES.map((category) => (
                            <button
                              key={category.id}
                              type="button"
                              onClick={() => handleCategoryClick(category.id)}
                              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-[#64748B] transition-colors hover:bg-[#F5F7FA] hover:text-[#062653]"
                            >
                              <CategoryIcon
                                name={category.iconName}
                                className="h-4 w-4 text-[#DDA52F]"
                              />
                              <span>{category.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <a
                  key={item.id}
                  href={item.target}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget(item.target);
                  }}
                  className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#062653] transition-colors hover:bg-[#F5F7FA]"
                >
                  {item.label}
                </a>
              );
            })}

            <div className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-3 sm:hidden">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenPlaceholder(
                    'Client Portal Login',
                    'The Novogarde Client Portal is scheduled for a future phase. Once enabled, policyholders will be able to sign in here to review enquiries, policy documents, and renewal updates.',
                    'Future Phase'
                  );
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-[#062653] hover:bg-[#F5F7FA]"
              >
                <Lock className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
                <span>Login (Coming Soon)</span>
              </button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
