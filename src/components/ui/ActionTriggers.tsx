'use client';

import { useApp } from '@/context/AppContext';
import type { BookingPrefill, DialogId } from '@/types';
import type { ReactNode } from 'react';

interface BookTriggerProps {
  prefill?: BookingPrefill;
  className?: string;
  children: ReactNode;
}

export function BookTrigger({ prefill, className, children }: BookTriggerProps) {
  const { openBooking } = useApp();
  return (
    <button type="button" className={className} onClick={() => openBooking(prefill)}>
      {children}
    </button>
  );
}

interface DialogTriggerProps {
  dialog: DialogId;
  className?: string;
  children: ReactNode;
}

export function DialogTrigger({ dialog, className, children }: DialogTriggerProps) {
  const { openDialog } = useApp();
  return (
    <button type="button" className={className} onClick={() => openDialog(dialog)}>
      {children}
    </button>
  );
}
