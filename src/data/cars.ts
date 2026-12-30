import type { CarBrandInfo } from '@/types';

/**
 * Exact 22 brands showcased on homemechanic.co.in (luxury + mainstream)
 */
export const CAR_MODELS: Record<string, CarBrandInfo> = {
  'Mercedes-Benz': { tier: 'luxury', models: ['C-Class', 'E-Class', 'GLA', 'GLC', 'GLE', 'A-Class Limousine'] },
  BMW: { tier: 'luxury', models: ['3 Series', '5 Series', 'X1', 'X3', 'X5', '2 Series Gran Coupe'] },
  Audi: { tier: 'luxury', models: ['A4', 'A6', 'Q3', 'Q5', 'Q7', 'e-tron'] },
  Porsche: { tier: 'luxury', models: ['Macan', 'Cayenne', 'Panamera', '911'] },
  Jaguar: { tier: 'luxury', models: ['F-Pace', 'XF', 'XE'] },
  Volvo: { tier: 'luxury', models: ['XC40', 'XC60', 'XC90', 'S90'] },
  Mini: { tier: 'luxury', models: ['Cooper S', 'Countryman'] },
  Volkswagen: { tier: 'mid', models: ['Virtus', 'Taigun', 'Tiguan'] },
  Jeep: { tier: 'mid', models: ['Compass', 'Meridian', 'Grand Cherokee'] },
  Skoda: { tier: 'mid', models: ['Kushaq', 'Slavia', 'Kodiaq', 'Superb'] },
  Toyota: { tier: 'mid', models: ['Innova Hycross', 'Fortuner', 'Hyryder', 'Glanza', 'Camry'] },
  Honda: { tier: 'standard', models: ['City', 'Elevate', 'Amaze'] },
  Suzuki: { tier: 'standard', models: ['Swift', 'Baleno', 'Brezza', 'Fronx', 'Grand Vitara', 'Dzire', 'Ertiga'] },
  Hyundai: { tier: 'standard', models: ['Creta', 'Venue', 'i20', 'Verna', 'Alcazar', 'Grand i10'] },
  MG: { tier: 'mid', models: ['Hector', 'Astor', 'ZS EV', 'Gloster'] },
  Tata: { tier: 'standard', models: ['Nexon', 'Harrier', 'Safari', 'Punch', 'Altroz', 'Tiago'] },
  Mahindra: { tier: 'mid', models: ['XUV700', 'Scorpio-N', 'Thar', 'XUV 3XO', 'Bolero'] },
  Kia: { tier: 'standard', models: ['Seltos', 'Sonet', 'Carens', 'Carnival'] },
  Renault: { tier: 'standard', models: ['Kiger', 'Triber', 'Kwid'] },
  Nissan: { tier: 'standard', models: ['Magnite', 'X-Trail'] },
  Ford: { tier: 'standard', models: ['EcoSport', 'Endeavour', 'Figo'] },
  Citroën: { tier: 'standard', models: ['C3', 'C3 Aircross', 'Basalt'] },
};

export const CAR_BRAND_LIST = Object.keys(CAR_MODELS);

export const LUXURY_BRANDS = [
  'Jaguar',
  'Mini',
  'Audi',
  'Mercedes-Benz',
  'Volvo',
  'BMW',
  'Porsche',
] as const;

export const EVERYDAY_BRANDS = [
  'Volkswagen',
  'Jeep',
  'Nissan',
  'Ford',
  'Toyota',
  'Suzuki',
  'Hyundai',
  'MG',
  'Tata',
  'Honda',
  'Mahindra',
  'Skoda',
  'Kia',
  'Renault',
  'Citroën',
] as const;
