import { ArrowRight } from 'lucide-react';
import { INSURANCE_CATEGORIES } from '../data/insurance';
import type { InsuranceCategoryId } from '../types/insurance';
import { CategoryIcon } from './CategoryIcon';

interface InsuranceCategoriesProps {
  selectedCategory: InsuranceCategoryId;
  onSelectCategory: (categoryId: InsuranceCategoryId) => void;
}

export function InsuranceCategories({
  selectedCategory,
  onSelectCategory,
}: InsuranceCategoriesProps) {
  return (
    <section
      id="insurance-solutions"
      className="bg-[#F5F7FA] py-16 sm:py-20"
      aria-labelledby="insurance-solutions-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#062653]/8 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#062653] uppercase">
            Coverage Categories
          </span>
          <h2
            id="insurance-solutions-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-[#062653] sm:text-3xl lg:text-4xl"
          >
            Explore Insurance Solutions
          </h2>
          <p className="mt-3 text-base text-[#64748B] sm:text-lg">
            Find the protection you need with insurance solutions designed
            around your lifestyle and business.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INSURANCE_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className={`group flex h-full flex-col justify-between rounded-2xl border bg-white p-6 text-left shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${
                  isSelected
                    ? 'border-[#DDA52F] ring-2 ring-[#DDA52F]/25'
                    : 'border-slate-200/80 hover:border-[#062653]/30'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
                        isSelected
                          ? 'bg-[#062653] text-[#DDA52F]'
                          : 'bg-[#062653]/6 text-[#062653] group-hover:bg-[#062653] group-hover:text-[#DDA52F]'
                      }`}
                    >
                      <CategoryIcon name={category.iconName} className="h-6 w-6" />
                    </div>
                    {isSelected && (
                      <span className="rounded-full bg-[#DDA52F]/20 px-2.5 py-0.5 text-xs font-semibold text-[#062653]">
                        Selected
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#062653]">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {category.description}
                  </p>
                </div>

                <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#062653] transition-colors group-hover:text-[#DDA52F]">
                  <span>Learn More</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
