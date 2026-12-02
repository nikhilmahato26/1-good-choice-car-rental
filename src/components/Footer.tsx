import { ArrowUpRight, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import brandLogo from '../assets/brand-logo.png';
import { BUSINESS_CONFIG, NAV_ITEMS } from '../config/business';
import { VEHICLES } from '../data/vehicles';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface FooterProps {
  onSelectVehicle?: (vehicleName: string) => void;
}

export function Footer({ onSelectVehicle }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(BUSINESS_CONFIG.defaultWhatsAppMessage);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#07080A] pb-24 pt-16 text-zinc-300 sm:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src={brandLogo}
                alt={`${BUSINESS_CONFIG.name} emblem`}
                width={48}
                height={48}
                className="h-12 w-12 rounded-full object-contain ring-1 ring-amber-400/40"
              />
              <div>
                <p className="font-display text-base font-bold tracking-wider text-white">
                  {BUSINESS_CONFIG.wordmark}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-400">
                  Self-Drive Car Rentals
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-zinc-400">
              Self-drive cars available on a rental basis across{' '}
              {BUSINESS_CONFIG.serviceAreaText}. Explore hatchbacks, sedans,
              and SUVs tailored to your travel plans.
            </p>

            <p className="mt-4 font-display text-sm font-semibold tracking-wide text-amber-400">
              {BUSINESS_CONFIG.tagline}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-amber-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-400"
              >
                <span>WhatsApp Enquiry</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS_CONFIG.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow ${BUSINESS_CONFIG.name} on Instagram`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-amber-400/60 hover:text-amber-400"
              >
                <Instagram className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.sectionId}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.sectionId);
                    }}
                    className="inline-block py-1 text-zinc-400 transition-colors hover:text-amber-400"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#enquiry"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('enquiry');
                  }}
                  className="inline-block py-1 text-zinc-400 transition-colors hover:text-amber-400"
                >
                  Rental Enquiry
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Vehicle Collection
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2 lg:grid-cols-1">
              {VEHICLES.map((vehicle) => (
                <li key={vehicle.id}>
                  <button
                    type="button"
                    onClick={() => {
                      if (onSelectVehicle) {
                        onSelectVehicle(vehicle.name);
                      } else {
                        scrollTo('cars');
                      }
                    }}
                    className="cursor-pointer py-0.5 text-left text-zinc-400 transition-colors hover:text-amber-400"
                  >
                    {vehicle.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Contact &amp; Areas
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${BUSINESS_CONFIG.phones.primary.tel}`}
                  className="flex items-center gap-2.5 text-zinc-300 transition-colors hover:text-amber-400"
                >
                  <Phone className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.phones.primary.display}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${BUSINESS_CONFIG.phones.secondary.tel}`}
                  className="flex items-center gap-2.5 text-zinc-300 transition-colors hover:text-amber-400"
                >
                  <Phone className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.phones.secondary.display}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS_CONFIG.email}`}
                  className="flex items-center gap-2.5 break-all text-zinc-300 transition-colors hover:text-amber-400"
                >
                  <Mail className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_CONFIG.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-zinc-300 transition-colors hover:text-amber-400"
                >
                  <Instagram className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.instagram.handle}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 pt-1 text-zinc-400">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <span>{BUSINESS_CONFIG.serviceAreas.join(' • ')}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-xs text-zinc-500 sm:flex-row sm:items-center sm:pr-40">
          <p>
            &copy; {currentYear} {BUSINESS_CONFIG.name}. All rights reserved.
          </p>
          <p>
            Self-Drive Car Rentals &bull;{' '}
            {BUSINESS_CONFIG.serviceAreas.join(', ')}
          </p>
        </div>
      </div>
    </footer>
  );
}
