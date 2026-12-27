import { useEffect, useRef } from 'react';
import { X, CalendarCheck } from 'lucide-react';
import offerPoster from '../assets/offer-flash-card.jpg';
import { attachDialogLightDismissFallback } from '../utils/dialogHelpers';

export default function WelcomeOfferModal({ open, onClose, onClaimOffer }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }

    const cleanupFallback = attachDialogLightDismissFallback(dialog);
    return () => {
      cleanupFallback();
    };
  }, [open]);

  const handleClose = () => {
    if (dialogRef.current) dialogRef.current.returnValue = '';
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      onClose={handleClose}
      aria-labelledby="welcome-offer-title"
      className="m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-md overflow-hidden rounded-2xl border border-[#C8A24A]/60 bg-[#0E2412] p-0 text-white shadow-2xl sm:max-w-lg"
    >
      {open && (
        <div className="relative flex flex-col">
          <h1 id="welcome-offer-title" className="visually-hidden">
            Shree Shyam Kunj Special Launch Offer
          </h1>

          {/* Close Button */}
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            autoFocus
            aria-label="Close offer popup"
            className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/70 text-white shadow-lg ring-1 ring-white/30 backdrop-blur-sm transition-transform hover:scale-105 hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Uploaded Offer Card Image */}
          <div className="flex max-h-[76dvh] items-center justify-center overflow-hidden bg-[#0E2412]">
            <img
              src={offerPoster}
              alt="Shree Shyam Kunj Premium Residential Plots — Special Offer ₹30,000 per Sq. Yd. Book your plot and get a free iPhone 18"
              width="850"
              height="1060"
              className="max-h-[76dvh] w-full object-contain"
            />
          </div>

          {/* Action Bar */}
          <div className="flex flex-col gap-2 border-t border-white/15 bg-[#14532D] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => {
                dialogRef.current?.close();
                onClaimOffer();
              }}
              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C8A24A] px-4 py-2.5 text-sm font-bold text-[#1A1F1C] shadow-sm transition-colors hover:bg-[#D8B665]"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Book Plot &amp; Claim Offer
            </button>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
            >
              Explore Website
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
