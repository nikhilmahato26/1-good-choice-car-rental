import { useEffect, useMemo, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Phone,
  Send,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { BUSINESS_CONFIG } from '../config/business';
import {
  ENQUIRY_CAR_OPTIONS,
  ENQUIRY_LOCATION_OPTIONS,
} from '../data/vehicles';
import type { RentalEnquiryFormValues } from '../types';
import { buildRentalEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

const phoneRegex = /^[+]?[\d\s()-]{10,20}$/;

const enquirySchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, 'Please enter your full name (at least 2 characters).')
      .max(80, 'Full name cannot exceed 80 characters.'),
    phoneNumber: z
      .string()
      .trim()
      .min(1, 'Phone number is required.')
      .refine((val) => {
        if (!phoneRegex.test(val)) return false;
        const digits = val.replace(/\D/g, '');
        return digits.length >= 10 && digits.length <= 15;
      }, 'Please enter a valid 10 to 15 digit phone number.'),
    preferredCar: z.string().min(1, 'Please choose a preferred car.'),
    pickupLocation: z.string().min(1, 'Please select a pickup location.'),
    startDate: z.string().min(1, 'Please select a rental start date.'),
    endDate: z.string().min(1, 'Please select a rental end date.'),
    additionalRequirements: z
      .string()
      .max(500, 'Additional requirements must be under 500 characters.')
      .optional(),
  })
  .superRefine((data, ctx) => {
    if (data.startDate && data.endDate && data.endDate < data.startDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['endDate'],
        message: 'Rental end date must not be before the start date.',
      });
    }
  });

interface RentalEnquiryFormProps {
  selectedCar: string;
}

