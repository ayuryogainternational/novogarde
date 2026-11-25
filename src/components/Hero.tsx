import { ArrowRight, CheckCircle2, Shield } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface HeroProps {
  onCompareClick: () => void;
  onRequestQuoteClick: () => void;
}

const TRUST_HIGHLIGHTS = [
  'Personalised Insurance Advice',
  'Multiple Insurance Options',
  'Dedicated Broker Support',
];

export function Hero({ onCompareClick, onRequestQuoteClick }: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#062653]/10 bg-[#F5F7FA] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#062653]">
            <Shield className="h-3.5 w-3.5 text-[#DDA52F]" aria-hidden="true" />
            <span>Insurance Brokerage – Mauritius</span>
          </div>

          <h1
            id="hero-heading"
            className="mt-5 text-3xl font-extrabold tracking-tight text-[#062653] sm:text-4xl lg:text-5xl lg:leading-[1.12]"
          >
            Insurance Made Simple.{' '}
            <span className="text-[#062653]">Protection Made Personal.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#64748B] sm:text-lg">
            Discover smarter insurance solutions for your car, home, health,
            travel and business. Novogarde helps you find the right protection
            with trusted guidance and personalised service.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onRequestQuoteClick}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#DDA52F] px-6 py-3.5 text-sm font-bold text-[#062653] shadow-sm transition-all hover:bg-[#c99220] hover:shadow-md"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onCompareClick}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#062653]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#062653] transition-colors hover:border-[#062653] hover:bg-[#F5F7FA]"
            >
              <span>Compare Insurance</span>
            </button>
          </div>

          <ul
            className="mt-8 grid gap-3 border-t border-slate-100 pt-6 sm:grid-cols-3"
            aria-label="Key brokerage highlights"
          >
            {TRUST_HIGHLIGHTS.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2 text-sm font-medium text-[#062653]"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#DDA52F]"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F5F7FA] p-2 shadow-xl sm:p-3">
            <div className="overflow-hidden rounded-xl bg-white">
              <img
                src={SITE_CONFIG.heroImagePath}
                alt="Family reviewing insurance protection options together on a laptop at home"
                className="h-auto w-full object-cover aspect-[16/10]"
                loading="eager"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white px-4 py-3 text-xs text-[#64748B]">
              <span className="font-semibold text-[#062653]">
                Personal &amp; Business Protection Advisory
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-[#062653]">
                <span className="h-2 w-2 rounded-full bg-[#DDA52F]" aria-hidden="true" />
                Tailored to Mauritius needs
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
