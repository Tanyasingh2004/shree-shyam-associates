import { useMemo, useState } from 'react';
import { Calculator, IndianRupee, Percent, CalendarClock } from 'lucide-react';

function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

function formatCompactINR(amount) {
  if (amount >= 10000000) {
    return `₹ ${(amount / 10000000).toFixed(2)} Cr`;
  }
  return `₹ ${(amount / 100000).toFixed(2)} Lakhs`;
}

export default function EmiCalculator({ onBookConsultation }) {
  const [loanAmount, setLoanAmount] = useState(8500000); // ₹ 85 Lakhs
  const [interestRate, setInterestRate] = useState(8.5); // 8.5% p.a.
  const [tenureYears, setTenureYears] = useState(20); // 20 Years

  const { emi, totalInterest, totalPayable, principalPct } = useMemo(() => {
    const monthlyRate = interestRate / 12 / 100;
    const months = tenureYears * 12;

    if (monthlyRate === 0) {
      const flatEmi = loanAmount / months;
      return {
        emi: flatEmi,
        totalInterest: 0,
        totalPayable: loanAmount,
        principalPct: 100,
      };
    }

    const factor = Math.pow(1 + monthlyRate, months);
    const calcEmi = (loanAmount * monthlyRate * factor) / (factor - 1);
    const calcTotal = calcEmi * months;
    const calcInterest = calcTotal - loanAmount;
    const pct = Math.round((loanAmount / calcTotal) * 100);

    return {
      emi: calcEmi,
      totalInterest: calcInterest,
      totalPayable: calcTotal,
      principalPct: pct,
    };
  }, [loanAmount, interestRate, tenureYears]);

  const loanProgress = ((loanAmount - 1000000) / (50000000 - 1000000)) * 100;
  const rateProgress = ((interestRate - 6.5) / (14 - 6.5)) * 100;
  const tenureProgress = ((tenureYears - 5) / (30 - 5)) * 100;

  return (
    <section
      id="emi-calculator"
      className="border-y border-emerald-950/10 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#4A9E3B] uppercase">
            <Calculator className="h-3.5 w-3.5 text-[#C8A24A]" aria-hidden="true" />
            Smart Financial Planning
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#1A1F1C] sm:text-4xl">
            Home Loan EMI Calculator
          </h2>
          <p className="mt-2 text-base text-[#1A1F1C]/75">
            Plan your monthly outflow transparently before visiting the site. We assist with
            pre-approved home loans across SBI, HDFC, ICICI &amp; Axis Bank.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 rounded-2xl border border-emerald-950/10 bg-[#F8FAF8] p-6 shadow-sm lg:grid-cols-12 lg:p-8">
          {/* Left Column: Interactive Sliders */}
          <div className="space-y-7 lg:col-span-7">
            {/* Loan Amount */}
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="emi-loan-amount"
                  className="flex items-center gap-2 text-sm font-semibold text-[#1A1F1C]"
                >
                  <IndianRupee className="h-4 w-4 text-[#4A9E3B]" aria-hidden="true" />
                  Loan Amount
                </label>
                <span className="rounded-lg bg-white px-3.5 py-1.5 text-sm font-bold text-[#14532D] ring-1 ring-[#1B4D24]/15">
                  {formatINR(loanAmount)}{' '}
                  <span className="text-xs font-medium text-[#1A1F1C]/60">
                    ({formatCompactINR(loanAmount)})
                  </span>
                </span>
              </div>
              <input
                id="emi-loan-amount"
                type="range"
                min={1000000}
                max={50000000}
                step={250000}
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                style={{
                  background: `linear-gradient(to right, #1B4D24 ${loanProgress}%, #D1E2D5 ${loanProgress}%)`,
                }}
                className="ssa-range"
              />
              <div className="mt-2 flex justify-between text-xs font-medium text-[#1A1F1C]/55">
                <span>₹ 10 Lakhs</span>
                <span>₹ 2.5 Cr</span>
                <span>₹ 5 Cr</span>
              </div>
            </div>

            {/* Interest Rate */}
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <label
                  htmlFor="emi-interest-rate"
                  className="flex items-center gap-2 text-sm font-semibold text-[#1A1F1C]"
                >
                  <Percent className="h-4 w-4 text-[#4A9E3B]" aria-hidden="true" />
                  Interest Rate (p.a.)
                </label>
                <span className="rounded-lg bg-white px-3.5 py-1.5 text-sm font-bold text-[#14532D] ring-1 ring-[#1B4D24]/15">
                  {interestRate.toFixed(2)}%
                </span>
              </div>
              <input
                id="emi-interest-rate"
                type="range"
                min={6.5}
                max={14}
                step={0.1}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                style={{
                  background: `linear-gradient(to right, #1B4D24 ${rateProgress}%, #D1E2D5 ${rateProgress}%)`,
                }}
                className="ssa-range"
              />
              <div className="mt-2 flex justify-between text-xs font-medium text-[#1A1F1C]/55">
                <span>6.5%</span>
                <span>10.25%</span>
                <span>14.0%</span>
              </div>
            </div>

            {/* Loan Tenure */}
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <label
                  htmlFor="emi-tenure"
                  className="flex items-center gap-2 text-sm font-semibold text-[#1A1F1C]"
                >
                  <CalendarClock className="h-4 w-4 text-[#4A9E3B]" aria-hidden="true" />
                  Loan Tenure
                </label>
                <span className="rounded-lg bg-white px-3.5 py-1.5 text-sm font-bold text-[#14532D] ring-1 ring-[#1B4D24]/15">
                  {tenureYears} Years ({tenureYears * 12} Months)
                </span>
              </div>
              <input
                id="emi-tenure"
                type="range"
                min={5}
                max={30}
                step={1}
                value={tenureYears}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                style={{
                  background: `linear-gradient(to right, #1B4D24 ${tenureProgress}%, #D1E2D5 ${tenureProgress}%)`,
                }}
                className="ssa-range"
              />
              <div className="mt-2 flex justify-between text-xs font-medium text-[#1A1F1C]/55">
                <span>5 Years</span>
                <span>15 Years</span>
                <span>30 Years</span>
              </div>
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-semibold text-[#1A1F1C]/65">Quick Presets:</span>
              {[
                { label: '2BHK Floor (₹60L)', amount: 6000000 },
                { label: '3BHK Property (₹1.15Cr)', amount: 11500000 },
                { label: 'Plot + Construction (₹2.5Cr)', amount: 25000000 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setLoanAmount(preset.amount)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    loanAmount === preset.amount
                      ? 'bg-[#1B4D24] text-white'
                      : 'bg-white text-[#1B4D24] ring-1 ring-[#1B4D24]/20 hover:bg-emerald-50'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Live Breakdown Output */}
          <div className="flex flex-col justify-between rounded-2xl bg-[#14532D] p-6 text-white shadow-lg lg:col-span-5 sm:p-7">
            <div>
              <span className="text-xs font-semibold tracking-widest text-[#C8A24A] uppercase">
                Estimated Monthly EMI
              </span>
              <div className="mt-2 font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {formatINR(emi)}
                <span className="ml-1.5 font-sans text-sm font-normal text-white/75">/mo</span>
              </div>

              {/* Visual Ratio Bar */}
              <div className="mt-6">
                <div className="mb-2 flex justify-between text-xs font-medium text-white/85">
                  <span>Principal ({principalPct}%)</span>
                  <span>Interest ({100 - principalPct}%)</span>
                </div>
                <div className="flex h-3 w-full overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full bg-[#4A9E3B] transition-all duration-300"
                    style={{ width: `${principalPct}%` }}
                  />
                  <div
                    className="h-full bg-[#C8A24A] transition-all duration-300"
                    style={{ width: `${100 - principalPct}%` }}
                  />
                </div>
              </div>

              {/* Summary Breakdown */}
              <dl className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="flex items-center gap-2 text-white/80">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#4A9E3B]" aria-hidden="true" />
                    Principal Amount
                  </dt>
                  <dd className="font-semibold text-white">{formatINR(loanAmount)}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="flex items-center gap-2 text-white/80">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#C8A24A]" aria-hidden="true" />
                    Total Interest
                  </dt>
                  <dd className="font-semibold text-white">{formatINR(totalInterest)}</dd>
                </div>
                <div className="flex items-center justify-between border-t border-white/15 pt-3 text-base">
                  <dt className="font-semibold text-white">Total Payable</dt>
                  <dd className="font-serif text-xl font-bold text-[#C8A24A]">
                    {formatINR(totalPayable)}
                  </dd>
                </div>
              </dl>
            </div>

            <button
              type="button"
              onClick={onBookConsultation}
              className="mt-7 flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-xl bg-[#C8A24A] px-5 py-3 text-sm font-bold text-[#1A1F1C] transition-colors hover:bg-[#D8B665]"
            >
              Get Pre-Approved Loan Assistance
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
