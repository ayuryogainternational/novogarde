import {
  FileSearch,
  Headphones,
  Layers,
  MessageSquareHeart,
} from 'lucide-react';
import { WHY_NOVOGARDE_ITEMS, type WhyChooseItem } from '../data/insurance';

function WhyIcon({ name }: { name: WhyChooseItem['iconName'] }) {
  const cls = 'h-6 w-6 text-[#DDA52F]';
  switch (name) {
    case 'Layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'MessageSquareHeart':
      return <MessageSquareHeart className={cls} aria-hidden="true" />;
    case 'FileSearch':
      return <FileSearch className={cls} aria-hidden="true" />;
    case 'Headphones':
      return <Headphones className={cls} aria-hidden="true" />;
  }
}

export function WhyNovogarde() {
  return (
    <section
      id="why-novogarde"
      className="bg-[#F5F7FA] py-16 sm:py-20"
      aria-labelledby="why-novogarde-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#062653]/8 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#062653] uppercase">
            The Novogarde Advantage
          </span>
          <h2
            id="why-novogarde-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-[#062653] sm:text-3xl lg:text-4xl"
          >
            Why Choose Novogarde?
          </h2>
          <p className="mt-3 text-base text-[#64748B] sm:text-lg">
            Dedicated insurance brokerage support built around clarity, choice,
            and responsive personal service.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_NOVOGARDE_ITEMS.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#062653]">
                <WhyIcon name={item.iconName} />
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#062653]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
