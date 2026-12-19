/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AtelierFooter } from './components/AtelierFooter';
import { BookingModal } from './components/BookingModal';
import { EditorialHero } from './components/EditorialHero';
import { EditorialTestimonials } from './components/EditorialTestimonials';
import { FounderSpotlight } from './components/FounderSpotlight';
import { PricingTiers } from './components/PricingTiers';
import { ServiceAccordion } from './components/ServiceAccordion';
import { StickyWhatsApp } from './components/StickyWhatsApp';
import { TopNav } from './components/TopNav';
import type { ServiceId } from './data/atelierData';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceId>('balayage');

  const openBookingForService = (serviceId: ServiceId = 'balayage') => {
    setSelectedServiceId(serviceId);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0F0F11] text-[#F6F3EE] overflow-x-clip">
      <TopNav onOpenBooking={() => openBookingForService('balayage')} />

      <main>
        <EditorialHero onOpenBooking={() => openBookingForService('balayage')} />
        <ServiceAccordion onSelectService={(id) => openBookingForService(id)} />
        <FounderSpotlight onBookConsultation={(id) => openBookingForService(id ?? 'balayage')} />
        <PricingTiers onSelectTier={(id) => openBookingForService(id)} />
        <EditorialTestimonials />
      </main>

      <AtelierFooter onOpenBooking={() => openBookingForService('balayage')} />

      <StickyWhatsApp onOpenBooking={() => openBookingForService('balayage')} />

      <BookingModal
        isOpen={bookingOpen}
        initialServiceId={selectedServiceId}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
