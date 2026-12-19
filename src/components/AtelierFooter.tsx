import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react';
import { ATELIER_INFO } from '../data/atelierData';

interface AtelierFooterProps {
  onOpenBooking: () => void;
}

export function AtelierFooter({ onOpenBooking }: AtelierFooterProps) {
  return (
    <footer className="bg-[#0B0B0D] pt-16 lg:pt-24 pb-12">
      <div className="max-w-[1380px] mx-auto px-6 lg:px-10">
        {/* Top Architectural Closing Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[#D4AF7A]/20 items-end">
          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.14em] text-[#D4AF7A]">
              DHA Phase 1 · Islamabad
            </p>
            <h2
              className="mt-3 font-display text-4xl sm:text-5xl lg:text-[56px] font-normal text-[#F6F3EE] leading-[1.04]"
              style={{ textWrap: 'balance' }}
            >
              Begin Your Next Transformation in Calm, Editorial Comfort
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-4">
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-[13px] font-medium tracking-[0.1em] bg-[#D4AF7A] text-[#0F0F11] hover:bg-[#E3C596] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Book a Consultation</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Studio Details Grid */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-[#D4AF7A]/15">
          <div className="md:col-span-4">
            <p className="font-display text-2xl tracking-[0.22em] text-[#F6F3EE]">
              {ATELIER_INFO.wordmark}
            </p>
            <p className="font-display italic text-lg text-[#D4AF7A] mt-0.5">
              by {ATELIER_INFO.founder}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#B8B1A6] max-w-sm">
              Bespoke hair color, signature balayage, silk keratin smoothing, evening party makeup,
              and luxury manicure &amp; pedicure rituals in DHA Phase 1, Islamabad.
            </p>
          </div>

          <div className="md:col-span-4 space-y-4">
            <p className="text-xs tracking-[0.14em] text-[#8A8378]">Visit the Atelier</p>
            <div className="flex items-start gap-3 text-sm text-[#F6F3EE]/90">
              <MapPin className="w-4 h-4 text-[#D4AF7A] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p>{ATELIER_INFO.addressLine1}</p>
                <p>{ATELIER_INFO.addressLine2}</p>
                <p className="text-xs text-[#B8B1A6] mt-1">{ATELIER_INFO.clinicNote}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm text-[#F6F3EE]/90">
              <Clock className="w-4 h-4 text-[#D4AF7A] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="tabular-nums">{ATELIER_INFO.hours}</p>
                <p className="text-xs text-[#B8B1A6] mt-0.5">Walk-ins &amp; scheduled bookings</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 space-y-4">
            <p className="text-xs tracking-[0.14em] text-[#8A8378]">Direct Concierge</p>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#D4AF7A] shrink-0" aria-hidden="true" />
              <a
                href={`tel:${ATELIER_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                className="text-sm text-[#F6F3EE] hover:text-[#D4AF7A] transition-colors tabular-nums"
              >
                {ATELIER_INFO.phoneDisplay}
              </a>
            </div>
            <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#B8B1A6]">
              <a href="#services" className="hover:text-[#D4AF7A] transition-colors">
                Services
              </a>
              <a href="#consultation" className="hover:text-[#D4AF7A] transition-colors">
                Consultation
              </a>
              <a href="#pricing" className="hover:text-[#D4AF7A] transition-colors">
                Pricing
              </a>
              <a href="#reviews" className="hover:text-[#D4AF7A] transition-colors">
                Reviews
              </a>
            </div>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#8A8378]">
          <p>© {new Date().getFullYear()} Highlooks by Uzma Khawaja. All rights reserved.</p>
          <p className="tabular-nums">
            4.4★ Google Rating · 300+ Reviews · DHA Phase 1, Islamabad
          </p>
        </div>
      </div>
    </footer>
  );
}
