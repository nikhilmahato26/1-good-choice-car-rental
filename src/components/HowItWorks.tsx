import {
  CarFront,
  FileText,
  Info,
  MessageSquare,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { HOW_IT_WORKS_STEPS } from '../data/content';
import type { ProcessStep } from '../types';

const STEP_ICONS: Record<ProcessStep['iconName'], typeof CarFront> = {
  carFront: CarFront,
  fileText: FileText,
  messageSquareCheck: MessageSquare,
};

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-y border-zinc-200 bg-white py-20 text-zinc-900 sm:py-24"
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
            Simple Enquiry Flow
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-3 text-base text-zinc-600 sm:text-lg">
            Three straightforward steps from choosing a car to coordinating
            directly with our team.
          </p>
        </motion.div>

        <div className="relative mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((step, idx) => {
            const Icon = STEP_ICONS[step.iconName];
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative rounded-lg border border-zinc-200 bg-[#F7F7F5] p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-bold text-amber-600">
                    {step.number}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-md border border-zinc-300 bg-white text-zinc-900">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-semibold text-zinc-950">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-lg border border-amber-300/80 bg-amber-50 px-5 py-4 text-sm text-zinc-800">
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
            aria-hidden="true"
          />
          <p>
            <strong className="font-semibold text-zinc-950">
              Enquiry Notice:
            </strong>{' '}
            Submitting an enquiry does not automatically confirm a booking. All
            vehicle availability and rental arrangements are discussed and
            confirmed directly with our team.
          </p>
        </div>
      </div>
    </section>
  );
}
