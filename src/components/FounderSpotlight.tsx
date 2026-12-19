import { ArrowUpRight } from 'lucide-react';
import { ATELIER_INFO, type ServiceId } from '../data/atelierData';
import { EditorialImage } from './EditorialImage';

interface FounderSpotlightProps {
  onBookConsultation: (serviceId?: ServiceId) => void;
}

const CONSULTATION_PILLARS = [
  {
    number: '01.',
    title: 'Listening Before Mixing',
    body: 'Uzma personally sits with every color client to understand your inspiration, daily styling routine, and undertone before selecting a single pigment.',
  },
  {
    number: '02.',
    title: 'Vibrant, Even Color Precision',
    body: 'Each balayage and full-color formulation is mapped section by section so lift stays uniform from root melt to ends, delivering luminous, even tone without brassiness.',
  },
  {
    number: '03.',
    title: 'A Calm, Well-Kept Sanctuary',
    body: 'Tucked inside Headlines Hair & Beauty Clinic in DHA Phase 1, the studio pairs attentive, courteous staff with quiet architectural elegance.',
  },
];

export function FounderSpotlight({ onBookConsultation }: FounderSpotlightProps) {
  return (
    <section
      id="consultation"
      aria-labelledby="founder-heading"
      className="py-20 lg:py-28 border-b border-[#D4AF7A]/15 bg-[#131317]"
    >
      <div className="max-w-[1380px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Architectural Visual Spread */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="relative flex-1 min-h-[380px] lg:min-h-[540px] border border-[#D4AF7A]/25 p-2.5 bg-[#0F0F11]">
              <div className="relative w-full h-full overflow-hidden">
                <EditorialImage
                  src={ATELIER_INFO.interiorImage}
                  alt="Highlooks by Uzma Khawaja dark obsidian and champagne-gold luxury salon interior in DHA Phase 1, Islamabad"
                  fallbackTitle="The DHA Phase 1 Atelier"
                  fallbackSubtitle="Inside Headlines Hair & Beauty Clinic"
                  className="w-full h-full"
                  imgClassName="hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0F11]/80 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-[11px] tracking-[0.14em] text-[#D4AF7A]">
                    Sector F · DHA Phase 1, Islamabad
                  </p>
                  <p className="font-display text-2xl text-[#F6F3EE] mt-1">
                    Inside Headlines Hair &amp; Beauty Clinic
                  </p>
                </div>
              </div>
            </div>

            {/* Quiet Quantitative Atelier Fact Row */}
            <div className="grid grid-cols-3 gap-6 pt-5 border-t border-[#D4AF7A]/20">
              <div>
                <p className="font-display text-3xl sm:text-4xl text-[#D4AF7A] tabular-nums">
                  {ATELIER_INFO.rating}★
                </p>
                <p className="mt-1 text-xs text-[#B8B1A6]">Google Client Rating</p>
              </div>
              <div>
                <p className="font-display text-3xl sm:text-4xl text-[#F6F3EE] tabular-nums">
                  {ATELIER_INFO.reviewCount}
                </p>
                <p className="mt-1 text-xs text-[#B8B1A6]">Verified Local Reviews</p>
              </div>
              <div>
                <p className="font-display text-3xl sm:text-4xl text-[#F6F3EE] tabular-nums">
                  8 PM
                </p>
                <p className="mt-1 text-xs text-[#B8B1A6]">Open Daily Until</p>
              </div>
            </div>
          </div>

          {/* Right Editorial Founder Narrative */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs tracking-[0.14em] text-[#D4AF7A]">Founder’s Spotlight</p>
              <h2
                id="founder-heading"
                className="mt-3 font-display text-4xl sm:text-5xl lg:text-[54px] font-normal leading-[1.05] text-[#F6F3EE]"
                style={{ textWrap: 'balance' }}
              >
                The Uzma Khawaja{' '}
                <span className="italic text-[#D4AF7A]">Consultation</span>
              </h2>

              <p className="mt-6 text-[15px] sm:text-base leading-[1.8] text-[#B8B1A6]">
                Great hair color is never pulled off a generic swatch chart. At Highlooks, Uzma
                Khawaja leads every major transformation personally, taking unhurried time to
                translate your vision into a tailored shade that flatters your complexion, moves
                naturally in Islamabad daylight, and keeps your hair healthy long after you leave
                the chair.
              </p>

              {/* Hairline Editorial Pillars (Zero Cards-Within-Cards) */}
              <div className="mt-10 border-t border-[#D4AF7A]/20">
                {CONSULTATION_PILLARS.map((pillar) => (
                  <div
                    key={pillar.number}
                    className="py-5 border-b border-[#D4AF7A]/15 grid grid-cols-12 gap-4 items-baseline"
                  >
                    <span className="col-span-2 sm:col-span-1 font-display text-lg text-[#D4AF7A] tabular-nums">
                      {pillar.number}
                    </span>
                    <div className="col-span-10 sm:col-span-11">
                      <h3 className="font-display text-2xl text-[#F6F3EE] font-normal">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#B8B1A6]">
                        {pillar.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onBookConsultation('balayage')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-[13px] font-medium tracking-[0.1em] bg-[#D4AF7A] text-[#0F0F11] hover:bg-[#E3C596] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Reserve Your Shade Consultation</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="text-xs text-[#8A8378]">
                Direct 1-on-1 guidance · DHA Phase 1
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
