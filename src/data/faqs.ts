import type { FaqItem } from '@/types';

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'home-service',
    question: 'Which car jobs can actually be completed in my driveway?',
    answer:
      'Most routine maintenance happens right where you park — oil and filter changes, brake pad swaps, battery replacements, AC gas top-ups, ECU scanning, and low-water interior detailing. You never have to drop off the car or wait in a lounge.',
  },
  {
    id: 'hybrid',
    question: 'Why combine mobile vans with a full workshop?',
    answer:
      'Fast, everyday servicing belongs at your home. Heavy work — like clutch overhauls, suspension rebuilding, oven-baked paintwork, and PPF — belongs in a clean, equipped bay. Combining both lets you pick convenience without ever compromising quality.',
  },
  {
    id: 'luxury',
    question: 'Are your technicians trained on European and luxury vehicles?',
    answer:
      'Yes. Our senior specialists routinely maintain BMW, Mercedes-Benz, Audi, Porsche, Jaguar, Volvo, and MINI models using factory-grade diagnostic scanners and VIN-verified spares.',
  },
  {
    id: 'tracking',
    question: 'How do I know what work is being done on my car?',
    answer:
      'You receive timestamped inspection photos, diagnostic readings, and an itemized approval sheet directly on WhatsApp before a single component is swapped out. Pay only after checking the car yourself.',
  },
  {
    id: 'parts-eco',
    question: 'Which spare-part brands do you source?',
    answer:
      'Every job uses authentic OEM or OES parts matched to your chassis number — including Bosch, Castrol, Mobil, Exide, and Amaron — plus eco-conscious low-water cleaning solutions that conserve up to 90% water.',
  },
  {
    id: 'areas-warranty',
    question: 'Which NCR zones are covered, and is there a warranty?',
    answer:
      'Our mobile vans cover North, South, East, and West Delhi along with Gurugram, Noida, Greater Noida, and Faridabad. Every completed job carries a written warranty and GST invoice.',
  },
] as const;