export function RentalEnquiryForm({ selectedCar }: RentalEnquiryFormProps) {
  const [redirectUrl, setRedirectUrl] = useState<string | null>(null);

  const todayIso = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }, []);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RentalEnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: '',
      phoneNumber: '',
      preferredCar: selectedCar || 'Any Available Car',
      pickupLocation: 'Chandigarh',
      startDate: '',
      endDate: '',
      additionalRequirements: '',
    },
  });

  useEffect(() => {
    if (selectedCar) {
      setValue('preferredCar', selectedCar, { shouldValidate: true });
    }
  }, [selectedCar, setValue]);

  const startDateValue = watch('startDate');

  const onSubmit = (values: RentalEnquiryFormValues) => {
    const formattedMessage = buildRentalEnquiryMessage(values);
    const whatsappHref = buildWhatsAppUrl(formattedMessage);
    setRedirectUrl(whatsappHref);
    window.open(whatsappHref, '_blank', 'noopener,noreferrer');
  };

  const inputBaseClass =
    'mt-2 block w-full min-h-[46px] rounded-md border bg-[#0C0F14] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500/70';

  return (
    <section
      id="enquiry"
      className="bg-[#0A0C0F] py-20 text-white sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-amber-400">
                Self-Drive Rental Enquiry
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Ready to Get Behind the Wheel?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
                Tell us about your rental requirements and our team will connect
                with you.
              </p>

              <div className="mt-8 space-y-4 rounded-lg border border-white/10 bg-[#12161D] p-5 text-sm text-zinc-300">
                <div className="flex items-start gap-3">
                  <Calendar
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                    aria-hidden="true"
                  />
                  <p>
                    Your enquiry opens directly in WhatsApp with your vehicle,
                    dates, and pickup location pre-filled for quick discussion.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                    aria-hidden="true"
                  />
                  <p className="text-zinc-400">
                    Submitting this form sends an enquiry over WhatsApp. It does
                    not store details in an external database or automatically
                    confirm a booking.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-lg border border-white/10 bg-[#12161D] p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Prefer a Direct Call?
              </p>
              <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:gap-5">
                <a
                  href={`tel:${BUSINESS_CONFIG.phones.primary.tel}`}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-amber-400"
                >
                  <Phone className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.phones.primary.display}</span>
                </a>
                <a
                  href={`tel:${BUSINESS_CONFIG.phones.secondary.tel}`}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-amber-400"
                >
                  <Phone className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.phones.secondary.display}</span>
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="rounded-lg border border-white/10 bg-[#141820] p-6 shadow-2xl shadow-black/40 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                  >
                    Full Name <span className="text-amber-400">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    {...register('fullName')}
                    className={`${inputBaseClass} ${
                      errors.fullName
                        ? 'border-red-500/80 focus:border-red-500'
                        : 'border-white/15 focus:border-amber-500'
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phoneNumber"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                  >
                    Phone Number <span className="text-amber-400">*</span>
                  </label>
                  <input
                    id="phoneNumber"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 98XXXXXXXX"
                    aria-invalid={Boolean(errors.phoneNumber)}
                    {...register('phoneNumber')}
                    className={`${inputBaseClass} ${
                      errors.phoneNumber
                        ? 'border-red-500/80 focus:border-red-500'
                        : 'border-white/15 focus:border-amber-500'
                    }`}
                  />
                  {errors.phoneNumber && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.phoneNumber.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="preferredCar"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                  >
                    Preferred Car <span className="text-amber-400">*</span>
                  </label>
                  <select
                    id="preferredCar"
                    aria-invalid={Boolean(errors.preferredCar)}
                    {...register('preferredCar')}
                    className={`${inputBaseClass} ${
                      errors.preferredCar
                        ? 'border-red-500/80 focus:border-red-500'
                        : 'border-white/15 focus:border-amber-500'
                    }`}
                  >
                    {ENQUIRY_CAR_OPTIONS.map((car) => (
                      <option key={car} value={car}>
                        {car}
                      </option>
                    ))}
                  </select>
                  {errors.preferredCar && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.preferredCar.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="pickupLocation"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                  >
                    Pickup Location <span className="text-amber-400">*</span>
                  </label>
                  <select
                    id="pickupLocation"
                    aria-invalid={Boolean(errors.pickupLocation)}
                    {...register('pickupLocation')}
                    className={`${inputBaseClass} ${
                      errors.pickupLocation
                        ? 'border-red-500/80 focus:border-red-500'
                        : 'border-white/15 focus:border-amber-500'
                    }`}
                  >
                    {ENQUIRY_LOCATION_OPTIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                  {errors.pickupLocation && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.pickupLocation.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="startDate"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                  >
                    Rental Start Date <span className="text-amber-400">*</span>
                  </label>
                  <input
                    id="startDate"
                    type="date"
                    min={todayIso}
                    aria-invalid={Boolean(errors.startDate)}
                    {...register('startDate')}
                    className={`${inputBaseClass} [color-scheme:dark] ${
                      errors.startDate
                        ? 'border-red-500/80 focus:border-red-500'
                        : 'border-white/15 focus:border-amber-500'
                    }`}
                  />
                  {errors.startDate && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.startDate.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="endDate"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                  >
                    Rental End Date <span className="text-amber-400">*</span>
                  </label>
                  <input
                    id="endDate"
                    type="date"
                    min={startDateValue || todayIso}
                    aria-invalid={Boolean(errors.endDate)}
                    {...register('endDate')}
                    className={`${inputBaseClass} [color-scheme:dark] ${
                      errors.endDate
                        ? 'border-red-500/80 focus:border-red-500'
                        : 'border-white/15 focus:border-amber-500'
                    }`}
                  />
                  {errors.endDate && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.endDate.message}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="additionalRequirements"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                  >
                    Additional Requirements{' '}
                    <span className="font-normal normal-case text-zinc-500">
                      (Optional)
                    </span>
                  </label>
                  <textarea
                    id="additionalRequirements"
                    rows={3}
                    placeholder="Share preferred pickup timing, trip destination, or specific questions..."
                    aria-invalid={Boolean(errors.additionalRequirements)}
                    {...register('additionalRequirements')}
                    className={`${inputBaseClass} min-h-[96px] resize-y ${
                      errors.additionalRequirements
                        ? 'border-red-500/80 focus:border-red-500'
                        : 'border-white/15 focus:border-amber-500'
                    }`}
                  />
                  {errors.additionalRequirements && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.additionalRequirements.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-amber-500 px-6 py-3.5 text-sm font-semibold text-zinc-950 transition-colors duration-200 hover:bg-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Enquiry via WhatsApp</span>
                </button>
              </div>

              {redirectUrl && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-5 rounded-md border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-200"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <div className="space-y-2">
                      <p className="font-semibold text-white">
                        Redirecting you to WhatsApp with your enquiry details.
                      </p>
                      <p className="text-xs leading-relaxed text-emerald-100/80">
                        Please send the pre-filled message in WhatsApp to
                        connect with our team. Note that this enquiry is not an
                        automatically confirmed booking.
                      </p>
                      <a
                        href={redirectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded bg-emerald-500 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
                      >
                        <span>Open WhatsApp Chat</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
