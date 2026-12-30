import type { CustomerReview } from '@/types';

export const CUSTOMER_REVIEWS: readonly CustomerReview[] = [
  {
    id: 'r1',
    author: 'Siddharth M.',
    initials: 'SM',
    location: 'Greater Kailash-1',
    timeframe: 'Verified Booking',
    serviceTag: 'Periodic Maintenance',
    rating: 5,
    quote:
      'Booked a Saturday morning slot while working from home. The van reached sharp on time, finished oil and brake pads in 80 minutes, and left my parking spotless.',
  },
  {
    id: 'r2',
    author: 'Meera K.',
    initials: 'MK',
    location: 'DLF Phase 4',
    timeframe: 'Verified Booking',
    serviceTag: 'BMW X3 Service',
    rating: 5,
    quote:
      'They matched every filter to my chassis number beforehand and shared live scan photos on WhatsApp. Felt as thorough as the showroom at nearly 35% less.',
  },
  {
    id: 'r3',
    author: 'Rohan V.',
    initials: 'RV',
    location: 'Sector 62, Noida',
    timeframe: 'Verified Booking',
    serviceTag: 'Battery & Electrical',
    rating: 5,
    quote:
      'Car died in office basement parking right before my commute home. Jump-start test confirmed a weak cell, and they fitted a fresh Amaron battery on the spot.',
  },
  {
    id: 'r4',
    author: 'Ananya D.',
    initials: 'AD',
    location: 'Panchsheel Park',
    timeframe: 'Verified Booking',
    serviceTag: 'AC & Eco Detailing',
    rating: 5,
    quote:
      'Zero pushy upselling — just honest checks, crisp cooling back in 45 minutes, and a clean digital GST bill at the end. Easily my go-to team now.',
  },
] as const;
