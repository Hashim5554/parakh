import React from 'react';
import { motion } from 'framer-motion';
import { VerifiedProduct } from '../types/parakh';
import { AnimatedServiceDemo } from './AnimatedServiceDemo';

interface HowItWorksSectionProps {
  featuredProduct: VerifiedProduct;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({
  featuredProduct,
}) => {
  return (
    <section
      id="demo"
      className="border-b border-[var(--line)] bg-[var(--bg)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-3)]">
              How it works
            </p>
            <h2 className="mt-2 text-[clamp(1.9rem,3.6vw,2.75rem)] font-bold tracking-[-0.035em] text-[var(--ink)]">
              Four steps. Zero guesswork.
            </h2>
          </div>
          <p className="text-sm text-[var(--ink-3)]">
            15-second walkthrough
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <AnimatedServiceDemo product={featuredProduct} />
        </motion.div>
      </div>
    </section>
  );
};
