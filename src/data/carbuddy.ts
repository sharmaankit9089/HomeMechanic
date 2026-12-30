import type { CarBuddyEntry } from '@/types';

export const CARBUDDY_ENTRIES: readonly CarBuddyEntry[] = [
  {
    id: 'brake',
    chipLabel: 'Squeaking brakes',
    userPrompt: 'My brakes are making a high squeaking sound when slowing down.',
    title: 'Worn Brake Pads / Rotor Dust',
    urgency: 'Medium',
    summary:
      'High-pitched squeaking usually signals brake pad wear indicators touching the disc or surface glazing. Safe for slow city driving, avoid highway speeds until inspected.',
    likelyNeed: 'Likely need: Front brake pad replacement & disc skimming check.',
    estimateINR: 'Request a free quote for your model',
    recommendedService: 'Brakes & Suspension',
  },
  {
    id: 'start',
    chipLabel: 'Car won’t start',
    userPrompt: 'My car won’t start — clicking sound when I turn the key / push start.',
    title: 'Weak Battery or Starter Relay',
    urgency: 'High',
    summary:
      'Rapid clicking with dim dashboard lights strongly points to a drained battery (below 11.8V) or corroded terminals. Do not keep cranking repeatedly.',
    likelyNeed: 'Likely need: Jump start, alternator load test & battery health check.',
    estimateINR: 'Request a free quote for your model',
    recommendedService: 'Battery / Electrical',
  },
  {
    id: 'ac',
    chipLabel: 'AC blowing warm',
    userPrompt: 'Car AC fan runs fine but it’s blowing warm air in traffic.',
    title: 'Low Refrigerant or Dirty Condenser',
    urgency: 'Low',
    summary:
      'Warm airflow at idle often indicates low AC gas pressure, a choked cabin filter, or weak condenser fan cooling. Safe to drive.',
    likelyNeed: 'Likely need: AC inspection, leak test & refrigerant refill.',
    estimateINR: 'Request a free quote for your model',
    recommendedService: 'AC Service',
  },
  {
    id: 'engine',
    chipLabel: 'Check engine light',
    userPrompt: 'The amber check engine light just came on.',
    title: 'OBD2 Sensor / Misfire Alert',
    urgency: 'Medium',
    summary:
      'A steady amber light means an emissions, O2 sensor, coil, or fuel-cap fault code was logged. Avoid hard acceleration. (If flashing, stop immediately.)',
    likelyNeed: 'Likely need: Doorstep OBD-II ECU scan & live code clear.',
    estimateINR: 'Request a free quote for your model',
    recommendedService: 'Battery / Electrical',
  },
  {
    id: 'vibrate',
    chipLabel: 'Vibration at 80 km/h',
    userPrompt: 'Steering wheel vibrates noticeably above 80 km/h.',
    title: 'Wheel Balance / Alignment Issue',
    urgency: 'Medium',
    summary:
      'Speed-specific vibration typically comes from unbalanced front wheels, bent alloy rim, or uneven brake rotor warping.',
    likelyNeed: 'Likely need: Tyre inspection, balancing & torque check.',
    estimateINR: 'Request a free quote for your model',
    recommendedService: 'Brakes & Suspension',
  },
  {
    id: 'overheat',
    chipLabel: 'Engine overheating',
    userPrompt: 'Temperature gauge spiked near red and I saw steam.',
    title: 'Coolant Leak / Radiator Fan Fault',
    urgency: 'High',
    summary:
      'Pull over safely and switch off the engine immediately. Never open the radiator cap while hot. Driving further risks head gasket damage.',
    likelyNeed: 'Likely need: Emergency coolant inspection, hose check or towing.',
    estimateINR: 'Request a free quote for your model',
    recommendedService: 'Car Service',
  },
] as const;

export function matchCarBuddySymptom(input: string): CarBuddyEntry {
  const lower = input.toLowerCase();
  const findById = (id: string) =>
    CARBUDDY_ENTRIES.find((entry) => entry.id === id) ?? CARBUDDY_ENTRIES[0]!;

  if (/brake|squeak|grinding|stop/.test(lower)) return findById('brake');
  if (/start|battery|dead|click|jump/.test(lower)) return findById('start');
  if (/ac|cool|warm|hot air|vent/.test(lower)) return findById('ac');
  if (/tyre|tire|puncture|vibrat|wheel|alignment/.test(lower)) return findById('vibrate');
  if (/heat|steam|coolant|radiator|temp/.test(lower)) return findById('overheat');
  return findById('engine');
}
