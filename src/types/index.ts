export interface JerseyProduct {
  id: string;
  name: string;
  subtitle: string;
  edition: string;
  price: number;
  badge: string;
  colorway: {
    name: string;
    primary: string;
    secondary: string;
    accent: string;
    text: string;
  };
  description: string;
  details: string[];
  fabricSpecs: {
    weight: string;
    composition: string;
    weave: string;
    origin: string;
  };
  inStock: boolean;
  editionNumber: string;
}

export interface CartItem {
  id: string;
  product: JerseyProduct;
  size: string;
  customName?: string;
  customNumber?: string;
  quantity: number;
}

export type ViewAngle = 'front' | 'crest' | 'weave' | 'back';

export type DeviceTier = 'high' | 'constrained' | 'reduced-motion';

export interface TelemetryState {
  deviceTier: DeviceTier;
  hasScrollTimeline: boolean;
  isDataSaver: boolean;
  isReducedMotion: boolean;
  effectiveType: string;
}
