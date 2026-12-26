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
  // Visiting Collection
  {
    id: 'classic-pvc',
    name: 'Classic PVC Visiting Card',
    price: 1000,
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
    price: 2000,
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
  {
    id: 'black-edition',
    name: 'Black Edition Metal Card',
    price: 3000,
    description:
      'Matte black metal finish with precision laser engraving and backup QR.',
    collection: 'visiting',
    spec: 'Matte Black Metal Finish • Laser Engraved',
    swatchColor: 'bg-neutral-900 border border-outline',
    accent: 'default',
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
    price: 1000,
    spec: 'Custom Printed PVC • NFC + QR',
  },
  {
    id: 'silver-edition',
    name: 'Silver Edition Metal Card',
    shortLabel: 'Silver Edition',
    price: 2000,
    spec: 'Brushed Silver Finish • Laser Engraved',
  },
  {
    id: 'gold-edition',
    name: 'Gold Edition Metal Card',
    shortLabel: 'Gold Edition',
    price: 2500,
    spec: 'Champagne Gold Finish • NFC + QR',
  },
  {
    id: 'black-edition',
    name: 'Black Edition Metal Card',
    shortLabel: 'Black Edition',
    price: 3000,
    spec: 'Matte Black Metal Finish • Laser Engraved',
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
