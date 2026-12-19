import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PRICING_TIERS, type ServiceId } from '../data/atelierData';

interface PricingTiersProps {
  onSelectTier: (serviceId: ServiceId) => void;
}

export function PricingTiers({ onSelectTier }: PricingTiersProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="py-20 lg:py-28 border-b border-[#D4AF7A]/15"
    >
      <div className="max-w-[1380px] mx-auto px-6 lg:px-10">
        {/* Section Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-14 lg:mb-16">
          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.14em] text-[#D4AF7A]">Transparent Atelier Tiers</p>
            <h2
              id="pricing-heading"
              className="mt-3 font-display text-4xl sm:text-5xl lg:text-[54px] font-normal leading-[1.05] text-[#F6F3EE]"
              style={{ textWrap: 'balance' }}
            >
              Curated Investment Guide
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#B8B1A6] max-w-md lg:ml-auto">
              Clear starting ranges before you sit in the chair. Final quotes are always confirmed
              during your personal consultation.
            </p>
          </div>
        </div>

        {/* Single-Elevation Dark-Glass Pricing Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {PRICING_TIERS.map((tier, index) => (
            <motion.article
              key={tier.id}
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: prefersReducedMotion ? 0 : index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`flex flex-col justify-between p-7 sm:p-8 backdrop-blur-md transition-colors duration-200 ${
                tier.featured
                  ? 'bg-[#18171C]/95 border border-[#D4AF7A]/55'
                  : 'bg-[#151519]/90 border border-[#D4AF7A]/20 hover:border-[#D4AF7A]/40'
              }`}
            >
              <div>
                {/* Quiet Text Kicker (No Pill Badges) */}
                <p className="text-xs tracking-[0.12em] text-[#D4AF7A]">{tier.tierLabel}</p>

                <h3 className="mt-3 font-display text-3xl sm:text-[34px] font-normal text-[#F6F3EE] leading-tight">
                  {tier.title}
                </h3>

                <p className="mt-3 font-display text-2xl sm:text-[28px] text-[#D4AF7A] tabular-nums">
                  {tier.priceRange}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#B8B1A6]">{tier.subtitle}</p>

                {/* Hairline Itemized Price Breakdown */}
                <div className="mt-7 pt-5 border-t border-[#D4AF7A]/15 space-y-4">
                  {tier.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-baseline justify-between gap-4 text-sm"
                    >
                      <span className="text-[#F6F3EE]/90">{item.name}</span>
                      <span className="text-[#D4AF7A] tabular-nums whitespace-nowrap shrink-0">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#D4AF7A]/15">
                <p className="text-xs text-[#8A8378] leading-relaxed">{tier.note}</p>
                <button
                  type="button"
                  onClick={() => onSelectTier(tier.serviceId)}
                  className={`mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-medium tracking-[0.12em] transition-colors duration-150 whitespace-nowrap ${
                    tier.featured
                      ? 'bg-[#D4AF7A] text-[#0F0F11] hover:bg-[#E3C596]'
                      : 'border border-[#D4AF7A]/35 text-[#F6F3EE] hover:border-[#D4AF7A] hover:text-[#D4AF7A]'
                  }`}
                >
                  <span>Reserve {tier.title}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
