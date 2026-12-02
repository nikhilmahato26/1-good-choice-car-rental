import { ArrowUpRight, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import { BUSINESS_CONFIG } from '../config/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function ContactSection() {
  const whatsappHref = buildWhatsAppUrl(BUSINESS_CONFIG.defaultWhatsAppMessage);

  return (
    <section
      id="contact"
      className="bg-[#F7F7F5] py-20 text-zinc-900 sm:py-24"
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
            Contact {BUSINESS_CONFIG.name}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl">
            Let&apos;s Get You on the Road
          </h2>
          <p className="mt-4 text-base text-zinc-600 sm:text-lg">
            Reach out to {BUSINESS_CONFIG.name} directly by phone, email, or
            WhatsApp for self-drive car rental enquiries across{' '}
            {BUSINESS_CONFIG.serviceAreaText}.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-6"
          >
            <div>
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-[#0A0C0F] text-amber-400">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-zinc-950">
                Call Us
              </h3>
              <p className="mt-2 text-sm text-zinc-600">
                Speak directly with our team for vehicle enquiries.
              </p>
            </div>
            <div className="mt-5 space-y-2 border-t border-zinc-100 pt-4">
              <a
                href={`tel:${BUSINESS_CONFIG.phones.primary.tel}`}
                className="flex min-h-[40px] items-center font-mono text-sm font-semibold text-zinc-900 transition-colors hover:text-amber-700"
              >
                {BUSINESS_CONFIG.phones.primary.display}
              </a>
              <a
                href={`tel:${BUSINESS_CONFIG.phones.secondary.tel}`}
                className="flex min-h-[40px] items-center font-mono text-sm font-semibold text-zinc-900 transition-colors hover:text-amber-700"
              >
                {BUSINESS_CONFIG.phones.secondary.display}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-6"
          >
            <div>
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-[#0A0C0F] text-amber-400">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-zinc-950">
                Email Us
              </h3>
              <p className="mt-2 text-sm text-zinc-600">
                Send your rental dates or general questions by email.
              </p>
            </div>
            <div className="mt-5 border-t border-zinc-100 pt-4">
              <a
                href={`mailto:${BUSINESS_CONFIG.email}`}
                className="inline-flex min-h-[44px] items-center break-all text-sm font-semibold text-zinc-900 underline decoration-amber-500/70 underline-offset-4 transition-colors hover:text-amber-700"
              >
                {BUSINESS_CONFIG.email}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-6"
          >
            <div>
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-[#0A0C0F] text-amber-400">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-zinc-950">
                WhatsApp
              </h3>
              <p className="mt-2 text-sm text-zinc-600">
                Start a direct WhatsApp conversation on{' '}
                {BUSINESS_CONFIG.phones.primary.display}.
              </p>
            </div>
            <div className="mt-5 border-t border-zinc-100 pt-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-md bg-amber-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-400"
              >
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-6"
          >
            <div>
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-[#0A0C0F] text-amber-400">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-zinc-950">
                Service Areas
              </h3>
              <p className="mt-2 text-sm text-zinc-600">
                Self-drive rental enquiries across the Tricity region:
              </p>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2 border-t border-zinc-100 pt-4">
              {BUSINESS_CONFIG.serviceAreas.map((area) => (
                <li
                  key={area}
                  className="rounded border border-zinc-200 bg-[#F7F7F5] px-2.5 py-1 text-xs font-semibold text-zinc-800"
                >
                  {area}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.22 }}
          className="mt-5 flex flex-col items-start justify-between gap-5 rounded-lg border border-zinc-200 bg-white p-6 sm:flex-row sm:items-center"
        >
          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#0A0C0F] text-amber-400">
              <Instagram className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-xl font-semibold text-zinc-950">
                Instagram
              </h3>
              <p className="mt-0.5 text-sm text-zinc-600">
                Follow{' '}
                <span className="font-mono font-medium text-zinc-900">
                  {BUSINESS_CONFIG.instagram.handle}
                </span>{' '}
                for updates from {BUSINESS_CONFIG.name}.
              </p>
            </div>
          </div>

          <a
            href={BUSINESS_CONFIG.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-md bg-[#0A0C0F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-amber-500 hover:text-zinc-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 sm:w-auto"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            <span>Follow on Instagram</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
