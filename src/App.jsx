import { useEffect, useMemo, useState } from 'react';
import { PROPERTIES } from './data/properties';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import PropertiesSection from './components/PropertiesSection';
import EmiCalculator from './components/EmiCalculator';
import WhyUsAndTestimonials from './components/WhyUsAndTestimonials';
import FooterContact from './components/FooterContact';
import PropertyDetailModal from './components/PropertyDetailModal';
import BrochureModal from './components/BrochureModal';
import WelcomeOfferModal from './components/WelcomeOfferModal';
import WhatsAppFab from './components/WhatsAppFab';
import Toast from './components/Toast';

const DEFAULT_FILTERS = {
  location: 'All Locations',
  type: 'All Types',
  budget: 'all',
};

export default function App() {
  const [searchFilters, setSearchFilters] = useState(DEFAULT_FILTERS);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [brochureProperty, setBrochureProperty] = useState(null);
  const [showWelcomeOffer, setShowWelcomeOffer] = useState(true);
  const [preferredInterest, setPreferredInterest] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleFilterChange = (field, value) => {
    setSearchFilters((prev) => ({ ...prev, [field]: value }));
    if (field === 'type') {
      setActiveCategory(value === 'All Types' ? 'All' : value);
    }
  };

  const handleCategoryTabChange = (tab) => {
    setActiveCategory(tab);
    setSearchFilters((prev) => ({
      ...prev,
      type: tab === 'All' ? 'All Types' : tab,
    }));
  };

  const handleSearchSubmit = () => {
    const el = document.getElementById('properties');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleResetFilters = () => {
    setSearchFilters(DEFAULT_FILTERS);
    setActiveCategory('All');
  };

  const scrollToSiteVisit = (property = null) => {
    if (property) {
      setPreferredInterest({ ...property, _stamp: Date.now() });
    }
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      document.getElementById('visit-name')?.focus({ preventScroll: true });
    }, 450);
  };

  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((item) => {
      const matchesLocation =
        searchFilters.location === 'All Locations' ||
        item.cityKey === searchFilters.location ||
        item.location.toLowerCase().includes(searchFilters.location.toLowerCase());

      const effectiveType =
        activeCategory !== 'All'
          ? activeCategory
          : searchFilters.type === 'All Types'
            ? null
            : searchFilters.type;

      const matchesType = !effectiveType || item.category === effectiveType;

      const matchesBudget =
        searchFilters.budget === 'all' || item.budgetBucket === searchFilters.budget;

      return matchesLocation && matchesType && matchesBudget;
    });
  }, [searchFilters, activeCategory]);

  const hasActiveSearch =
    searchFilters.location !== 'All Locations' ||
    searchFilters.type !== 'All Types' ||
    searchFilters.budget !== 'all';

  const handleBrochureSuccess = ({ name, whatsapp, propertyTitle }) => {
    setToast({
      title: `Brochure Unlocked for ${name}!`,
      description: `The ${propertyTitle} floor plan & price sheet is ready and also dispatched to ${whatsapp}.`,
    });
  };

  const handleVisitSubmitted = ({ name, propertyType }) => {
    setToast({
      title: `Thank you, ${name}!`,
      description: `Your ${propertyType} site visit request is confirmed. Our advisor will contact you shortly.`,
    });
  };

  return (
    <div className="min-h-screen bg-[#F8FAF8] text-[#1A1F1C]">
      <Navbar onBookSiteVisit={() => scrollToSiteVisit(null)} />

      <main>
        <Hero
          searchFilters={searchFilters}
          onFilterChange={handleFilterChange}
          onSearchSubmit={handleSearchSubmit}
        />

        <TrustBar />

        <PropertiesSection
          properties={filteredProperties}
          activeCategory={activeCategory}
          onCategoryChange={handleCategoryTabChange}
          searchFilters={searchFilters}
          hasActiveSearch={hasActiveSearch}
          onResetFilters={handleResetFilters}
          onViewDetails={(prop) => setSelectedProperty(prop)}
          onDownloadBrochure={(prop) => setBrochureProperty(prop)}
          onRequestCustomPortfolio={() => scrollToSiteVisit(null)}
        />

        <EmiCalculator onBookConsultation={() => scrollToSiteVisit(null)} />

        <WhyUsAndTestimonials />
      </main>

      <FooterContact
        preferredInterest={preferredInterest}
        onVisitSubmitted={handleVisitSubmitted}
      />

      <PropertyDetailModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        onDownloadBrochure={(prop) => setBrochureProperty(prop)}
        onBookVisit={(prop) => scrollToSiteVisit(prop)}
      />

      <BrochureModal
        property={brochureProperty}
        onClose={() => setBrochureProperty(null)}
        onSuccess={handleBrochureSuccess}
      />

      <WelcomeOfferModal
        open={showWelcomeOffer}
        onClose={() => setShowWelcomeOffer(false)}
        onClaimOffer={() =>
          scrollToSiteVisit({
            title: 'Shree Shyam Kunj Residential Plot (₹30,000 / Sq. Yd. Offer)',
            location: 'Gaur Yamuna City, Yamuna Expressway, Greater Noida',
            category: 'Plots',
          })
        }
      />

      <WhatsAppFab />

      <Toast message={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
