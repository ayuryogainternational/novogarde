import { HOW_IT_WORKS_STEPS } from '../data/insurance';

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-white py-16 sm:py-20"
      aria-labelledby="how-it-works-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#DDA52F]/15 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#062653] uppercase">
            Simple 4-Step Process
          </span>
          <h2
            id="how-it-works-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-[#062653] sm:text-3xl lg:text-4xl"
          >
            How It Works
          </h2>
          <p className="mt-3 text-base text-[#64748B] sm:text-lg">
            From selecting your coverage type to choosing a suitable policy, our
            process keeps every step straightforward.
          </p>
        </div>

        <div className="relative mt-12">
          {/* Desktop horizontal connector */}
          <div
            className="pointer-events-none absolute top-11 right-16 left-16 hidden h-0.5 bg-slate-200 lg:block"
            aria-hidden="true"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div
                key={step.stepNumber}
                className="relative flex flex-col rounded-2xl border border-slate-200/80 bg-[#F5F7FA] p-6 transition-shadow hover:shadow-md"
              >
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl bg-[#062653] text-base font-extrabold text-[#DDA52F] shadow-xs">
                  {step.stepNumber}
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#062653]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
