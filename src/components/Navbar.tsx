import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import brandLogo from '../assets/brand-logo.png';
import { BUSINESS_CONFIG, NAV_ITEMS } from '../config/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.sectionId);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled || mobileOpen
          ? 'border-b border-white/10 bg-[#0A0C0F]/95 backdrop-blur-md shadow-lg shadow-black/25'
          : 'bg-gradient-to-b from-[#0A0C0F]/85 via-[#0A0C0F]/45 to-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex min-w-0 items-center gap-2.5 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:gap-3"
        >
          <img
            src={brandLogo}
            alt={`${BUSINESS_CONFIG.name} emblem`}
            width={44}
            height={44}
            className="h-9 w-9 shrink-0 rounded-full object-contain ring-1 ring-amber-400/40 sm:h-11 sm:w-11"
          />
          <div className="flex min-w-0 flex-col">
            <span className="font-display text-xs font-bold leading-tight tracking-wider text-white sm:text-base">
              {BUSINESS_CONFIG.wordmark}
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-amber-400/90 sm:block">
              Self-Drive Car Rentals
            </span>
          </div>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <li key={item.sectionId}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.sectionId);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    isActive
                      ? 'text-amber-400'
                      : 'text-zinc-200 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-amber-400"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <a
            href={`tel:${BUSINESS_CONFIG.phones.primary.tel}`}
            className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-md bg-amber-500 px-3 py-2 text-xs font-semibold text-zinc-950 transition-colors duration-200 hover:bg-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
            <span>Call Now</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-white/10 bg-[#0A0C0F] lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-1 px-4 py-5 sm:px-6">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.sectionId;
                return (
                  <a
                    key={item.sectionId}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.sectionId);
                    }}
                    className={`flex min-h-[44px] items-center justify-between rounded-md px-3.5 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-amber-500/15 text-amber-400'
                        : 'text-zinc-200 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}

              <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-4 sm:grid-cols-2">
                <a
                  href={`tel:${BUSINESS_CONFIG.phones.primary.tel}`}
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/10"
                >
                  <Phone className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.phones.primary.display}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(BUSINESS_CONFIG.defaultWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-center rounded-md bg-amber-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-amber-400"
                >
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
