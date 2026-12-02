import { useState } from 'react';
import { motion } from 'framer-motion';
import { VEHICLES } from '../data/vehicles';
import { VehicleCard } from './VehicleCard';

type FilterTab = 'All' | 'Sedan' | 'Hatchback' | 'SUV';

const FILTER_TABS: { key: FilterTab; label: string }[] = [
  { key: 'All', label: 'All Vehicles' },
  { key: 'SUV', label: 'SUVs & Crossovers' },
  { key: 'Sedan', label: 'Sedans' },
  { key: 'Hatchback', label: 'Hatchbacks' },
];

interface FleetSectionProps {
  onSelectVehicle: (vehicleName: string) => void;
}

export function FleetSection({ onSelectVehicle }: FleetSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');

  const filteredVehicles =
    activeFilter === 'All'
      ? VEHICLES
      : VEHICLES.filter((v) => v.filterGroup === activeFilter);

  return (
    <section
      id="cars"
      className="border-t border-white/10 bg-[#0D1015] py-20 text-white sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-amber-400">
              Our Car Collection
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Find the Car That Fits Your Drive
            </h2>
            <p className="mt-4 text-base text-zinc-400 sm:text-lg">
              From everyday comfort to powerful SUVs, choose a vehicle that suits
              your journey.
            </p>
          </motion.div>

          <div
            role="tablist"
            aria-label="Filter cars by category"
            className="flex shrink-0 flex-wrap gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`min-h-[44px] cursor-pointer whitespace-nowrap rounded-md border px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    isSelected
                      ? 'border-amber-500 bg-amber-500 text-zinc-950'
                      : 'border-white/15 bg-white/5 text-zinc-300 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredVehicles.map((vehicle, idx) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              index={idx}
              onSelectForForm={onSelectVehicle}
            />
          ))}
        </div>

        <p className="mt-8 border-t border-white/10 pt-5 text-xs text-zinc-500">
          Representative model images are shown for illustration. Vehicle
          availability, variant details, and rental arrangements are confirmed
          directly upon enquiry.
        </p>
      </div>
    </section>
  );
}
