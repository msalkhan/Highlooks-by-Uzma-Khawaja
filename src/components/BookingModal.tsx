import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Check, Clock, Copy, MessageCircle, X } from 'lucide-react';
import {
  ATELIER_INFO,
  ATELIER_SERVICES,
  TIME_SLOTS_BEFORE_8PM,
  type ServiceId,
} from '../data/atelierData';

interface BookingModalProps {
  isOpen: boolean;
  initialServiceId: ServiceId;
  onClose: () => void;
}

function getDefaultDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingModal({ isOpen, initialServiceId, onClose }: BookingModalProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceId>(initialServiceId);
  const [shadeOption, setShadeOption] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>(getDefaultDate);
  const [selectedTime, setSelectedTime] = useState<string>(TIME_SLOTS_BEFORE_8PM[2].value);
  const [clientName, setClientName] = useState<string>('');
  const [visionNotes, setVisionNotes] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [nameError, setNameError] = useState<string>('');

  const selectedService = useMemo(
    () =>
      ATELIER_SERVICES.find((item) => item.id === selectedServiceId) ?? ATELIER_SERVICES[0],
    [selectedServiceId]
  );

  useEffect(() => {
    setSelectedServiceId(initialServiceId);
  }, [initialServiceId]);

  useEffect(() => {
    setShadeOption(selectedService.consultationOptions[0] ?? '');
  }, [selectedService]);

  useEffect(() => {
    if (!isOpen) return;
    setSubmitted(false);
    setCopied(false);
    setNameError('');

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const formattedDate = useMemo(() => {
    if (!selectedDate) return 'Flexible Date';
    const parsed = new Date(`${selectedDate}T12:00:00`);
    if (Number.isNaN(parsed.getTime())) return selectedDate;
    return parsed.toLocaleDateString('en-PK', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  }, [selectedDate]);

  const whatsappMessage = useMemo(() => {
    const greetingName = clientName.trim() ? `My name is ${clientName.trim()}. ` : '';
    const lines = [
      `Hello Highlooks by Uzma Khawaja, ${greetingName}I would like to book an appointment / consultation:`,
      `• Service: ${selectedService.title} (${selectedService.priceRange})`,
      `• Preference / Shade Direction: ${shadeOption || 'Personal Recommendation'}`,
      `• Preferred Date & Time: ${formattedDate} at ${selectedTime} (before 8:00 PM)`,
    ];
    if (visionNotes.trim()) {
      lines.push(`• Notes: ${visionNotes.trim()}`);
    }
    lines.push('Location: DHA Phase 1, Islamabad');
    return lines.join('\n');
  }, [clientName, selectedService, shadeOption, formattedDate, selectedTime, visionNotes]);

  const whatsappUrl = useMemo(
    () =>
      `https://wa.me/${ATELIER_INFO.whatsappDigits}?text=${encodeURIComponent(whatsappMessage)}`,
    [whatsappMessage]
  );

  if (!isOpen) return null;

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleWhatsAppClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!clientName.trim()) {
      event.preventDefault();
      setNameError('Please enter your name so Uzma’s team can reserve your slot.');
      return;
    }
    setNameError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#08080A]/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#131317] border border-[#D4AF7A]/35 p-6 sm:p-9"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#D4AF7A]/20">
          <div>
            <p className="text-xs tracking-[0.14em] text-[#D4AF7A]">
              Appointment &amp; Shade Consultation
            </p>
            <h2
              id="booking-modal-title"
              className="mt-2 font-display text-3xl sm:text-4xl font-normal text-[#F6F3EE] leading-tight"
            >
              Reserve Your Chair at Highlooks
            </h2>
            <p className="mt-1.5 text-xs text-[#B8B1A6]">
              {ATELIER_INFO.addressLine1} · {ATELIER_INFO.hours} · WhatsApp{' '}
              <span className="tabular-nums text-[#D4AF7A]">{ATELIER_INFO.phoneDisplay}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close appointment dialog"
            className="w-10 h-10 flex items-center justify-center border border-[#D4AF7A]/25 text-[#B8B1A6] hover:border-[#D4AF7A] hover:text-[#F6F3EE] transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <div className="mt-6 space-y-6">
          {/* 1. Service Selector */}
          <div>
            <label className="block text-xs tracking-[0.12em] text-[#B8B1A6]">
              Select Specialty
            </label>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ATELIER_SERVICES.map((service) => {
                const active = service.id === selectedServiceId;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setSelectedServiceId(service.id)}
                    aria-pressed={active}
                    className={`text-left px-4 py-3 border transition-colors duration-150 flex items-center justify-between gap-3 ${
                      active
                        ? 'border-[#D4AF7A] bg-[#D4AF7A]/12 text-[#F6F3EE]'
                        : 'border-[#D4AF7A]/20 bg-[#0F0F11]/70 text-[#B8B1A6] hover:border-[#D4AF7A]/45 hover:text-[#F6F3EE]'
                    }`}
                  >
                    <span className="text-sm font-medium truncate">{service.shortTitle}</span>
                    <span className="text-xs text-[#D4AF7A] tabular-nums whitespace-nowrap shrink-0">
                      {service.priceRange}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Shade / Style Consultation Preference */}
          <div>
            <label
              htmlFor="consultation-preference"
              className="block text-xs tracking-[0.12em] text-[#B8B1A6]"
            >
              Shade or Style Direction
            </label>
            <select
              id="consultation-preference"
              value={shadeOption}
              onChange={(event) => setShadeOption(event.target.value)}
              className="mt-2.5 w-full bg-[#0F0F11] border border-[#D4AF7A]/25 px-4 py-3 text-sm text-[#F6F3EE] focus:border-[#D4AF7A] focus:outline-none"
            >
              {selectedService.consultationOptions.map((option) => (
                <option key={option} value={option} className="bg-[#131317] text-[#F6F3EE]">
                  {option}
                </option>
              ))}
            </select>
          </div>

          {/* 3. Preferred Date & Time Before 8:00 PM */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
            <div className="sm:col-span-5">
              <label
                htmlFor="preferred-date"
                className="block text-xs tracking-[0.12em] text-[#B8B1A6]"
              >
                Preferred Date
              </label>
              <input
                id="preferred-date"
                type="date"
                min={getDefaultDate()}
                value={selectedDate}
                onChange={(event) => setSelectedDate(event.target.value)}
                className="mt-2.5 w-full bg-[#0F0F11] border border-[#D4AF7A]/25 px-4 py-3 text-sm text-[#F6F3EE] tabular-nums focus:border-[#D4AF7A] focus:outline-none [color-scheme:dark]"
              />
            </div>

            <div className="sm:col-span-7">
              <div className="flex items-center justify-between gap-2">
                <label className="block text-xs tracking-[0.12em] text-[#B8B1A6]">
                  Preferred Time (Before 8:00 PM)
                </label>
                <span className="inline-flex items-center gap-1 text-[11px] text-[#D4AF7A]">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  Closes 8:00 PM
                </span>
              </div>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {TIME_SLOTS_BEFORE_8PM.map((slot) => {
                  const active = selectedTime === slot.value;
                  return (
                    <button
                      key={slot.value}
                      type="button"
                      onClick={() => setSelectedTime(slot.value)}
                      aria-pressed={active}
                      className={`py-2.5 px-2 text-xs tabular-nums border transition-colors duration-150 whitespace-nowrap ${
                        active
                          ? 'border-[#D4AF7A] bg-[#D4AF7A] text-[#0F0F11] font-medium'
                          : 'border-[#D4AF7A]/20 bg-[#0F0F11]/70 text-[#F6F3EE]/85 hover:border-[#D4AF7A]/50'
                      }`}
                    >
                      {slot.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 4. Client Name & Optional Notes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="client-name"
                className="block text-xs tracking-[0.12em] text-[#B8B1A6]"
              >
                Your Name *
              </label>
              <input
                id="client-name"
                type="text"
                required
                placeholder="e.g. Ayesha Khan"
                value={clientName}
                onChange={(event) => {
                  setClientName(event.target.value);
                  if (nameError) setNameError('');
                }}
                className={`mt-2.5 w-full bg-[#0F0F11] border px-4 py-3 text-sm text-[#F6F3EE] placeholder:text-[#8A8378] focus:outline-none ${
                  nameError
                    ? 'border-[#E57373] focus:border-[#E57373]'
                    : 'border-[#D4AF7A]/25 focus:border-[#D4AF7A]'
                }`}
              />
              {nameError && (
                <p role="alert" className="mt-1.5 text-xs text-[#F2A3A3]">
                  {nameError}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="vision-notes"
                className="block text-xs tracking-[0.12em] text-[#B8B1A6]"
              >
                Hair History or Vision (Optional)
              </label>
              <input
                id="vision-notes"
                type="text"
                placeholder="e.g. Shoulder-length, virgin hair, warm tones"
                value={visionNotes}
                onChange={(event) => setVisionNotes(event.target.value)}
                className="mt-2.5 w-full bg-[#0F0F11] border border-[#D4AF7A]/25 px-4 py-3 text-sm text-[#F6F3EE] placeholder:text-[#8A8378] focus:border-[#D4AF7A] focus:outline-none"
              />
            </div>
          </div>

          {/* 5. Live WhatsApp Message Preview */}
          <div className="border border-[#D4AF7A]/20 bg-[#0F0F11]/90 p-4">
            <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-[#D4AF7A]/12">
              <span className="text-[11px] tracking-[0.12em] text-[#D4AF7A]">
                WhatsApp Message Preview · {ATELIER_INFO.phoneDisplay}
              </span>
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center gap-1.5 text-xs text-[#B8B1A6] hover:text-[#F6F3EE] transition-colors whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#D4AF7A]" />
                    <span className="text-[#D4AF7A]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Text</span>
                  </>
                )}
              </button>
            </div>
            <pre className="mt-3 text-xs leading-relaxed text-[#B8B1A6] whitespace-pre-wrap font-sans">
              {whatsappMessage}
            </pre>
          </div>

          {submitted && (
            <div
              role="status"
              className="border border-[#D4AF7A]/40 bg-[#D4AF7A]/10 px-4 py-3 text-xs text-[#F6F3EE]"
            >
              WhatsApp booking draft launched for{' '}
              <span className="text-[#D4AF7A] font-medium">{selectedService.title}</span> on{' '}
              <span className="tabular-nums">{formattedDate}</span> at{' '}
              <span className="tabular-nums">{selectedTime}</span>. You can also copy the summary
              above to send directly to {ATELIER_INFO.phoneDisplay}.
            </div>
          )}

          {/* Action Footer */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3.5 text-xs font-medium tracking-[0.1em] border border-[#D4AF7A]/25 text-[#B8B1A6] hover:border-[#D4AF7A]/60 hover:text-[#F6F3EE] transition-colors whitespace-nowrap"
            >
              Cancel
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs font-medium tracking-[0.12em] bg-[#D4AF7A] text-[#0F0F11] hover:bg-[#E3C596] transition-colors duration-150 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Send Request on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
