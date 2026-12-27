import { RotateCcw, Building2, Sparkles } from 'lucide-react';
import PropertyCard from './PropertyCard';

const CATEGORY_TABS = ['All', 'Villas', 'Residential', 'Plots'];

export default function PropertiesSection({
  properties,
  activeCategory,
  onCategoryChange,
  searchFilters,
  hasActiveSearch,
  onResetFilters,
  onViewDetails,
  onDownloadBrochure,
  onRequestCustomPortfolio,
}) {
  return (
    <section id="properties" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Filter Tabs */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#4A9E3B] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#C8A24A]" aria-hidden="true" />
              Handpicked Portfolio
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#1A1F1C] sm:text-4xl">
              Shree Shyam Kunj &amp; Featured Properties
            </h2>
            <p className="mt-2 max-w-2xl text-base text-[#1A1F1C]/75">
              Verified luxury villas, independent floors, and park-facing plots in Gaur Yamuna
              City, Yamuna Expressway, Greater Noida.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter properties by category"
            className="flex flex-wrap gap-2 rounded-xl border border-emerald-950/10 bg-white p-1.5 shadow-sm"
          >
            {CATEGORY_TABS.map((tab) => {
              const isSelected = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onCategoryChange(tab)}
                  className={`min-h-[40px] cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
                    isSelected
                      ? 'bg-[#1B4D24] text-white shadow-sm'
                      : 'text-[#1A1F1C]/75 hover:bg-[#F8FAF8] hover:text-[#1B4D24]'
                  }`}
                >
                  {tab === 'All' ? 'All Properties' : tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Search Banner */}
        {hasActiveSearch && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#4A9E3B]/30 bg-emerald-50/70 px-4 py-3 text-sm">
            <div className="flex flex-wrap items-center gap-2 text-[#14532D]">
              <span className="font-semibold">
                Showing {properties.length}{' '}
                {properties.length === 1 ? 'property' : 'properties'}
              </span>
              {searchFilters.location !== 'All Locations' && (
                <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-medium ring-1 ring-[#1B4D24]/15">
                  Location: {searchFilters.location}
                </span>
              )}
              {searchFilters.type !== 'All Types' && (
                <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-medium ring-1 ring-[#1B4D24]/15">
                  Type: {searchFilters.type}
                </span>
              )}
              {searchFilters.budget !== 'all' && (
                <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-medium ring-1 ring-[#1B4D24]/15">
                  Budget:{' '}
                  {searchFilters.budget === 'under-1cr'
                    ? 'Under ₹ 1 Cr'
                    : searchFilters.budget === '1cr-2cr'
                      ? '₹ 1 Cr – ₹ 2 Cr'
                      : 'Above ₹ 2 Cr'}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#1B4D24] ring-1 ring-[#1B4D24]/20 transition-colors hover:bg-[#1B4D24] hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Filters
            </button>
          </div>
        )}

        {/* Property Grid or Empty State */}
        {properties.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onViewDetails={onViewDetails}
                onDownloadBrochure={onDownloadBrochure}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center rounded-2xl border border-dashed border-[#1B4D24]/25 bg-white px-6 py-14 text-center shadow-sm">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F8FAF8] text-[#1B4D24] ring-1 ring-[#1B4D24]/15">
              <Building2 className="h-7 w-7 text-[#4A9E3B]" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-serif text-2xl font-bold text-[#1A1F1C]">
              No public listings match that exact filter
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[#1A1F1C]/75">
              We also maintain private off-market inventory—including SCO commercial plots, retail
              suites, and bespoke residences—available on direct request.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#1B4D24]/25 bg-[#F8FAF8] px-5 py-2.5 text-sm font-semibold text-[#1B4D24] hover:bg-emerald-50"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                View All 7 Featured Listings
              </button>
              <button
                type="button"
                onClick={onRequestCustomPortfolio}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-[#1B4D24] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#14532D]"
              >
                Request Off-Market Inventory
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
