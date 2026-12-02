import { ArrowUpRight, FileEdit } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Vehicle } from '../types';
import { buildVehicleEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

interface VehicleCardProps {
  vehicle: Vehicle;
  index: number;
  onSelectForForm?: (vehicleName: string) => void;
}

export function VehicleCard({
  vehicle,
  index,
  onSelectForForm,
}: VehicleCardProps) {
  const whatsappUrl = buildWhatsAppUrl(
    buildVehicleEnquiryMessage(vehicle.name)
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.3) }}
      className="group flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#141820] transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-2xl hover:shadow-black/50"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900">
        <img
          src={vehicle.image}
          alt={vehicle.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141820]/70 via-transparent to-black/25"
        />
        <span className="absolute left-3.5 top-3.5 rounded border border-white/15 bg-[#0A0C0F]/85 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-amber-400 backdrop-blur-sm">
          {vehicle.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="font-display text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-amber-400">
            {vehicle.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            {vehicle.description}
          </p>
        </div>

        <div className="mt-5 flex items-center gap-2.5 border-t border-white/10 pt-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-md bg-amber-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors duration-200 hover:bg-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <span>Enquire Now</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>

          {onSelectForForm && (
            <button
              type="button"
              onClick={() => onSelectForForm(vehicle.name)}
              title={`Pre-fill enquiry form with ${vehicle.name}`}
              aria-label={`Pre-fill enquiry form with ${vehicle.name}`}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-white/15 bg-white/5 text-zinc-300 transition-colors hover:border-amber-400/50 hover:text-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <FileEdit className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
