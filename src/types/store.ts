export type CollectionTab = 'business' | 'visiting' | 'stands';

export type SingleChannel = 'Google Reviews' | 'Instagram' | 'Facebook' | 'WhatsApp';

export type CardAccent = 'default' | 'silver' | 'gold' | 'primary';

export type CardFinish = 'pvc' | 'silver' | 'gold' | 'black-metal';

export type CardFontStyle =
  | 'roman'
  | 'script'
  | 'modern'
  | 'serif'
  | 'display'
  | 'classic'
  | 'mono';

export type FrontCenterStyle = 'crest' | 'signature' | 'classic';

export type CardTemplate =
  | 'minimal'
  | 'geometric'
  | 'framed'
  | 'split'
  | 'wave'
  | 'signature';

export type DesignMode = 'studio' | 'upload';

export type CardSide = 'front' | 'back';

export type FrontElementId = 'frontLogo' | 'frontBusiness' | 'frontName' | 'frontNfc';

export type BackElementId =
  | 'backName'
  | 'backBusiness'
  | 'backContact'
  | 'backQr'
  | 'backNfc'
  | 'backLogo';

export type CardElementId = FrontElementId | BackElementId;

export interface ElementTransform {
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  scale: number; // multiplier 0.6..1.5
  visible: boolean;
}

export type CardLayoutMap = Record<CardElementId, ElementTransform>;

export type AppRoute = 'home' | 'checkout';

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  collection: CollectionTab;
  spec: string;
  tag?: string;
  accent?: CardAccent;
  hasChannelPicker?: boolean;
  swatchColor?: string;
}

export interface Bundle {
  id: string;
  name: string;
  cartName: string;
  price: number;
  savings: number;
  description: string;
  spec: string;
  accent?: CardAccent;
}

export interface CartItem {
  id: string;
  name: string;
  spec: string;
  price: number;
  qty: number;
  channel?: SingleChannel;
}

export interface CustomisationDetails {
  fullName: string;
  businessName: string;
  role: string;
  phone: string;
  email: string;
  city: string;
  links: string;
  previewFinish: CardFinish;
  designMode: DesignMode;
  frontCenterStyle: FrontCenterStyle;
  fontStyle: CardFontStyle;
  cardTemplate: CardTemplate;
  accentOverride: string; // '' = auto based on finish, or hex
  backFontStyle: CardFontStyle | ''; // '' = match front fontStyle
  backCardTemplate: CardTemplate | ''; // '' = match front cardTemplate
  backAccentOverride: string | null; // null = match front, '' = auto, or hex
  monogramText: string; // '' = auto 2 initials from fullName
  monogramFont: CardFontStyle | ''; // '' = follow card fontStyle
  qrStyle: 'black' | 'white'; // 'black' = black QR on white, 'white' = white QR on black
  logoName: string;
  logoDataUrl: string;
  customFrontName: string;
  customFrontDataUrl: string;
  customBackName: string;
  customBackDataUrl: string;
  customDesignFit: 'cover' | 'contain';
  layout: CardLayoutMap;
}

export interface ToastMessage {
  id: number;
  text: string;
  tone?: 'gold' | 'success';
}
