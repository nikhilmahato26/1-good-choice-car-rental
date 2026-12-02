import { ArrowUpRight, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { SERVICE_LOCATIONS } from '../data/content';
import { buildLocationEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export function LocationsSection() {
  return (
    <section
      id="locations"
      className="relative overflow-hidden border-t border-white/10 bg-[#101319] py-20 text-white sm:py-28"
    >
      {/* Subtle geometric highway-grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-amber-400">
              Service Locations
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Find Your Ride Across the Tricity
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              1 Good Choice Car Rental offers self-drive car rental enquiries
              across Chandigarh, Zirakpur, Panchkula and Mohali.
            </p>
          </motion.div>

          {/* Minimalist schematic Tricity connectivity diagram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="rounded-lg border border-white/10 bg-[#0A0C0F]/90 p-5">
              <div className="mb-2 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                <span>Tricity Coverage Schematic</span>
                <span className="text-amber-400">4 Areas Served</span>
              </div>
              <svg
                viewBox="0 0 360 130"
                className="h-28 w-full"
                role="img"
                aria-label="Schematic illustration connecting Chandigarh, Mohali, Panchkula, and Zirakpur"
              >
                <line
                  x1="65"
                  y1="82"
                  x2="160"
                  y2="38"
                  stroke="#F59E0B"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <line
                  x1="160"
                  y1="38"
                  x2="290"
                  y2="46"
                  stroke="#F59E0B"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <line
                  x1="160"
                  y1="38"
                  x2="215"
                  y2="98"
                  stroke="#F59E0B"
                  strokeOpacity="0.6"
                  strokeWidth="1.5"
                />
                <line
                  x1="65"
                  y1="82"
                  x2="215"
                  y2="98"
                  stroke="#FFFFFF"
                  strokeOpacity="0.2"
                  strokeWidth="1.2"
                />
                <line
                  x1="290"
                  y1="46"
                  x2="215"
                  y2="98"
                  stroke="#FFFFFF"
                  strokeOpacity="0.2"
                  strokeWidth="1.2"
                />

                {[
                  { x: 160, y: 38, label: 'Chandigarh', lx: 160, ly: 20 },
                  { x: 65, y: 82, label: 'Mohali', lx: 65, ly: 108 },
                  { x: 290, y: 46, label: 'Panchkula', lx: 290, ly: 26 },
                  { x: 215, y: 98, label: 'Zirakpur', lx: 215, ly: 120 },
                ].map((node) => (
                  <g key={node.label}>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="11"
                      fill="#F59E0B"
                      fillOpacity="0.16"
                    />
                    <circle cx={node.x} cy={node.y} r="4.5" fill="#F59E0B" />
                    <text
                      x={node.lx}
                      y={node.ly}
                      textAnchor="middle"
                      fill="#E4E4E7"
                      fontSize="11"
                      fontFamily="Space Grotesk, sans-serif"
                      fontWeight="600"
                    >
                      {node.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_LOCATIONS.map((loc, idx) => {
            const whatsappHref = buildWhatsAppUrl(
              buildLocationEnquiryMessage(loc.name)
            );
            return (
              <motion.div
                key={loc.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="group flex flex-col justify-between rounded-lg border border-white/10 bg-[#151A23] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/50"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-md border border-amber-500/30 bg-amber-500/10 text-amber-400">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                      {loc.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-semibold text-white">
                    {loc.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {loc.summary}
                  </p>
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:border-amber-500 hover:bg-amber-500 hover:text-zinc-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <span>Enquire Now</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
