import { FileCheck2, BadgeIndianRupee, CarFront, Leaf } from 'lucide-react';

const FEATURES = [
  {
    icon: FileCheck2,
    title: 'Verified Legal Titles',
    description:
      'Every project undergoes a 3-stage legal audit covering UP-RERA registration, mutation records, non-encumbrance certificates, and bank APF approvals before we list it.',
    highlight: '100% Clear Registry Track Record',
  },
  {
    icon: BadgeIndianRupee,
    title: 'Transparent Pricing',
    description:
      'Zero hidden brokerage surprises or inflated quotes. We share developer cost sheets upfront—including PLC, GST, and stamp duty estimates—before you commit.',
    highlight: 'Direct Developer Cost Sheets',
  },
  {
    icon: CarFront,
    title: 'End-to-End Site Visit Support',
    description:
      'Complimentary chauffeured site tours across Gaur Yamuna City & Yamuna Expressway, accompanied by a senior property advisor—followed by loan sanction, registry, and handover assistance.',
    highlight: 'Doorstep Pick-up to Possession',
  },
];

export default function WhyUsAndTestimonials() {
  return (
    <section id="why-us" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Why Choose Us */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#4A9E3B] uppercase">
            <Leaf className="h-3.5 w-3.5 text-[#C8A24A]" aria-hidden="true" />
            The Shree Shyam Promise
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#1A1F1C] sm:text-4xl">
            Why Families Trust Shree Shyam Associates
          </h2>
          <p className="mt-3 text-base text-[#1A1F1C]/75">
            Buying a home or plot is a generational milestone. Our advisory combines rigorous legal
            diligence with warm, zero-pressure personal guidance.
          </p>
        </div>

        {/* 3-Card Feature Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="flex flex-col rounded-xl border border-emerald-950/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-7"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B4D24] text-[#C8A24A] shadow-sm">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-serif text-xl font-bold text-[#1A1F1C]">
                  {feature.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#1A1F1C]/75">
                  {feature.description}
                </p>
                <div className="mt-5 border-t border-emerald-950/10 pt-4 text-xs font-semibold tracking-wide text-[#4A9E3B] uppercase">
                  {feature.highlight}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
