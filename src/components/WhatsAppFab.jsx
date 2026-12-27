import { MessageCircle } from 'lucide-react';

export default function WhatsAppFab() {
  const whatsappUrl =
    'https://wa.me/919953261272?text=' +
    encodeURIComponent(
      'Hello Shree Shyam Associates, I am interested in your verified properties and would like to schedule a site visit.'
    );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Shree Shyam Associates on WhatsApp"
      className="group fixed bottom-5 right-5 z-30 inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-[0_10px_30px_rgba(20,83,45,0.35)] ring-2 ring-white transition-all duration-200 hover:scale-105 hover:bg-[#1FB858] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] sm:bottom-6 sm:right-6 sm:px-5"
    >
      <MessageCircle className="h-6 w-6 fill-white/15" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
