import type { ServiceCategory } from '@/types';

/**
 * Exact 6 core service categories configured on homemechanic.co.in
 */
export const SERVICE_CATEGORIES: readonly ServiceCategory[] = [
  {
    id: 'car-service',
    slug: 'car-services',
    title: 'Car Service',
    shortDesc:
      'Periodic maintenance with engine oil, oil/air/cabin filters, OBD scan, 40-point inspection, brake & battery checks, and fluid top-ups.',
    startingPrice: 2499,
    etaMinutes: '90 mins',
    pastelClass: 'pastel-lilac',
    icon: 'engine',
    highlights: [
      'Synthetic oil & oil/air/cabin filters',
      'OBD scan & warning light reset',
      '40-point inspection & fluid top-up',
    ],
  },
  {
    id: 'ac-service',
    slug: 'ac-services',
    title: 'AC Service',
    shortDesc:
      'AC gas refill, refrigerant leak testing, condenser cleaning & cabin cooling system check.',
    startingPrice: 599,
    etaMinutes: 'Same day',
    pastelClass: 'pastel-sky',
    icon: 'ac',
    highlights: [
      'AC cooling system diagnostics',
      'Vacuum leak & pressure test',
      'Gas refill plans on quote',
    ],
  },
  {
    id: 'denting-painting',
    slug: 'denting-painting',
    title: 'Denting & Painting',
    shortDesc:
      'Full body paint, bumper scratch removal, panel dent repair & computerized color matching at our workshop.',
    startingPrice: 1999,
    etaMinutes: 'Workshop bay',
    pastelClass: 'pastel-peach',
    icon: 'wrench',
    highlights: [
      'Computerized OEM paint match',
      'Dust-free workshop spray booth',
      'Dent removal & panel finishing',
    ],
  },
  {
    id: 'detailing-services',
    slug: 'detailing-services',
    title: 'Car Wash & Detailing',
    shortDesc:
      'Eco-friendly low-water premium wash, interior deep cleaning, polishing & ceramic protection.',
    startingPrice: 699,
    etaMinutes: '60–90 mins',
    pastelClass: 'pastel-sage',
    icon: 'tyre',
    highlights: [
      'Up to 90% water saved per wash',
      'Interior vacuum & leather care',
      'Exterior gloss & trim dressing',
    ],
  },
  {
    id: 'battery-electrical',
    slug: 'battery-electrical',
    title: 'Battery / Electrical',
    shortDesc:
      'Battery health testing, jump starts, OEM Exide/Amaron replacement, wiring & ECU electrical repairs.',
    startingPrice: 599,
    etaMinutes: '15–30 mins',
    pastelClass: 'pastel-mint',
    icon: 'battery',
    highlights: [
      'Digital load & alternator check',
      'Exide / Amaron OEM replacement',
      'Wiring, fuse & OBD2 fault fixes',
    ],
  },
  {
    id: 'clutch-suspension',
    slug: 'clutch-suspension',
    title: 'Brakes & Suspension',
    shortDesc:
      'Brake pads, brake discs, clutch plates, shock absorbers & complete suspension inspection.',
    startingPrice: 599,
    etaMinutes: 'Same day',
    pastelClass: 'pastel-apricot',
    icon: 'electrical',
    highlights: [
      'OEM brake pads & disc checks',
      'Clutch & flywheel diagnostics',
      'Suspension bush & ride inspection',
    ],
  },
] as const;

export const OEM_PARTNERS = [
  { name: 'BOSCH', category: 'Brakes & Electricals' },
  { name: 'Castrol', category: 'Synthetic Engine Oils' },
  { name: 'Mobil', category: 'Performance Lubricants' },
  { name: 'EXIDE', category: 'OEM Car Batteries' },
  { name: 'AMARON', category: 'High-Life Batteries' },
] as const;

export const BOOKING_ISSUES = [
  'Car Service',
  'AC Service',
  'Denting & Painting',
  'Car Wash & Detailing',
  'Battery / Electrical',
  'Brakes & Suspension',
  'Diagnostic Check (OBD-II)',
  'Brake Pads & Discs',
  'Doorstep Periodic Service',
  'Workshop Bay Service',
] as const;

export const COLLAGE_ITEMS = [
  {
    src: '/images/service-battery.jpg',
    alt: 'Technician testing a car battery with digital voltage clamps',
    caption: 'Battery / Electrical',
  },
  {
    src: '/images/service-tyre.jpg',
    alt: 'Mechanic tightening luxury alloy wheel lug nuts with a torque wrench',
    caption: 'Brakes & Suspension',
  },
  {
    src: '/images/service-diagnostics.jpg',
    alt: 'Technician scanning a luxury engine bay with an OBD diagnostic tablet',
    caption: 'Car Service & OBD Scan',
  },
  {
    src: '/images/workshop-van.jpg',
    alt: 'Equipped purple and golden-yellow striped mobile workshop van servicing a black sedan',
    caption: 'Doorstep Mobile Van',
  },
] as const;
