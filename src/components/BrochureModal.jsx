import { useEffect, useRef, useState } from 'react';
import { X, FileDown, Lock, AlertCircle } from 'lucide-react';
import { attachDialogLightDismissFallback } from '../utils/dialogHelpers';

export default function BrochureModal({ property, onClose, onSuccess }) {
  const dialogRef = useRef(null);
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (property && !dialog.open) {
      setName('');
      setWhatsapp('');
      dialog.showModal();
    } else if (!property && dialog.open) {
      dialog.close();
    }

    const cleanupFallback = attachDialogLightDismissFallback(dialog);
    return () => {
      cleanupFallback();
    };
  }, [property]);

  const handleClose = () => {
    if (dialogRef.current) dialogRef.current.returnValue = '';
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const propTitle = property?.title || 'Shree Shyam Portfolio';
    dialogRef.current?.close();
    onSuccess({ name: name.trim(), whatsapp: whatsapp.trim(), propertyTitle: propTitle });
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      onClose={handleClose}
      aria-labelledby="brochure-modal-title"
      className="m-auto w-[calc(100%-1.5rem)] max-w-md rounded-2xl border border-emerald-950/15 bg-white p-6 text-[#1A1F1C] shadow-2xl sm:p-7"
    >
      {property && (
        <div>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1B4D24] text-[#C8A24A]">
                <FileDown className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h1
                  id="brochure-modal-title"
                  className="font-serif text-xl font-bold text-[#14532D]"
                >
                  Download Floor Plan &amp; Brochure
                </h1>
                <p className="text-xs font-medium text-[#4A9E3B]">{property.title}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close brochure download popup"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#1A1F1C]/70 transition-colors hover:bg-[#F8FAF8] hover:text-[#1A1F1C]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#1A1F1C]/75">
            Enter your name and WhatsApp number to receive the high-resolution brochure, payment
            plan, and RERA dossier instantly.
          </p>

          <form onSubmit={handleSubmit} method="POST" className="mt-5 space-y-4">
            <div className="ssa-field flex flex-col gap-1.5">
              <label htmlFor="brochure-name" className="text-sm font-semibold text-[#1A1F1C]">
                Full Name <span className="text-red-600" aria-hidden="true">*</span>
              </label>
              <input
                id="brochure-name"
                name="name"
                type="text"
                required
                minLength={2}
                autoComplete="name"
                autoFocus
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Aarav Sharma"
                aria-describedby="brochure-name-err"
                className="ssa-input w-full rounded-xl border border-emerald-950/20 bg-[#F8FAF8] px-3.5 py-2.5 text-[#1A1F1C]"
              />
              <span
                id="brochure-name-err"
                className="ssa-error-msg items-center gap-1.5 text-xs font-medium text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Please enter your full name (at least 2 characters).
              </span>
            </div>

            <div className="ssa-field flex flex-col gap-1.5">
              <label htmlFor="brochure-whatsapp" className="text-sm font-semibold text-[#1A1F1C]">
                WhatsApp Number <span className="text-red-600" aria-hidden="true">*</span>
              </label>
              <span className="text-xs text-[#1A1F1C]/60">
                10-digit Indian mobile number (with or without +91)
              </span>
              <input
                id="brochure-whatsapp"
                name="whatsapp"
                type="tel"
                inputMode="tel"
                required
                pattern="^(\+91[\-\s]?)?[6-9]\d{9}$"
                autoComplete="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+91 98765 43210"
                aria-describedby="brochure-phone-err"
                className="ssa-input w-full rounded-xl border border-emerald-950/20 bg-[#F8FAF8] px-3.5 py-2.5 text-[#1A1F1C]"
              />
              <span
                id="brochure-phone-err"
                className="ssa-error-msg items-center gap-1.5 text-xs font-medium text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Enter a valid 10-digit mobile number (e.g., 9876543210).
              </span>
            </div>

            <button
              type="submit"
              className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1B4D24] px-5 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#14532D]"
            >
              <FileDown className="h-4 w-4 text-[#C8A24A]" aria-hidden="true" />
              Unlock &amp; Download Brochure
            </button>

            <p className="flex items-center justify-center gap-1.5 text-center text-xs text-[#1A1F1C]/60">
              <Lock className="h-3.5 w-3.5 text-[#4A9E3B]" aria-hidden="true" />
              Zero spam guarantee. Direct RERA-verified project kit only.
            </p>
          </form>
        </div>
      )}
    </dialog>
  );
}
