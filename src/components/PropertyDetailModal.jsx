import { useEffect, useRef } from 'react';
import {
  X,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  TrainFront,
  Compass,
  Maximize2,
  CalendarCheck,
  FileDown,
  Layers,
} from 'lucide-react';
import { attachDialogLightDismissFallback } from '../utils/dialogHelpers';

export default function PropertyDetailModal({
  property,
  onClose,
  onDownloadBrochure,
  onBookVisit,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (property && !dialog.open) {
      dialog.showModal();
    } else if (!property && dialog.open) {
      dialog.close();
    }

    const cleanupFallback = attachDialogLightDismissFallback(dialog);
    return () => {
      cleanupFallback();
    };
  }, [property]);

  const handleNativeClose = () => {
    const dialog = dialogRef.current;
    if (dialog) dialog.returnValue = '';
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      onClose={handleNativeClose}
      aria-labelledby="property-modal-title"
      className="m-auto max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-4xl overflow-y-auto rounded-2xl border border-emerald-950/15 bg-white p-0 text-[#1A1F1C] shadow-2xl"
    >
      {property && (
        <div className="flex flex-col">
          {/* Header Banner Image */}
          <div className="relative min-h-[230px] max-h-72 w-full overflow-hidden bg-[#14532D] sm:aspect-[16/8]">
            <img
              src={property.image}
              alt={property.title}
              fetchPriority="low"
              width="1200"
              height="600"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/25"
            />

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              autoFocus
              aria-label="Close property details"
              className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#1A1F1C] shadow-md transition-transform hover:scale-105 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative z-10 flex min-h-[230px] flex-wrap items-end justify-between gap-3 px-5 pb-4 pt-16 text-white sm:min-h-[260px] sm:px-7 sm:pb-5">
              <div>
                <div className="mb-1.5 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#4A9E3B] px-3 py-0.5 text-xs font-semibold text-white">
                    {property.status}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/50 px-3 py-0.5 text-xs font-medium text-[#C8A24A] backdrop-blur-sm">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    RERA: {property.reraId}
                  </span>
                </div>
                <h1
                  id="property-modal-title"
                  className="font-serif text-2xl font-bold text-white sm:text-3xl"
                >
                  {property.title}
                </h1>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-white/90">
                  <MapPin className="h-4 w-4 text-[#C8A24A]" aria-hidden="true" />
                  {property.location}
                </p>
              </div>

              <div className="rounded-xl bg-white/15 px-4 py-2 text-right backdrop-blur-md ring-1 ring-white/25">
                <span className="block text-[11px] font-medium tracking-wider text-[#C8A24A] uppercase">
                  Constructed By
                </span>
                <span className="font-serif text-base font-bold text-white sm:text-lg">
                  Shree Shyam Associates
                </span>
              </div>
            </div>
          </div>

          {/* Modal Body */}
          <div className="space-y-7 p-5 sm:p-7">
            {/* Key Specification Pills */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-emerald-950/10 bg-[#F8FAF8] p-3.5">
                <span className="flex items-center gap-1.5 text-xs font-medium text-[#1A1F1C]/65">
                  <Maximize2 className="h-3.5 w-3.5 text-[#4A9E3B]" aria-hidden="true" />
                  Area
                </span>
                <p className="mt-1 text-sm font-bold text-[#1A1F1C]">{property.area}</p>
              </div>
              <div className="rounded-xl border border-emerald-950/10 bg-[#F8FAF8] p-3.5">
                <span className="flex items-center gap-1.5 text-xs font-medium text-[#1A1F1C]/65">
                  <Compass className="h-3.5 w-3.5 text-[#4A9E3B]" aria-hidden="true" />
                  Orientation
                </span>
                <p className="mt-1 text-sm font-bold text-[#1A1F1C]">{property.facing}</p>
              </div>
              <div className="rounded-xl border border-emerald-950/10 bg-[#F8FAF8] p-3.5">
                <span className="text-xs font-medium text-[#1A1F1C]/65">Possession</span>
                <p className="mt-1 text-sm font-bold text-[#1A1F1C]">{property.possession}</p>
              </div>
              <div className="rounded-xl border border-emerald-950/10 bg-[#F8FAF8] p-3.5">
                <span className="text-xs font-medium text-[#1A1F1C]/65">Parking</span>
                <p className="mt-1 text-sm font-bold text-[#1A1F1C]">{property.parking}</p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#1A1F1C]/80 sm:text-base">
              {property.description}
            </p>

            {/* Floor Plan Blueprint Placeholder */}
            <div className="rounded-2xl border border-[#1B4D24]/15 bg-[#F8FAF8] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-950/10 pb-3">
                <div className="flex items-center gap-2">
                  <Layers className="h-5 w-5 text-[#1B4D24]" aria-hidden="true" />
                  <h2 className="font-serif text-lg font-bold text-[#14532D]">
                    Architectural Floor Plan Overview
                  </h2>
                </div>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#1B4D24] ring-1 ring-[#1B4D24]/15">
                  Dimensions: {property.floorPlan.dimensions}
                </span>
              </div>

              {/* Blueprint Schematic Visual */}
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-5">
                <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#1B4D24]/30 bg-[#14532D]/[0.03] p-5 text-center md:col-span-2">
                  <svg
                    viewBox="0 0 220 150"
                    className="h-32 w-full max-w-[220px] text-[#1B4D24]"
                    aria-hidden="true"
                  >
                    <rect
                      x="10"
                      y="10"
                      width="200"
                      height="130"
                      rx="4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    />
                    <line x1="110" y1="10" x2="110" y2="140" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
                    <line x1="10" y1="78" x2="210" y2="78" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
                    <rect x="20" y="20" width="80" height="48" fill="#4A9E3B" fillOpacity="0.14" stroke="#4A9E3B" strokeWidth="1" />
                    <rect x="120" y="20" width="80" height="48" fill="#C8A24A" fillOpacity="0.16" stroke="#C8A24A" strokeWidth="1" />
                    <rect x="20" y="88" width="180" height="42" fill="#1B4D24" fillOpacity="0.08" stroke="#1B4D24" strokeWidth="1" />
                    <text x="60" y="48" textAnchor="middle" fontSize="9" fill="#14532D" fontWeight="600">
                      LIVING
                    </text>
                    <text x="160" y="48" textAnchor="middle" fontSize="9" fill="#1A1F1C" fontWeight="600">
                      SUITE
                    </text>
                    <text x="110" y="113" textAnchor="middle" fontSize="9" fill="#14532D" fontWeight="600">
                      BALCONY / COURTYARD
                    </text>
                  </svg>
                  <span className="mt-2 text-xs font-medium text-[#1A1F1C]/70">
                    Vastu-Compliant Schematic · Scale 1:100
                  </span>
                </div>

                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:col-span-3">
                  {property.floorPlan.rooms.map((room) => (
                    <li
                      key={room.name}
                      className="flex flex-col justify-center rounded-xl bg-white px-3.5 py-2.5 ring-1 ring-emerald-950/10"
                    >
                      <span className="text-xs font-medium text-[#1A1F1C]/65">{room.name}</span>
                      <span className="mt-0.5 text-sm font-bold text-[#14532D]">{room.size}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Amenities & Connectivity */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Amenities */}
              <div>
                <h2 className="font-serif text-lg font-bold text-[#1A1F1C]">
                  Lifestyle &amp; Eco Amenities
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {property.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="flex items-start gap-2.5 text-sm text-[#1A1F1C]/85"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#4A9E3B]"
                        aria-hidden="true"
                      />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Nearby Connectivity */}
              <div>
                <h2 className="font-serif text-lg font-bold text-[#1A1F1C]">
                  Nearby Connectivity
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {property.connectivity.map((item) => (
                    <li
                      key={item.place}
                      className="flex items-center justify-between rounded-xl border border-emerald-950/10 bg-[#F8FAF8] px-3.5 py-2.5 text-sm"
                    >
                      <span className="flex items-center gap-2 font-medium text-[#1A1F1C]">
                        <TrainFront className="h-4 w-4 text-[#1B4D24]" aria-hidden="true" />
                        {item.place}
                      </span>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-[#4A9E3B] ring-1 ring-[#4A9E3B]/25">
                        {item.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-col-reverse gap-3 border-t border-emerald-950/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => {
                  const target = property;
                  dialogRef.current?.close();
                  onDownloadBrochure(target);
                }}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#1B4D24]/30 bg-white px-5 py-3 text-sm font-semibold text-[#1B4D24] transition-colors hover:bg-[#F8FAF8]"
              >
                <FileDown className="h-4 w-4 text-[#4A9E3B]" aria-hidden="true" />
                Download Official Brochure (PDF)
              </button>

              <button
                type="button"
                onClick={() => {
                  const target = property;
                  dialogRef.current?.close();
                  onBookVisit(target);
                }}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1B4D24] px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#14532D]"
              >
                <CalendarCheck className="h-4 w-4 text-[#C8A24A]" aria-hidden="true" />
                Schedule Guided Site Visit
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
