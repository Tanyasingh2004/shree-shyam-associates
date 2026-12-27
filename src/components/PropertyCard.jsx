import {
  MapPin,
  Maximize2,
  BedDouble,
  Bath,
  Compass,
  FileDown,
  ArrowUpRight,
} from 'lucide-react';

const STATUS_STYLES = {
  'Ready to Move': 'bg-[#1B4D24] text-white border-[#C8A24A]/50',
  'New Launch': 'bg-[#C8A24A] text-[#1A1F1C] border-white/40',
  'Under Construction': 'bg-[#1A1F1C]/85 text-white border-white/25',
};

export default function PropertyCard({ property, onViewDetails, onDownloadBrochure }) {
  const badgeStyle =
    STATUS_STYLES[property.status] || 'bg-[#1B4D24] text-white border-white/30';

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-emerald-950/10 bg-white shadow-[0_8px_30px_rgba(20,83,45,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(20,83,45,0.12)]">
      {/* Property Image */}
      <div className="relative aspect-[5/4] overflow-hidden bg-emerald-950/10">
        <img
          src={property.image}
          alt={`${property.title} — ${property.subType} in ${property.location}`}
          loading="lazy"
          width="800"
          height="640"
          className="h-full w-full object-cover object-[50%_35%] transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent"
        />

        {/* Status Badge */}
        <span
          className={`absolute left-3.5 top-3.5 inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-wide shadow-sm backdrop-blur-sm ${badgeStyle}`}
        >
          {property.status}
        </span>

        {/* Category Pill */}
        <span className="absolute right-3.5 top-3.5 rounded-full bg-white/92 px-2.5 py-1 text-[11px] font-semibold text-[#14532D] shadow-sm backdrop-blur-sm">
          {property.subType}
        </span>

        {/* Constructed By Tag (No Property Cost Shown) */}
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2 text-white">
          <div>
            <span className="block text-[10px] font-medium tracking-wider text-[#C8A24A] uppercase">
              Constructed By
            </span>
            <span className="font-serif text-sm font-bold tracking-tight text-white sm:text-base">
              Shree Shyam Associates
            </span>
          </div>
          <span className="shrink-0 rounded-lg bg-black/50 px-2.5 py-1 text-xs font-medium text-white/95 backdrop-blur-sm">
            {property.area}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl font-bold text-[#1A1F1C] transition-colors group-hover:text-[#1B4D24]">
          {property.title}
        </h3>

        <p className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[#1A1F1C]/70">
          <MapPin className="h-4 w-4 shrink-0 text-[#4A9E3B]" aria-hidden="true" />
          <span>{property.location}</span>
        </p>

        {/* Quick Specs Strip */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-emerald-950/10 py-3 text-xs font-medium text-[#1A1F1C]/80">
          <span className="inline-flex items-center gap-1.5">
            <Maximize2 className="h-3.5 w-3.5 text-[#C8A24A]" aria-hidden="true" />
            {property.area}
          </span>
          {property.beds ? (
            <>
              <span className="inline-flex items-center gap-1.5">
                <BedDouble className="h-3.5 w-3.5 text-[#4A9E3B]" aria-hidden="true" />
                {property.beds} Beds
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Bath className="h-3.5 w-3.5 text-[#4A9E3B]" aria-hidden="true" />
                {property.baths} Baths
              </span>
            </>
          ) : (
            <span className="inline-flex items-center gap-1.5">
              <Compass className="h-3.5 w-3.5 text-[#4A9E3B]" aria-hidden="true" />
              {property.facing}
            </span>
          )}
        </div>

        <p className="mt-3.5 line-clamp-2 text-sm leading-relaxed text-[#1A1F1C]/75">
          {property.description}
        </p>

        {/* Action Buttons */}
        <div className="mt-auto grid grid-cols-2 gap-2.5 pt-5">
          <button
            type="button"
            onClick={() => onViewDetails(property)}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#1B4D24] px-3.5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#14532D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A]"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-4 w-4 text-[#C8A24A]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onDownloadBrochure(property)}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#1B4D24]/25 bg-[#F8FAF8] px-3 py-2.5 text-sm font-semibold text-[#1B4D24] transition-colors hover:border-[#1B4D24] hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D24]"
          >
            <FileDown className="h-4 w-4 text-[#4A9E3B]" aria-hidden="true" />
            <span>Brochure</span>
          </button>
        </div>
      </div>
    </article>
  );
}
