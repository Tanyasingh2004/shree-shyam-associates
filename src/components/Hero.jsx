import { Search, MapPin, Building2, IndianRupee, ShieldCheck } from 'lucide-react';
import {
  HERO_IMAGE_URL,
  LOCATIONS,
  PROPERTY_TYPES,
  BUDGET_RANGES,
} from '../data/properties';

export default function Hero({
  searchFilters,
  onFilterChange,
  onSearchSubmit,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section id="home" className="relative pb-12 sm:pb-16">
      {/* Hero Background Image & Overlay */}
      <div className="relative min-h-[540px] overflow-hidden bg-[#14532D] sm:min-h-[600px] lg:min-h-[640px]">
        <img
          src={HERO_IMAGE_URL}
          alt="Illuminated modern luxury home at twilight surrounded by landscaped greenery"
          fetchPriority="high"
          width="1920"
          height="1080"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0E2412]/80 via-[#102916]/62 to-[#0E2412]/88"
        />

        {/* Hero Copy */}
        <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 pb-28 pt-16 text-center sm:px-6 sm:pb-36 sm:pt-24 lg:px-8 lg:pt-28">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C8A24A]/50 bg-[#14532D]/70 px-4 py-1.5 text-xs font-semibold tracking-wider text-white/95 backdrop-blur-sm sm:text-sm">
            <ShieldCheck className="h-4 w-4 text-[#C8A24A]" aria-hidden="true" />
            <span>RERA Verified Advisory · Luxury Residences, Villas &amp; Plots</span>
          </div>

          <h1 className="max-w-4xl font-serif text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            We don&apos;t just sell properties.
          </h1>
          <p className="mt-4 max-w-2xl font-serif text-xl font-medium italic text-[#F8FAF8]/95 sm:text-2xl lg:text-[1.75rem]">
            We sell comfort, lifestyle, and possibility.
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
            Curated, legally vetted villas, residences, and freehold plots in Gaur Yamuna City,
            Yamuna Expressway, Greater Noida—guided with 15+ years of family-first trust.
          </p>
        </div>
      </div>

      {/* Floating Smart Search Bar */}
      <div className="relative z-10 mx-auto -mt-20 max-w-6xl px-4 sm:-mt-16 sm:px-6 lg:px-8">
        <search>
          <form
            onSubmit={handleSubmit}
            aria-label="Search properties"
            className="rounded-2xl border border-emerald-950/10 bg-white p-4 shadow-[0_20px_50px_rgba(20,83,45,0.14)] sm:p-5 lg:p-6"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
              {/* Location */}
              <div className="lg:col-span-3">
                <label
                  htmlFor="search-location"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#1A1F1C]/75 uppercase"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#4A9E3B]" aria-hidden="true" />
                  Location
                </label>
                <select
                  id="search-location"
                  name="location"
                  value={searchFilters.location}
                  onChange={(e) => onFilterChange('location', e.target.value)}
                  className="ssa-select min-h-[48px] w-full cursor-pointer rounded-xl border border-emerald-950/15 bg-[#F8FAF8] px-3.5 py-2.5 text-sm font-medium text-[#1A1F1C] transition-colors hover:border-[#4A9E3B]"
                >
                  {LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              {/* Property Type */}
              <div className="lg:col-span-3">
                <label
                  htmlFor="search-type"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#1A1F1C]/75 uppercase"
                >
                  <Building2 className="h-3.5 w-3.5 text-[#4A9E3B]" aria-hidden="true" />
                  Property Type
                </label>
                <select
                  id="search-type"
                  name="type"
                  value={searchFilters.type}
                  onChange={(e) => onFilterChange('type', e.target.value)}
                  className="ssa-select min-h-[48px] w-full cursor-pointer rounded-xl border border-emerald-950/15 bg-[#F8FAF8] px-3.5 py-2.5 text-sm font-medium text-[#1A1F1C] transition-colors hover:border-[#4A9E3B]"
                >
                  {PROPERTY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Budget Range */}
              <div className="lg:col-span-3">
                <label
                  htmlFor="search-budget"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#1A1F1C]/75 uppercase"
                >
                  <IndianRupee className="h-3.5 w-3.5 text-[#4A9E3B]" aria-hidden="true" />
                  Budget Range
                </label>
                <select
                  id="search-budget"
                  name="budget"
                  value={searchFilters.budget}
                  onChange={(e) => onFilterChange('budget', e.target.value)}
                  className="ssa-select min-h-[48px] w-full cursor-pointer rounded-xl border border-emerald-950/15 bg-[#F8FAF8] px-3.5 py-2.5 text-sm font-medium text-[#1A1F1C] transition-colors hover:border-[#4A9E3B]"
                >
                  {BUDGET_RANGES.map((b) => (
                    <option key={b.value} value={b.value}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Submit Button */}
              <div className="lg:col-span-3">
                <button
                  type="submit"
                  className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1B4D24] px-5 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#14532D] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A]"
                >
                  <Search className="h-4 w-4 text-[#C8A24A]" aria-hidden="true" />
                  Search Properties
                </button>
              </div>
            </div>
          </form>
        </search>
      </div>
    </section>
  );
}
