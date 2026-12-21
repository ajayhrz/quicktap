import type { Bundle, Product, SingleChannel } from '../types/store';

export const BRAND = {
  name: 'QuickTap',
  founder: 'Ajay Mishra',
  address: 'Soyepur Pandeypur, Varanasi 221002, Uttar Pradesh',
  whatsappNumber: '916394254064',
  whatsappDisplay: '+91 63942 54064',
  email: 'am618035@gmail.com',
  instagram: '@quicktap.in',
  year: '2027',
};

export const CHANNELS: SingleChannel[] = [
  'Google Reviews',
  'Instagram',
  'Facebook',
  'WhatsApp',
];

export const PRODUCTS: Product[] = [
  // Business Collection
  {
    id: 'single-feature-card',
    name: 'Single Feature Card',
    price: 500,
    description:
      'Choose one dedicated channel: Google Reviews, Instagram, Facebook, or WhatsApp.',
    collection: 'business',
    tag: 'NFC + QR',
    spec: 'Single Dedicated Channel • NFC + QR',
    hasChannelPicker: true,
    accent: 'default',
  },
  {
    id: 'business-hub-card',
    name: 'Business Hub All-in-One Card',
    price: 1200,
    description:
      'One tap opens your branded business page with Google, Instagram, Facebook & WhatsApp.',
    collection: 'business',
    tag: '4-IN-1 BRANDED PAGE',
    spec: '4-in-1 Branded Page • NFC + QR',
    accent: 'gold',
  },

  // Visiting Collection
  {
    id: 'classic-pvc',
    name: 'Classic PVC Visiting Card',
    price: 799,
    description:
      'Custom printed, lightweight, and reusable everyday smart visiting card.',
    collection: 'visiting',
    spec: 'Custom Printed PVC • NFC + QR',
    swatchColor: 'bg-surface-container border border-outline',
    accent: 'default',
  },
  {
    id: 'silver-edition',
    name: 'Silver Edition Metal Card',
    price: 1500,
    description:
      'Brushed silver-finish metal with personalised laser engraving and backup QR.',
    collection: 'visiting',
    spec: 'Brushed Silver Finish • Laser Engraved',
    swatchColor: 'bg-brushed-silver',
    accent: 'silver',
  },
  {
    id: 'gold-edition',
    name: 'Gold Edition Metal Card',
    price: 2500,
    description:
      'Champagne gold finish with precision branding and executive presence.',
    collection: 'visiting',
    spec: 'Champagne Gold Finish • NFC + QR',
    swatchColor: 'bg-champagne-gold',
    accent: 'gold',
  },

  // Countertop Stands & Add-Ons
  {
    id: 'review-stand',
    name: 'Review Stand',
    price: 799,
    description:
      'One selected channel at the counter for effortless customer reviews.',
    collection: 'stands',
    spec: 'Countertop Stand • Single Channel',
    hasChannelPicker: true,
    accent: 'default',
  },
  {
    id: 'business-hub-stand',
    name: 'Business Hub Stand',
    price: 1499,
    description:
      'Four channels in one countertop display: Google, Instagram, Facebook & WhatsApp.',
    collection: 'stands',
    spec: 'Countertop Stand • 4-in-1 Hub',
    accent: 'default',
  },
  {
    id: 'nfc-sticker',
    name: 'NFC Sticker',
    price: 199,
    description:
      'Compact adhesive NFC tag for phone cases, menus, or packaging.',
    collection: 'stands',
    spec: 'Adhesive NFC Tag',
    accent: 'default',
  },
  {
    id: 'black-gold-foil-pvc',
    name: 'Black & Gold Foil PVC',
    price: 999,
    description:
      'Matte black PVC card finished with metallic gold foil detailing.',
    collection: 'stands',
    spec: 'Matte Black PVC • Gold Foil',
    accent: 'gold',
  },
  {
    id: 'black-metal-card',
    name: 'Black Metal Card',
    price: 1999,
    description:
      'Anodised obsidian metal card with crisp laser-etched typography.',
    collection: 'stands',
    spec: 'Anodised Obsidian Metal • Laser Etched',
    accent: 'primary',
  },
];

