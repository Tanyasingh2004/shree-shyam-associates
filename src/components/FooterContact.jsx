import { useEffect, useState } from 'react';
import {
  Phone,
  Globe,
  Clock,
  MapPin,
  Instagram,
  Facebook,
  Youtube,
  Send,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import logoLockup from '../assets/logo-lockup.png';

export default function FooterContact({ preferredInterest, onVisitSubmitted }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    propertyType: '3BHK / 2BHK Apartment',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [formKey, setFormKey] = useState(0);

  useEffect(() => {
    if (!preferredInterest) return;
    setFormData((prev) => ({
      ...prev,
      propertyType: preferredInterest.category === 'Plots'
        ? 'Residential Plot'
        : preferredInterest.category === 'Properties'
          ? 'Built-Up Property'
          : '3BHK / 2BHK Residence',
      message: `I would like to schedule a site visit for ${preferredInterest.title} (${preferredInterest.location}).`,
    }));
    setSubmitted(false);
  }, [preferredInterest]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setSubmitted(true);
    onVisitSubmitted({
      name: formData.name.trim(),
      propertyType: formData.propertyType,
    });
    form.reset();
    setFormData({
      name: '',
      phone: '',
      propertyType: '3BHK / 2BHK Apartment',
      message: '',
    });
    setFormKey((k) => k + 1);
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-20 border-t border-emerald-950/10 bg-[#14532D] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Schedule a Free Site Visit Form */}
          <div className="rounded-2xl bg-white p-6 text-[#1A1F1C] shadow-2xl sm:p-8 lg:col-span-7">
            <h2 className="font-serif text-2xl font-bold text-[#14532D] sm:text-3xl">
              Schedule a Free Site Visit
            </h2>
            <p className="mt-1.5 text-sm text-[#1A1F1C]/75">
              Speak directly with our senior property advisor. Complimentary pick-up available
              across Delhi-NCR for weekend and weekday site tours.
            </p>

            {submitted && (
              <div
                role="status"
                aria-live="polite"
                className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#4A9E3B]/40 bg-emerald-50 p-3.5 text-sm text-[#14532D]"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#4A9E3B]" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Site visit request received!</p>
                  <p className="text-xs text-[#14532D]/80">
                    Our advisor will call or WhatsApp you within 30 minutes to confirm your slot.
                  </p>
                </div>
              </div>
            )}

            <form
              key={formKey}
              onSubmit={handleSubmit}
              method="POST"
              aria-labelledby="site-visit-heading"
              className="mt-6 space-y-4"
            >
              <span id="site-visit-heading" className="visually-hidden">
                Schedule a Free Site Visit Form
              </span>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Name */}
                <div className="ssa-field flex flex-col gap-1.5">
                  <label htmlFor="visit-name" className="text-sm font-semibold text-[#1A1F1C]">
                    Your Name <span className="text-red-600" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="visit-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Priya Malhotra"
                    aria-describedby="visit-name-err"
                    className="ssa-input w-full rounded-xl border border-emerald-950/20 bg-[#F8FAF8] px-3.5 py-2.5 text-[#1A1F1C]"
                  />
                  <span
                    id="visit-name-err"
                    className="ssa-error-msg items-center gap-1.5 text-xs font-medium text-red-600"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Please enter your name.
                  </span>
                </div>

                {/* Phone */}
                <div className="ssa-field flex flex-col gap-1.5">
                  <label htmlFor="visit-phone" className="text-sm font-semibold text-[#1A1F1C]">
                    Phone / WhatsApp <span className="text-red-600" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="visit-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    required
                    pattern="^(\+91[\-\s]?)?[6-9]\d{9}$"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 99532 61272"
                    aria-describedby="visit-phone-err"
                    className="ssa-input w-full rounded-xl border border-emerald-950/20 bg-[#F8FAF8] px-3.5 py-2.5 text-[#1A1F1C]"
                  />
                  <span
                    id="visit-phone-err"
                    className="ssa-error-msg items-center gap-1.5 text-xs font-medium text-red-600"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Enter a valid 10-digit Indian phone number.
                  </span>
                </div>
              </div>

              {/* Preferred Property Type */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="visit-type" className="text-sm font-semibold text-[#1A1F1C]">
                  Preferred Property Type
                </label>
                <select
                  id="visit-type"
                  name="propertyType"
                  value={formData.propertyType}
                  onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                  className="ssa-select min-h-[48px] w-full cursor-pointer rounded-xl border border-emerald-950/20 bg-[#F8FAF8] px-3.5 py-2.5 text-base font-medium text-[#1A1F1C]"
                >
                  <option value="3BHK / 2BHK Apartment">3BHK / 2BHK Residence</option>
                  <option value="Built-Up Property">Built-Up Property</option>
                  <option value="Residential Plot">Residential Plot</option>
                  <option value="Commercial / SCO Plot">Commercial / SCO Plot</option>
                </select>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="visit-message" className="text-sm font-semibold text-[#1A1F1C]">
                  Message or Preferred Date
                </label>
                <textarea
                  id="visit-message"
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share your preferred sector, plot/property size, or convenient weekend timing..."
                  className="ssa-textarea w-full rounded-xl border border-emerald-950/20 bg-[#F8FAF8] px-3.5 py-2.5 text-base text-[#1A1F1C]"
                />
              </div>

              <button
                type="submit"
                className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1B4D24] px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#14532D]"
              >
                <Send className="h-4 w-4 text-[#C8A24A]" aria-hidden="true" />
                Confirm Free Site Visit
              </button>
            </form>
          </div>

          {/* Right Column: Contact Details & Brand Info */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              {/* Brand Emblem */}
              <div className="inline-block rounded-2xl bg-black px-4 py-3 shadow-lg ring-1 ring-[#C8A24A]/45">
                <img
                  src={logoLockup}
                  alt="Shree Shyam Associates — Your Trusted Real Estate Partner"
                  loading="lazy"
                  width="320"
                  height="103"
                  className="h-auto w-64 object-contain sm:w-72"
                />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-white/80">
                &ldquo;We don&apos;t just sell properties. We sell comfort, lifestyle, and
                possibility.&rdquo; Dedicated to transparent real estate advisory across Gaur Yamuna
                City, Yamuna Expressway, and Greater Noida.
              </p>

              {/* Direct Contact Cards */}
              <div className="mt-7 space-y-4">
                <a
                  href="tel:+919953261272"
                  className="flex items-center gap-3.5 rounded-xl border border-white/15 bg-white/5 p-3.5 transition-colors hover:bg-white/10"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#4A9E3B] text-white">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-xs text-white/70">Phone &amp; WhatsApp</span>
                    <span className="text-base font-bold text-white">+91 99532 61272</span>
                  </div>
                </a>

                <a
                  href="https://www.shreeshyam-associates.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-xl border border-white/15 bg-white/5 p-3.5 transition-colors hover:bg-white/10"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#C8A24A]">
                    <Globe className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-xs text-white/70">Official Website</span>
                    <span className="text-base font-semibold text-white">
                      www.shreeshyam-associates.com
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-xl border border-white/15 bg-white/5 p-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#C8A24A]">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-xs text-white/70">Office Hours</span>
                    <span className="text-sm font-semibold text-white">
                      Mon – Sun: 9:30 AM – 7:30 PM
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 rounded-xl border border-white/15 bg-white/5 p-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#C8A24A]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-xs text-white/70">Advisory Lounge</span>
                    <span className="text-sm font-medium text-white/95">
                      Gaur Yamuna City, Yamuna Expressway, Greater Noida, UP
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="mt-8 border-t border-white/15 pt-6">
              <span className="text-xs font-semibold tracking-wider text-white/70 uppercase">
                Connect With Us
              </span>
              <div className="mt-3 flex items-center gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Shree Shyam Associates on Instagram"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition-all hover:border-[#C8A24A] hover:bg-[#C8A24A] hover:text-[#1A1F1C]"
                >
                  <Instagram className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Shree Shyam Associates on Facebook"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition-all hover:border-[#C8A24A] hover:bg-[#C8A24A] hover:text-[#1A1F1C]"
                >
                  <Facebook className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Watch Shree Shyam Associates property tours on YouTube"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition-all hover:border-[#C8A24A] hover:bg-[#C8A24A] hover:text-[#1A1F1C]"
                >
                  <Youtube className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/70 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Tech &amp; Trend. All rights reserved.
          </p>
          <p>RERA Registered Real Estate Advisory · Yamuna Expressway, Greater Noida</p>
        </div>
      </div>
    </footer>
  );
}
