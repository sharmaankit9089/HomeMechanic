export type CarTier = 'luxury' | 'mid' | 'standard';

export type FuelType = 'Petrol' | 'Diesel' | 'CNG' | 'Hybrid / EV';

export type ServiceMode = 'doorstep' | 'workshop';

export type EstimatorMode = 'periodic' | 'roadside';

export type DialogId = 'booking' | 'callback' | 'report' | 'sos';

export type UrgencyLevel = 'High' | 'Medium' | 'Low';

export interface CarBrandInfo {
  readonly tier: CarTier;
  readonly models: readonly string[];
}

export interface ServiceCategory {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly shortDesc: string;
  readonly startingPrice: number;
  readonly etaMinutes: string;
  readonly pastelClass:
    | 'pastel-lilac'
    | 'pastel-peach'
    | 'pastel-mint'
    | 'pastel-sky'
    | 'pastel-sage'
    | 'pastel-apricot';
  readonly icon: 'battery' | 'tyre' | 'engine' | 'electrical' | 'ac' | 'wrench';
  readonly highlights: readonly string[];
}

export interface ServiceCatalogItem {
  readonly id: string;
  readonly categorySlug: string;
  readonly name: string;
  readonly shortDesc: string;
  readonly basePrice: number;
  readonly duration: string;
  readonly warranty: string;
  readonly mode: ServiceMode | 'both';
  readonly popular?: boolean;
  readonly scaleByTier: boolean;
  readonly inclusions: readonly string[];
}

export interface ServiceCategoryPageData {
  readonly slug: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly eyebrow: string;
  readonly heroHighlight: string;
  readonly description: string;
  readonly seoTitle: string;
  readonly seoDescription: string;
  readonly pastelClass: ServiceCategory['pastelClass'];
  readonly icon: ServiceCategory['icon'];
  readonly heroImage: string;
  readonly items: readonly ServiceCatalogItem[];
}

export interface CartItem {
  readonly id: string;
  readonly categorySlug: string;
  readonly name: string;
  readonly unitPrice: number;
  readonly duration: string;
  readonly mode: ServiceMode | 'both';
}

export interface PricingPackage {
  readonly id: string;
  readonly name: string;
  readonly timeLabel: string;
  readonly price: number;
  readonly recommended?: boolean;
  readonly bookingService: string;
  readonly items: readonly string[];
}

export interface ServiceHub {
  readonly slug: string;
  readonly name: string;
  readonly x: number;
  readonly y: number;
  readonly labelOffsetY: number;
  readonly eta: string;
  readonly etaMinutes: number;
  readonly mechanics: number;
  readonly note: string;
  readonly landmarks: readonly string[];
  readonly seoIntro: string;
  readonly postalCode: string;
  readonly lat: number;
  readonly lng: number;
}

export interface CarBuddyEntry {
  readonly id: string;
  readonly chipLabel: string;
  readonly userPrompt: string;
  readonly title: string;
  readonly urgency: UrgencyLevel;
  readonly summary: string;
  readonly likelyNeed: string;
  readonly estimateINR: string;
  readonly recommendedService: string;
}

export interface CustomerReview {
  readonly id: string;
  readonly author: string;
  readonly initials: string;
  readonly location: string;
  readonly timeframe: string;
  readonly serviceTag: string;
  readonly rating: number;
  readonly quote: string;
}

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export interface NavItem {
  readonly href: string;
  readonly label: string;
}

export interface BookingPrefill {
  readonly service?: string;
  readonly mode?: ServiceMode;
  readonly brand?: string;
  readonly model?: string;
  readonly fuel?: FuelType;
  readonly packageName?: string;
  readonly packagePrice?: number;
  readonly packageTime?: string;
  readonly packageItems?: readonly string[];
  readonly startStep?: 1 | 2 | 3;
}
