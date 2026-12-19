import { ArrowDownRight, ArrowUpRight, Star } from 'lucide-react';
import { ATELIER_INFO } from '../data/atelierData';
import { EditorialImage } from './EditorialImage';

interface EditorialHeroProps {
  onOpenBooking: () => void;
}

export function EditorialHero({ onOpenBooking }: EditorialHeroProps) {
  return (
    <section
      id="top"
      className="relative pt-24 pb-16 lg:pt-28 lg:pb-24 border-b border-[#D4AF7A]/15"
    >
      <div className="max-w-[1380px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Magazine-Cover Column */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2 lg:py-6">
            <div>
              {/* Unboxed Editorial Stamp (No Pills) */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] tracking-[0.06em] text-[#D4AF7A]">
                <span className="inline-flex items-center gap-1 font-medium tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-[#D4AF7A] text-[#D4AF7A]" aria-hidden="true" />
                  {ATELIER_INFO.rating}
                </span>
                <span aria-hidden="true" className="text-[#D4AF7A]/45">
                  ·
                </span>
                <span className="text-[#F6F3EE]/90 tabular-nums">
                  {ATELIER_INFO.reviewCount} Google Reviews
                </span>
                <span aria-hidden="true" className="text-[#D4AF7A]/45">
                  ·
                </span>
                <span className="text-[#B8B1A6]">DHA Phase 1, Islamabad</span>
              </div>

              {/* Oversized High-Contrast Serif Cover Title */}
              <h1
                className="mt-7 lg:mt-10 font-display font-normal text-[#F6F3EE] leading-[0.94] tracking-[-0.015em]"
                style={{
                  fontSize: 'clamp(3.15rem, 6.2vw, 5.75rem)',
                  textWrap: 'balance',
                }}
              >
                HIGHLOOKS
                <span className="block mt-2 lg:mt-3 italic font-normal text-[#D4AF7A] text-[0.54em] leading-[1.1] tracking-[0.01em]">
                  by Uzma Khawaja
                </span>
              </h1>

              {/* Editorial Manifesto Copy */}
              <p className="mt-7 lg:mt-9 max-w-xl text-[15px] sm:text-base leading-[1.75] text-[#B8B1A6]">
                An intimate hair color and beauty atelier in the heart of DHA Phase 1. Known for
                luminous hand-painted balayage, custom shade architecture personally guided by Uzma
                Khawaja, silk keratin restoration, editorial party makeup, and restorative manicure
                &amp; pedicure care.
              </p>

              {/* Dual Editorial CTAs */}
              <div className="mt-9 lg:mt-11 flex flex-wrap items-center gap-4 sm:gap-5">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-[13px] font-medium tracking-[0.1em] bg-[#D4AF7A] text-[#0F0F11] hover:bg-[#E3C596] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Book a Consultation</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-[13px] font-medium tracking-[0.1em] border border-[#D4AF7A]/35 text-[#F6F3EE] hover:border-[#D4AF7A] hover:text-[#D4AF7A] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Explore Menu</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Quiet Architectural Studio Details Strip */}
            <div className="mt-12 lg:mt-16 pt-6 border-t border-[#D4AF7A]/20 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-[11px] tracking-[0.12em] text-[#8A8378]">Atelier Address</p>
                <p className="mt-1.5 text-sm text-[#F6F3EE] leading-snug">
                  {ATELIER_INFO.addressLine1}
                </p>
                <p className="text-xs text-[#B8B1A6] mt-0.5">{ATELIER_INFO.clinicNote}</p>
              </div>

              <div>
                <p className="text-[11px] tracking-[0.12em] text-[#8A8378]">Hours</p>
                <p className="mt-1.5 text-sm text-[#F6F3EE] leading-snug tabular-nums">
                  {ATELIER_INFO.hours}
                </p>
                <p className="text-xs text-[#B8B1A6] mt-0.5">Private consultations by appointment</p>
              </div>

              <div>
                <p className="text-[11px] tracking-[0.12em] text-[#8A8378]">Direct Concierge</p>
                <a
                  href={`tel:${ATELIER_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                  className="mt-1.5 inline-block text-sm text-[#D4AF7A] hover:text-[#F6F3EE] transition-colors tabular-nums"
                >
                  {ATELIER_INFO.phoneDisplay}
                </a>
                <p className="text-xs text-[#B8B1A6] mt-0.5">WhatsApp &amp; Voice Inquiries</p>
              </div>
            </div>
          </div>

          {/* Right Magazine-Cover Full-Height Portrait Frame */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[440px] sm:min-h-[540px] lg:min-h-[620px] border border-[#D4AF7A]/25 p-2.5 bg-[#141418]">
              <div className="relative w-full h-full overflow-hidden">
                <EditorialImage
                  src={ATELIER_INFO.heroImage}
                  alt="High-fashion editorial portrait showcasing luminous warm honey-caramel dimensional balayage waves at Highlooks by Uzma Khawaja"
                  fallbackTitle="Signature Balayage & Color"
                  fallbackSubtitle="Highlooks by Uzma Khawaja"
                  className="w-full h-full"
                  imgClassName="object-top hover:scale-[1.03]"
                  priority
                />

                {/* Measured Editorial Contrast Scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0F11]/85 via-[#0F0F11]/20 to-transparent"
                />

                {/* Magazine Cover Caption */}
                <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] tracking-[0.14em] text-[#D4AF7A]">
                      Signature Color Study
                    </p>
                    <p className="font-display text-2xl sm:text-[26px] text-[#F6F3EE] leading-tight mt-0.5">
                      Dimensional Honey Caramel Balayage
                    </p>
                  </div>
                  <span className="text-xs text-[#F6F3EE]/80 tabular-nums whitespace-nowrap shrink-0">
                    Islamabad
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
