import { Star } from 'lucide-react';
import { ATELIER_INFO, CLIENT_TESTIMONIALS } from '../data/atelierData';

export function EditorialTestimonials() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="py-20 lg:py-28 border-b border-[#D4AF7A]/15 bg-[#121216]"
    >
      <div className="max-w-[1380px] mx-auto px-6 lg:px-10">
        {/* Editorial Rating Masthead */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#D4AF7A]/20">
          <div>
            <p className="text-xs tracking-[0.14em] text-[#D4AF7A]">Client Chronicles</p>
            <h2
              id="reviews-heading"
              className="mt-3 font-display text-4xl sm:text-5xl lg:text-[54px] font-normal leading-[1.05] text-[#F6F3EE]"
              style={{ textWrap: 'balance' }}
            >
              Voices From the Chair
            </h2>
          </div>

          <div className="flex items-center gap-5">
            <div className="font-display text-5xl sm:text-6xl text-[#D4AF7A] leading-none tabular-nums">
              {ATELIER_INFO.rating}
            </div>
            <div>
              <div className="flex items-center gap-1" aria-label="4.4 out of 5 stars on Google">
                {[0, 1, 2, 3, 4].map((index) => (
                  <Star
                    key={index}
                    className={`w-3.5 h-3.5 ${
                      index < 4
                        ? 'fill-[#D4AF7A] text-[#D4AF7A]'
                        : 'fill-[#D4AF7A]/40 text-[#D4AF7A]'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-1.5 text-xs text-[#F6F3EE] tabular-nums">
                {ATELIER_INFO.reviewCount} Verified Google Reviews
              </p>
              <p className="text-xs text-[#8A8378]">DHA Phase 1 · Islamabad</p>
            </div>
          </div>
        </div>

        {/* Minimalist Magazine Pull-Quotes Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#D4AF7A]/20">
          {CLIENT_TESTIMONIALS.map((review, idx) => (
            <figure
              key={review.id}
              className={`py-10 lg:py-14 flex flex-col justify-between ${
                idx === 0 ? 'lg:pr-14' : 'lg:pl-14'
              }`}
            >
              <div>
                {/* Rating & Clean Unboxed Service Metadata */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#B8B1A6]">
                  <span
                    className="inline-flex items-center gap-1 text-[#D4AF7A]"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-3 h-3 fill-[#D4AF7A] text-[#D4AF7A]"
                        aria-hidden="true"
                      />
                    ))}
                  </span>
                  <span aria-hidden="true" className="text-[#D4AF7A]/40">
                    ·
                  </span>
                  <span className="text-[#F6F3EE]/90">{review.serviceTag}</span>
                  <span aria-hidden="true" className="text-[#D4AF7A]/40">
                    ·
                  </span>
                  <span className="text-[#D4AF7A] tabular-nums">{review.priceRange}</span>
                </div>

                {/* Oversized Magazine Pull-Quote */}
                <blockquote className="mt-7 font-display text-3xl sm:text-[34px] lg:text-[38px] font-normal italic leading-[1.28] text-[#F6F3EE]">
                  “{review.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-10 pt-5 border-t border-[#D4AF7A]/15 flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-[#F6F3EE] tracking-[0.04em]">
                    {review.author}
                  </p>
                  <p className="text-xs text-[#8A8378] mt-0.5">{review.credentials}</p>
                </div>
                <p className="text-xs text-[#B8B1A6] max-w-xs lg:text-right">{review.highlight}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
