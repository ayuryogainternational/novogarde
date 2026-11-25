import { ArrowRight, ShieldCheck } from 'lucide-react';

interface CTABannerProps {
  onGetQuoteClick: () => void;
}

export function CTABanner({ onGetQuoteClick }: CTABannerProps) {
  return (
    <section
      className="bg-[#062653] py-14 text-white sm:py-16"
      aria-labelledby="cta-heading"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#DDA52F]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Personalised Brokerage Guidance</span>
          </div>
          <h2
            id="cta-heading"
            className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl"
          >
            Your Protection Starts Here.
          </h2>
          <p className="mt-3 text-base text-slate-200 sm:text-lg">
            Let us help you explore insurance solutions that suit your needs.
          </p>
        </div>

        <button
          type="button"
          onClick={onGetQuoteClick}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#DDA52F] px-7 py-4 text-sm font-bold text-[#062653] shadow-lg transition-all hover:bg-[#c99220] hover:shadow-xl"
        >
          <span>Get Your Free Quote</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
