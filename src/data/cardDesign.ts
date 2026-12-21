import type {
  BackElementId,
  CardElementId,
  CardFinish,
  CardFontStyle,
  CardLayoutMap,
  CardSide,
  CardTemplate,
  FrontCenterStyle,
  FrontElementId,
} from '../types/store';

export const FRONT_CENTER_STYLES: {
  id: FrontCenterStyle;
  label: string;
  description: string;
}[] = [
  { id: 'crest', label: 'Interlocking Crest', description: 'AV monogram & serif' },
  { id: 'signature', label: 'Signature Script', description: 'Flowing cursive name' },
  { id: 'classic', label: 'Classic', description: 'Simple layout' },
];

export interface FontOption {
  id: CardFontStyle;
  label: string;
  preview: string;
  family: string;
  italic?: boolean;
  weight?: number;
}

export const CARD_FONTS: FontOption[] = [
  {
    id: 'roman',
    label: 'Engraved Serif',
    preview: 'Aa',
    family: '"Cinzel", Georgia, serif',
    weight: 500,
  },
  {
    id: 'script',
    label: 'Signature Script',
    preview: 'Aa',
    family: '"Alex Brush", cursive',
    weight: 400,
  },
  {
    id: 'modern',
    label: 'Modern Sans',
    preview: 'Aa',
    family: '"Plus Jakarta Sans", system-ui, sans-serif',
    weight: 600,
  },
  {
    id: 'serif',
    label: 'Editorial Serif',
    preview: 'Aa',
    family: '"Playfair Display", Georgia, serif',
    weight: 600,
  },
  {
    id: 'display',
    label: 'Bold Geometric',
    preview: 'Aa',
    family: '"Syne", system-ui, sans-serif',
    weight: 700,
  },
  {
    id: 'classic',
    label: 'Refined Italic',
    preview: 'Aa',
    family: '"Cormorant Garamond", Georgia, serif',
    italic: true,
    weight: 600,
  },
  {
    id: 'mono',
    label: 'Minimal Tech',
    preview: 'Aa',
    family: '"Source Code Pro", ui-monospace, monospace',
    weight: 600,
  },
];

export interface TemplateOption {
  id: CardTemplate;
  label: string;
  description: string;
}

export const CARD_TEMPLATES: TemplateOption[] = [
  { id: 'signature', label: 'Signature', description: 'Diagonals & divider' },
  { id: 'minimal', label: 'Minimal', description: 'Clean canvas' },
  { id: 'geometric', label: 'Geometric', description: 'Angled lines' },
  { id: 'framed', label: 'Framed', description: 'Inset border' },
  { id: 'split', label: 'Split', description: 'Left bar' },
  { id: 'wave', label: 'NFC Wave', description: 'Radial rings' },
];

export interface FinishOption {
  id: CardFinish;
  label: string;
  swatch: string;
  surfaceClass: string;
  textColor: string;
  subTextColor: string;
  accentColor: string;
  borderClass: string;
}

export const CARD_FINISHES: FinishOption[] = [
  {
    id: 'pvc',
    label: 'Classic PVC',
    swatch: 'bg-[#1a1a1f] border border-outline',
    surfaceClass: 'bg-[#141418] card-grain',
    textColor: '#F5F3EE',
    subTextColor: '#9E9EA6',
    accentColor: '#F5F3EE',
    borderClass: 'border-outline',
  },
  {
    id: 'silver',
    label: 'Silver Metal',
    swatch: 'bg-brushed-silver',
    surfaceClass: 'card-grain-silver',
    textColor: '#111114',
    subTextColor: '#2E2E36',
    accentColor: '#111114',
    borderClass: 'border-white/40',
  },
  {
    id: 'gold',
    label: 'Gold Metal',
    swatch: 'bg-champagne-gold',
    surfaceClass: 'card-grain-gold',
    textColor: '#181408',
    subTextColor: '#3B3012',
    accentColor: '#181408',
    borderClass: 'border-[#f4df8d]/60',
  },
  {
    id: 'black-metal',
    label: 'Black Metal',
    swatch: 'bg-[#0b0b0d] border border-champagne-gold',
    surfaceClass: 'card-grain-brushed',
    textColor: '#D4B26A',
    subTextColor: '#C9AE74',
    accentColor: '#D4B26A',
    borderClass: 'border-[#D4B26A]/75',
  },
];

