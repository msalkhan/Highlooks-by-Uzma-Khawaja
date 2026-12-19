import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { ATELIER_SERVICES, type ServiceId } from '../data/atelierData';
import { EditorialImage } from './EditorialImage';

interface ServiceAccordionProps {
  onSelectService: (serviceId: ServiceId) => void;
}

export function ServiceAccordion({ onSelectService }: ServiceAccordionProps) {
  const [activeId, setActiveId] = useState<ServiceId>('balayage');
  const [lockedId, setLockedId] = useState<ServiceId | null>(null);

  const handleMouseEnter = (id: ServiceId) => {
    if (!lockedId) {
      setActiveId(id);
    }
  };

  const handleToggleClick = (id: ServiceId) => {
    if (lockedId === id) {
      setLockedId(null);
      return;
    }
    setActiveId(id);
    setLockedId(id);
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-20 lg:py-28 border-b border-[#D4AF7A]/15"
    >
      <div className="max-w-[1380px] mx-auto px-6 lg:px-10">
        {/* Section Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-14 lg:mb-16">
          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.14em] text-[#D4AF7A]">Curated Atelier Menu</p>
            <h2
              id="services-heading"
              className="mt-3 font-display text-4xl sm:text-5xl lg:text-[56px] font-normal leading-[1.04] text-[#F6F3EE]"
              style={{ textWrap: 'balance' }}
            >
              Five Core Specialties, Executed Without Compromise
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#B8B1A6] max-w-md lg:ml-auto">
              Hover or select any specialty below to explore craft details, inclusions, and
              transparent investment ranges.
            </p>
          </div>
        </div>

        {/* Interactive Full-Width Horizontal Service Accordion */}
        <div
          className="border-t border-[#D4AF7A]/25"
          onMouseLeave={() => {
            if (!lockedId) {
              setActiveId('balayage');
            }
          }}
        >
          {ATELIER_SERVICES.map((service) => {
            const isOpen = activeId === service.id;

            return (
              <div
                key={service.id}
                onMouseEnter={() => handleMouseEnter(service.id)}
                className={`border-b border-[#D4AF7A]/20 transition-colors duration-200 ${
                  isOpen ? 'bg-[#16161A]/85' : 'bg-transparent hover:bg-[#141418]/60'
                }`}
              >
                {/* Row Trigger Header */}
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`service-panel-${service.id}`}
                  onClick={() => handleToggleClick(service.id)}
                  className="w-full text-left px-4 sm:px-6 lg:px-8 py-6 sm:py-7 flex items-center justify-between gap-4 sm:gap-8 group"
                >
                  <div className="flex items-baseline gap-4 sm:gap-8 min-w-0">
                    <span
                      className={`font-display text-xl sm:text-2xl tabular-nums shrink-0 transition-colors duration-150 ${
                        isOpen ? 'text-[#D4AF7A]' : 'text-[#8A8378] group-hover:text-[#D4AF7A]'
                      }`}
                    >
                      {service.number}
                    </span>

                    <div className="min-w-0">
                      <h3
                        className={`font-display text-2xl sm:text-3xl lg:text-[38px] font-normal leading-tight transition-colors duration-150 ${
                          isOpen ? 'text-[#F6F3EE]' : 'text-[#F6F3EE]/85 group-hover:text-[#F6F3EE]'
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-[13px] text-[#8A8378] tracking-[0.04em]">
                        {service.category} · {service.duration}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-5 sm:gap-8 shrink-0">
                    <span className="hidden sm:inline-block text-sm sm:text-[15px] font-medium text-[#D4AF7A] tabular-nums whitespace-nowrap">
                      {service.priceRange}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-10 h-10 flex items-center justify-center border transition-colors duration-150 ${
                        isOpen
                          ? 'border-[#D4AF7A] text-[#D4AF7A]'
                          : 'border-[#D4AF7A]/25 text-[#B8B1A6] group-hover:border-[#D4AF7A]/60 group-hover:text-[#F6F3EE]'
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </div>
                </button>

                {/* Expandable Editorial Spread */}
                <div
                  id={`service-panel-${service.id}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 sm:px-6 lg:px-8 pb-8 sm:pb-10 pt-2">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch pt-6 border-t border-[#D4AF7A]/12">
                        {/* Editorial Photography Preview */}
                        <div className="lg:col-span-5">
                          <div className="aspect-[4/3] w-full overflow-hidden border border-[#D4AF7A]/20">
                            <EditorialImage
                              src={service.image}
                              alt={service.imageAlt}
                              fallbackTitle={service.title}
                              fallbackSubtitle={service.priceRange}
                              className="w-full h-full"
                              imgClassName={`${service.imagePosition ?? 'object-center'} hover:scale-[1.03]`}
                            />
                          </div>
                        </div>

                        {/* Service Craft Narrative & Booking Trigger */}
                        <div className="lg:col-span-7 flex flex-col justify-between">
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#D4AF7A]/12">
                              <p className="font-display italic text-xl sm:text-2xl text-[#F6F3EE]">
                                {service.summary}
                              </p>
                              <span className="sm:hidden text-sm font-medium text-[#D4AF7A] tabular-nums">
                                {service.priceRange}
                              </span>
                            </div>

                            <p className="mt-5 text-sm sm:text-[15px] leading-[1.75] text-[#B8B1A6]">
                              {service.details}
                            </p>

                            <div className="mt-6">
                              <p className="text-[11px] tracking-[0.14em] text-[#8A8378]">
                                Atelier Inclusions
                              </p>
                              <ul className="mt-3 space-y-2">
                                {service.inclusions.map((item) => (
                                  <li
                                    key={item}
                                    className="text-sm text-[#F6F3EE]/90 flex items-baseline gap-3"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="text-[#D4AF7A] text-xs select-none"
                                    >
                                      ·
                                    </span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="mt-8 pt-6 border-t border-[#D4AF7A]/12 flex flex-wrap items-center justify-between gap-4">
                            <div className="flex items-center gap-3 text-xs sm:text-[13px] text-[#B8B1A6] tabular-nums">
                              <span className="text-[#D4AF7A] font-medium">
                                {service.priceRange}
                              </span>
                              <span aria-hidden="true" className="text-[#D4AF7A]/40">
                                ·
                              </span>
                              <span>Session {service.duration}</span>
                            </div>

                            <button
                              type="button"
                              onClick={() => onSelectService(service.id)}
                              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-medium tracking-[0.12em] bg-[#D4AF7A] text-[#0F0F11] hover:bg-[#E2C294] transition-colors duration-150 whitespace-nowrap shrink-0"
                            >
                              <span>Book {service.shortTitle}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
