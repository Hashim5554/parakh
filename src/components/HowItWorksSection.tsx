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
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-10 max-w-xl text-center"
        >
          <p className="text-xs font-semibold text-[var(--accent-verify-ink)]">
            Interactive Demo
          </p>
          <h2 className="mt-2 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)]">
            How it works in 15 seconds
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <AnimatedServiceDemo product={featuredProduct} />
        </motion.div>
      </div>
    </section>
  );
};