export const BUNDLES: Bundle[] = [
  {
    id: 'shop-starter',
    name: 'Shop Starter',
    cartName: 'Shop Starter Bundle',
    price: 999,
    savings: 300,
    description: 'Single-feature card + Classic PVC visiting card.',
    spec: 'Single Card + Classic PVC',
    accent: 'default',
  },
  {
    id: 'business-growth',
    name: 'Business Growth',
    cartName: 'Business Growth Bundle',
    price: 1699,
    savings: 300,
    description: 'All-in-one card + Classic PVC visiting card.',
    spec: 'All-in-One Card + Classic PVC',
    accent: 'default',
  },
  {
    id: 'premium-business',
    name: 'Premium Business',
    cartName: 'Premium Business Bundle',
    price: 2499,
    savings: 500,
    description: 'Silver Edition card + all-in-one countertop stand.',
    spec: 'Silver Edition + Hub Stand',
    accent: 'silver',
  },
  {
    id: 'royal-business',
    name: 'Royal Business',
    cartName: 'Royal Business Bundle',
    price: 3499,
    savings: 500,
    description: 'Gold Edition card + all-in-one countertop stand.',
    spec: 'Gold Edition + Hub Stand',
    accent: 'gold',
  },
  {
    id: 'social-media-kit',
    name: 'Social Media Kit',
    cartName: 'Social Media Kit Bundle',
    price: 1499,
    savings: 501,
    description: 'Four separate single-feature cards for your team or tables.',
    spec: '4× Single-Feature Cards',
    accent: 'default',
  },
  {
    id: 'review-pro',
    name: 'Review Pro',
    cartName: 'Review Pro Bundle',
    price: 1099,
    savings: 200,
    description: 'Single-feature card + single-feature countertop stand.',
    spec: 'Single Card + Countertop Stand',
    accent: 'default',
  },
];

export const QUICK_ADD_ITEMS = [
  {
    id: 'classic-pvc',
    name: 'Classic PVC Visiting Card',
    shortLabel: 'Classic PVC',
    price: 799,
    spec: 'Custom Printed PVC • NFC + QR',
  },
  {
    id: 'silver-edition',
    name: 'Silver Edition Metal Card',
    shortLabel: 'Silver Edition',
    price: 1500,
    spec: 'Brushed Silver Finish • Laser Engraved',
  },
  {
    id: 'nfc-sticker',
    name: 'NFC Sticker',
    shortLabel: 'NFC Sticker',
    price: 199,
    spec: 'Adhesive NFC Tag',
  },
];

export const OPPORTUNITIES = [
  {
    oldText: 'Lost paper cards',
    title: 'Reusable smart visiting card',
    description: 'Share a digital contact profile in one tap with zero paper waste.',
  },
  {
    oldText: 'Hard-to-find review pages',
    title: 'Direct Google review link',
    description: 'Invite genuine feedback right at the billing counter or reception.',
  },
  {
    oldText: 'Scattered social links',
    title: 'One branded business page',
    description: 'Unify Google, Instagram, Facebook & WhatsApp in one clean view.',
  },
  {
    oldText: 'Outdated contact details',
    title: 'Managed digital profile',
    description: 'Update your phone, role, or links anytime without reprinting cards.',
  },
];

export const PROCESS_STEPS = [
  { index: '01', title: 'Choose', description: 'Pick your card, stand, or bundle.' },
  { index: '02', title: 'Personalise', description: 'Share name, logo, and links.' },
  { index: '03', title: 'Approve', description: 'Confirm your digital proof.' },
  { index: '04', title: 'Activate', description: 'We encode and test every chip.' },
  { index: '05', title: 'Connect', description: 'Tap once and grow effortlessly.' },
];

export const formatINR = (amount: number): string =>
  `₹${amount.toLocaleString('en-IN')}`;
