import {
  Car,
  ClipboardCheck,
  Compass,
  KeyRound,
  MapPin,
  PhoneCall,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { WHY_CHOOSE_US_ITEMS } from '../data/content';
import type { WhyChooseUsItem } from '../types';

const ICON_MAP: Record<WhyChooseUsItem['iconName'], typeof Car> = {
  car: Car,
  key: KeyRound,
  compass: Compass,
  clipboard: ClipboardCheck,
  mapPin: MapPin,
  phoneCall: PhoneCall,
};

export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="bg-[#F7F7F5] py-20 text-zinc-900 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-amber-700">
            Why Choose Us
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl">
            Your Car. Your Journey. Your Choice.
          </h2>
          <p className="mt-4 text-base text-zinc-600 sm:text-lg">
            Straightforward self-drive car rental options designed around clear
            communication and flexible travel across the Tricity region.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US_ITEMS.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-7 transition-all duration-300 hover:border-amber-600/60 hover:shadow-lg hover:shadow-zinc-900/5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-md bg-[#0A0C0F] text-amber-400 transition-colors group-hover:bg-amber-500 group-hover:text-zinc-950">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-medium text-zinc-400">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-semibold text-zinc-950">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
