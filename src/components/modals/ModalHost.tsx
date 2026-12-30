'use client';

import { BookingModal } from '@/components/modals/BookingModal';
import { CallbackModal } from '@/components/modals/CallbackModal';
import { InspectionReportModal } from '@/components/modals/InspectionReportModal';
import { SosModal } from '@/components/modals/SosModal';

export function ModalHost() {
  return (
    <>
      <BookingModal />
      <CallbackModal />
      <InspectionReportModal />
      <SosModal />
    </>
  );
}