export const ACCENT_SWATCHES: { id: string; label: string; color: string }[] = [
  { id: '', label: 'Auto', color: 'transparent' },
  { id: '#D4AF37', label: 'Gold', color: '#D4AF37' },
  { id: '#F5F3EE', label: 'Warm White', color: '#F5F3EE' },
  { id: '#C0C0C0', label: 'Silver', color: '#C0C0C0' },
  { id: '#111114', label: 'Obsidian', color: '#111114' },
];

export const DEFAULT_LAYOUT: CardLayoutMap = {
  frontNfc: { x: 91, y: 15, scale: 1, visible: true },
  frontLogo: { x: 50, y: 38, scale: 1.15, visible: true },
  frontName: { x: 50, y: 69, scale: 1, visible: true },
  frontBusiness: { x: 50, y: 88, scale: 0.9, visible: false },
  backNfc: { x: 91, y: 15, scale: 0.9, visible: false },
  backLogo: { x: 78, y: 17, scale: 0.65, visible: false },
  backName: { x: 6, y: 29, scale: 1, visible: true },
  backBusiness: { x: 6, y: 40, scale: 0.9, visible: false },
  backContact: { x: 6, y: 56, scale: 1, visible: true },
  backQr: { x: 78, y: 50, scale: 1.15, visible: true },
};

export const LEFT_ANCHORED_ELEMENTS: ReadonlySet<CardElementId> = new Set([
  'backName',
  'backBusiness',
  'backContact',
]);

export const FRONT_ELEMENTS: { id: FrontElementId; label: string }[] = [
  { id: 'frontLogo', label: 'Monogram / Logo' },
  { id: 'frontName', label: 'Name & Title' },
  { id: 'frontBusiness', label: 'Business / Brand' },
  { id: 'frontNfc', label: 'NFC Icon' },
];

export const BACK_ELEMENTS: { id: BackElementId; label: string }[] = [
  { id: 'backLogo', label: 'Monogram / Logo' },
  { id: 'backName', label: 'Name & Title' },
  { id: 'backBusiness', label: 'Business / Brand' },
  { id: 'backContact', label: 'Contact & Links' },
  { id: 'backQr', label: 'QR Code' },
  { id: 'backNfc', label: 'NFC Icon' },
];

export const getSideElementIds = (side: CardSide): CardElementId[] =>
  side === 'front'
    ? FRONT_ELEMENTS.map((e) => e.id)
    : BACK_ELEMENTS.map((e) => e.id);

export const ELEMENT_LABELS: Record<CardElementId, string> = {
  frontLogo: 'Monogram / Logo',
  frontBusiness: 'Business / Brand',
  frontName: 'Name & Title',
  frontNfc: 'NFC Icon',
  backLogo: 'Back Monogram / Logo',
  backName: 'Back Name & Title',
  backBusiness: 'Back Business / Brand',
  backContact: 'Contact & Links',
  backQr: 'QR Code',
  backNfc: 'Back NFC Icon',
};

export const getFontOption = (id: CardFontStyle): FontOption =>
  CARD_FONTS.find((f) => f.id === id) ?? CARD_FONTS[0];

export const getFinishOption = (id: CardFinish): FinishOption =>
  CARD_FINISHES.find((f) => f.id === id) ?? CARD_FINISHES[2];

export const getTemplateOption = (id: CardTemplate): TemplateOption =>
  CARD_TEMPLATES.find((t) => t.id === id) ?? CARD_TEMPLATES[0];
