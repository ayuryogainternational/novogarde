import { useEffect, useState } from 'react';
import { Building2 } from 'lucide-react';
import { INSURANCE_PARTNER_PLACEHOLDERS } from '../data/insurance';
import { getInsurancePartners } from '../services/enquiryService';
import type { InsurancePartner } from '../types/insurance';

export function Partners() {
  const [partners, setPartners] = useState<InsurancePartner[]>(
    INSURANCE_PARTNER_PLACEHOLDERS
  );

  useEffect(() => {
    let active = true;
    void getInsurancePartners().then((items) => {
      if (active) setPartners(items);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="partners"
      className="bg-[#F5F7FA] py-16 sm:py-20"
      aria-labelledby="partners-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#062653]/8 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#062653] uppercase">
            Insurer Network
          </span>
          <h2
            id="partners-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-[#062653] sm:text-3xl lg:text-4xl"
          >
            Our Insurance Partners
          </h2>
          <p className="mt-3 text-base text-[#64748B] sm:text-lg">
            We work towards connecting customers with suitable insurance
            solutions through insurance provider partnerships.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((partner) => (
            <div
              key={partner.id}
              className="flex min-h-32 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center shadow-xs transition-colors hover:border-[#062653]/40"
            >
              {partner.status === 'active' && partner.logoUrl ? (
                <img
                  src={partner.logoUrl}
                  alt={partner.name}
                  className="max-h-14 w-auto object-contain"
                  loading="lazy"
                />
              ) : (
                <>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#062653]/6 text-[#062653]">
                    <Building2
                      className="h-5 w-5 text-[#DDA52F]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-3 text-sm font-bold text-[#062653]">
                    {partner.name}
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {partner.categoryFocus}
                  </p>
                  <span className="mt-2 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-[#64748B]">
                    Verified Partner Logo Pending
                  </span>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
