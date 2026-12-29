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
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-[-0.03em] text-[var(--ink)]">
            From drop-off to decision
          </h2>
          <p className="text-sm text-[var(--ink-3)]">
            15-second walkthrough
          </p>
        </div>

        <AnimatedServiceDemo product={featuredProduct} />
      </div>
    </section>
  );
};
