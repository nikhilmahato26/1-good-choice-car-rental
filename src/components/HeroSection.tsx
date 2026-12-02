import { ArrowRight, ArrowUpRight, Car, Instagram, KeyRound, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import heroCarImg from '../assets/hero-car.webp';
import { BUSINESS_CONFIG } from '../config/business';

const HERO_FEATURES = [
  { label: 'Multiple Car Options', icon: Car },
  { label: 'Self-Drive Rentals', icon: KeyRound },
  { label: 'Convenient Enquiries', icon: MessageSquare },
];

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[90vh] items-center overflow-hidden bg-[#0A0C0F] pt-24 pb-14 sm:min-h-screen sm:pt-28 sm:pb-20"
    >
      <motion.div
        initial={{ scale: 1.05, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={heroCarImg}
          alt="Modern sedan cruising along a scenic northern India highway at dusk"
          className="h-full w-full object-cover object-[70%_center] sm:object-center"
          fetchPriority="high"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A0C0F] via-[#0A0C0F]/85 to-[#0A0C0F]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0C0F] via-transparent to-[#0A0C0F]/55"
        />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center gap-3 border-l-2 border-amber-500 pl-3.5"
          >
            <span className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-amber-400">
              SELF-DRIVE CAR RENTALS
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="font-display text-4xl font-bold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Your Drive.
            <br />
            <span className="text-amber-400">Your Rules.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg"
          >
            Choose your perfect car and enjoy the freedom of self-drive rentals
            across Chandigarh, Zirakpur, Panchkula and Mohali.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <a
              href="#cars"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('cars');
              }}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-amber-500 px-7 py-3.5 text-sm font-semibold text-zinc-950 transition-all duration-200 hover:bg-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <span>Explore Our Cars</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#enquiry"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('enquiry');
              }}
              className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-amber-400/70 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              Book Your Car
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-12 grid grid-cols-1 gap-3 border-t border-white/15 pt-7 sm:grid-cols-3 sm:gap-6"
          >
            {HERO_FEATURES.map(({ label, icon: Icon }) => (
              <div key={label} className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-amber-500/30 bg-amber-500/10 text-amber-400">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-sm font-medium text-zinc-200">
                  {label}
                </span>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="mt-6 pr-16 sm:pr-0"
          >
            <a
              href={BUSINESS_CONFIG.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-md border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors duration-200 hover:border-amber-400/60 hover:bg-white/10 hover:text-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:px-4"
            >
              <Instagram className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
              <span>Instagram</span>
              <span className="font-mono text-zinc-400">
                {BUSINESS_CONFIG.instagram.handle}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
