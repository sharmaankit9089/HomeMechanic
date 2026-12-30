import { CAR_MODELS } from '@/data/cars';
import type { EstimatorMode, FuelType, PricingPackage } from '@/types';

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function isLuxuryBrand(brand: string): boolean {
  return (CAR_MODELS[brand]?.tier ?? 'standard') === 'luxury';
}

/**
 * Deterministic upfront INR package estimator aligned with:
 * - InstantMechanic.com published roadside starting prices (₹549 / ₹599 / ₹699)
 * - Delhi NCR periodic service tiers (Basic ₹2,499 / Standard ₹3,999 / Comprehensive ₹5,999)
 * - Scaled cleanly by vehicle class (Standard / Mid-SUV / German Luxury) and fuel type
 */
export function calculatePackages(
  brand: string,
  fuel: FuelType,
  mode: EstimatorMode
): readonly PricingPackage[] {
  const tier = CAR_MODELS[brand]?.tier ?? 'standard';
  const tierMult = tier === 'luxury' ? 2.15 : tier === 'mid' ? 1.35 : 1;
  const fuelMult =
    fuel === 'Diesel' ? 1.12 : fuel === 'Hybrid / EV' ? 0.92 : fuel === 'CNG' ? 1.05 : 1;
  const mult = tierMult * fuelMult;

  if (mode === 'periodic') {
    return [
      {
        id: 'basic',
        name: 'Basic Service',
        timeLabel: '60–75 mins · Doorstep',
        price: 2499 * mult,
        bookingService: 'Doorstep Periodic Service',
        items: [
          'Engine oil & oil filter change',
          'Air filter cleaning & check',
          'Fluid top-ups & battery test',
          '40-point digital job card',
        ],
      },
      {
        id: 'standard',
        name: 'Standard Service',
        timeLabel: '90 mins · Most Booked',
        price: 3999 * mult,
        recommended: true,
        bookingService: 'Doorstep Periodic Service',
        items: [
          'Everything in Basic Service',
          'Synthetic Castrol / Mobil oil',
          'Air & AC cabin filter service',
          'Brake cleaning & OBD-II scan',
        ],
      },
      {
        id: 'comprehensive',
        name: 'Comprehensive Care',
        timeLabel: '2.5 hrs · Van or Workshop',
        price: 5999 * mult,
        bookingService: 'Workshop Bay Service',
        items: [
          'Everything in Standard Service',
          'Throttle body & AC disinfection',
          'Full fluid & spark plug check',
          '30-day / 1,000-km warranty',
        ],
      },
    ];
  }

  return [
    {
      id: 'tyres',
      name: 'Flat Tyre / Puncture Rescue',
      timeLabel: '15–25 min arrival · Free quote',
      price: tier === 'luxury' ? 799 : 549,
      bookingService: 'Tyres & Wheels',
      items: [
        'Tubeless puncture plug & repair',
        'Valve & pressure balancing check',
        'Torque-wrench stepney wheel swap',
        '24×7 city & highway patrol',
      ],
    },
    {
      id: 'jumpstart',
      name: 'Battery Jump-Start & Test',
      timeLabel: '15–20 min arrival · Most Booked',
      price: tier === 'luxury' ? 799 : 599,
      recommended: true,
      bookingService: 'Battery / Jump Start',
      items: [
        'Heavy-duty 12V surge-safe boost',
        'Terminal corrosion cleaning',
        'Alternator & battery load check',
        'Optional Exide / Amaron swap',
      ],
    },
    {
      id: 'obd',
      name: 'OBD-II Computer Diagnostics',
      timeLabel: '20–30 min arrival · Pro Scanner',
      price: tier === 'luxury' ? 1199 : 699,
      bookingService: 'Electrical & OBD',
      items: [
        'Full vehicle ECU sensor scan',
        'Warning light & code clearing',
        'Digital inspection health report',
        'AC / overheating audit add-on',
      ],
    },
  ];
}
