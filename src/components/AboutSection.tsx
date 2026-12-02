import { ArrowRight, Compass } from 'lucide-react';
import { motion } from 'framer-motion';
import aboutImg from '../assets/about-lifestyle.webp';
import brandLogo from '../assets/brand-logo.png';
import { BUSINESS_CONFIG } from '../config/business';

const BODY_TYPES = ['Hatchbacks', 'Sedans', 'SUVs'] as const;

export function AboutSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      className="bg-[#F7F7F5] py-20 text-zinc-900 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-lg border border-zinc-300 bg-zinc-900 shadow-xl">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={aboutImg}
                  alt="Self-drive car parked along an urban boulevard overlook at golden hour"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-zinc-800 bg-[#0A0C0F] px-5 py-3.5 text-xs text-zinc-300">
                <div className="flex items-center gap-2.5">
                  <img
                    src={brandLogo}
                    alt={`${BUSINESS_CONFIG.name} emblem`}
                    width={28}
                    height={28}
                    className="h-7 w-7 rounded-full object-contain ring-1 ring-amber-400/40"
                  />
                  <span className="font-display font-semibold tracking-wide text-white">
                    {BUSINESS_CONFIG.name}
                  </span>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-amber-400">
                  Tricity Self-Drive
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.22em] text-amber-700">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>About {BUSINESS_CONFIG.name}</span>
            </div>

            <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl">
              More Freedom. Better Journeys.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-zinc-700 sm:text-lg">
              1 Good Choice Car Rental makes it easy to find a car for your next
              journey. Choose from a range of vehicles, from comfortable
              hatchbacks and sedans to powerful SUVs. We offer self-drive cars on
              a rental basis across Chandigarh, Zirakpur, Panchkula and Mohali.
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {BODY_TYPES.map((type) => (
                <span
                  key={type}
                  className="inline-flex items-center rounded-md border border-zinc-300 bg-white px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-wider text-zinc-800"
                >
                  {type}
                </span>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#cars"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('cars');
                }}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-[#0A0C0F] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
              >
                <span>View Vehicle Collection</span>
                <ArrowRight className="h-4 w-4 text-amber-400" aria-hidden="true" />
              </a>

              <a
                href="#enquiry"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('enquiry');
                }}
                className="inline-flex min-h-[48px] items-center rounded-md border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:border-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
              >
                Make an Enquiry
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
