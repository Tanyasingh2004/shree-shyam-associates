import { useEffect, useRef, useState } from 'react';
import { Award, Users, Building, ShieldCheck } from 'lucide-react';

const STATS = [
  {
    icon: Award,
    target: 15,
    suffix: '+',
    label: 'Years Experience',
    sub: 'Trusted NCR Advisory',
  },
  {
    icon: Users,
    target: 500,
    suffix: '+',
    label: 'Happy Families',
    sub: 'Living in Dream Homes',
  },
  {
    icon: Building,
    target: 25,
    suffix: '+',
    label: 'Completed Projects',
    sub: 'Properties, Residences & Plots',
  },
  {
    icon: ShieldCheck,
    target: null,
    display: '100%',
    label: 'RERA Registered',
    sub: 'UP-RERA Verified',
  },
];

function AnimatedNumber({ target, suffix = '', fallbackDisplay }) {
  const [value, setValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (target === null) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setValue(target);
      setHasAnimated(true);
      return undefined;
    }

    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 1100;
          const start = performance.now();

          const step = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(target * eased));
            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };

          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, hasAnimated]);

  if (target === null) {
    return <span>{fallbackDisplay}</span>;
  }

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export default function TrustBar() {
  return (
    <section id="about" aria-label="Trust and credibility metrics" className="scroll-mt-24 py-4">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-sm sm:p-7 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-emerald-950/10">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex flex-col items-center px-3 py-2 text-center sm:px-6"
              >
                <span className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8FAF8] text-[#1B4D24] ring-1 ring-[#C8A24A]/35">
                  <Icon className="h-5 w-5 text-[#4A9E3B]" aria-hidden="true" />
                </span>
                <div className="font-serif text-3xl font-bold tracking-tight text-[#14532D] sm:text-4xl">
                  <AnimatedNumber
                    target={stat.target}
                    suffix={stat.suffix}
                    fallbackDisplay={stat.display}
                  />
                </div>
                <div className="mt-1 text-sm font-bold text-[#1A1F1C]">{stat.label}</div>
                <div className="mt-0.5 text-xs text-[#1A1F1C]/65">{stat.sub}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
