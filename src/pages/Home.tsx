import { useState } from 'react';
import { CTABanner } from '../components/CTABanner';
import { ContactSection } from '../components/ContactSection';
import { FAQ } from '../components/FAQ';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { HowItWorks } from '../components/HowItWorks';
import { InsuranceCategories } from '../components/InsuranceCategories';
import { Partners } from '../components/Partners';
import {
  PlaceholderModal,
  type PlaceholderModalState,
} from '../components/PlaceholderModal';
import { QuoteForm } from '../components/QuoteForm';
import { Testimonials } from '../components/Testimonials';
import { WhyNovogarde } from '../components/WhyNovogarde';
import type { InsuranceCategoryId } from '../types/insurance';

export function Home() {
  const [selectedCategory, setSelectedCategory] =
    useState<InsuranceCategoryId>('motor');
  const [modalState, setModalState] = useState<PlaceholderModalState>({
    isOpen: false,
    title: '',
    description: '',
  });

  const scrollToSection = (selector: string) => {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCategory = (categoryId: InsuranceCategoryId) => {
    setSelectedCategory(categoryId);
    scrollToSection('#quote');
  };

  const handleOpenPlaceholder = (
    title: string,
    description: string,
    badge?: string
  ) => {
    setModalState({
      isOpen: true,
      title,
      description,
      badge,
    });
  };

  return (
    <div className="min-h-screen bg-white text-[#062653]">
      <Header
        onSelectCategory={handleSelectCategory}
        onOpenPlaceholder={handleOpenPlaceholder}
      />

      <main>
        <Hero
          onCompareClick={() => scrollToSection('#insurance-solutions')}
          onRequestQuoteClick={() => scrollToSection('#quote')}
        />

        <InsuranceCategories
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
        />

        <QuoteForm
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        <WhyNovogarde />

        <HowItWorks />

        <Partners />

        <Testimonials />

        <CTABanner onGetQuoteClick={() => scrollToSection('#quote')} />

        <FAQ />

        <ContactSection onOpenPlaceholder={handleOpenPlaceholder} />
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onOpenPlaceholder={handleOpenPlaceholder}
      />

      <PlaceholderModal
        modal={modalState}
        onClose={() => setModalState((prev) => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
}
