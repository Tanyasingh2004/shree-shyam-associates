import { CheckCircle2, X } from 'lucide-react';

export default function Toast({ message, onDismiss }) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 right-4 z-50 flex max-w-sm items-start gap-3 rounded-xl border border-[#4A9E3B]/40 bg-[#14532D] p-4 text-white shadow-2xl sm:bottom-24 sm:right-6"
    >
      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C8A24A]" aria-hidden="true" />
      <div className="flex-1 text-sm leading-snug">
        <p className="font-semibold">{message.title}</p>
        {message.description && (
          <p className="mt-0.5 text-xs text-white/85">{message.description}</p>
        )}
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-white/75 hover:bg-white/10 hover:text-white"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
