import { useEffect, useState } from 'react';
import {
  CreditCard,
  Share2,
  BookOpen,
  IndianRupee,
  Star,
  UserCheck,
  ShieldCheck,
  BarChart3,
  Palette,
  Image,
  Contact,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface FeatureItem {
  number: string;
  title: string;
  problem: string;
  solution: string;
  badge: string;
  icon: typeof CreditCard;
}

const FEATURES: FeatureItem[] = [
  {
    number: '01',
    title: 'Reusable Smart Visiting Card',
    problem: 'Paper cards get lost, thrown away, or outdated.',
    solution:
      'One NFC + QR card lasts a lifetime—update your details anytime without reprinting.',
    badge: 'ECO-FRIENDLY • LIFETIME REUSABLE',
    icon: CreditCard,
  },
  {
    number: '02',
    title: 'Social Media Share',
    problem: 'Clients struggle to type & find your social handles.',
    solution:
      'Share Instagram, WhatsApp, LinkedIn & YouTube in one tap so clients follow instantly.',
    badge: 'ALL CHANNELS IN ONE PLACE',
    icon: Share2,
  },
  {
    number: '03',
    title: 'Catalog Share',
    problem: 'Sending heavy PDFs or explaining prices takes too long.',
    solution:
      'Showcase your products, services & pricing directly on your digital profile.',
    badge: 'DIGITAL PRODUCT SHOWCASE',
    icon: BookOpen,
  },
  {
    number: '04',
    title: 'Payment Options',
    problem: 'Sharing bank details or UPI IDs manually slows down sales.',
    solution:
      'Built-in GPay, PhonePe, Paytm & UPI QR links for instant customer payments.',
    badge: 'INSTANT UPI & QR PAYMENTS',
    icon: IndianRupee,
  },
  {
    number: '05',
    title: 'Review Link',
    problem: 'Happy customers forget to leave Google Reviews.',
    solution:
      'One tap opens your Google Review box directly to boost 5-star ratings.',
    badge: 'BOOST GOOGLE RATINGS',
    icon: Star,
  },
  {
    number: '06',
    title: 'Manage Digital Profile',
    problem: 'Changing your number or address means reprinting cards.',
    solution:
      'Edit your bio, contact info, and links anytime—changes go live immediately.',
    badge: 'REAL-TIME UPDATES',
    icon: UserCheck,
  },
  {
    number: '07',
    title: 'Lifetime Free Card & Support',
    problem: 'Most digital card apps charge expensive monthly fees.',
    solution:
      'Zero recurring fees—lifetime profile hosting with dedicated WhatsApp support.',
    badge: 'ZERO RECURRING FEES',
    icon: ShieldCheck,
  },
  {
    number: '08',
    title: 'One-Tap Save Contact & QR Backup',
    problem: 'Typing phone numbers manually leads to mistakes and lost leads.',
    solution:
      'One-tap "Save Contact", QR code backup for non-NFC phones, and zero app needed.',
    badge: 'INSTANT CONTACT SAVING',
    icon: Contact,
  },
  {
    number: '09',
    title: 'Custom Design & Action Buttons',
    problem: 'Generic cards fail to represent your brand or guide customers.',
    solution:
      'Custom design with your logo & brand colours, plus Call, Email, WhatsApp & Google Maps buttons.',
    badge: 'BRANDED EXPERIENCE',
    icon: Palette,
  },
  {
    number: '10',
    title: 'Analytics & Lead Capture Form',
    problem: 'You never know who viewed your paper card or how to follow up.',
    solution:
      'Built-in tap & view analytics plus a lead capture form so visitors can leave their number.',
    badge: 'SMART INSIGHTS',
    icon: BarChart3,
  },
  {
    number: '11',
    title: 'Gallery, Videos & Easy Setup',
    problem: 'Setting up a digital presence from scratch feels overwhelming.',
    solution:
      'Photo gallery, videos, services & business hours—we create your profile for you with local call/WhatsApp support.',
    badge: 'DONE-FOR-YOU SETUP',
    icon: Image,
  },
];

export function FeaturesScrollSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = FEATURES.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((i) => (i + 1) % total);
    }, 2000);
    return () => clearInterval(timer);
  }, [activeIndex, total]);

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="features"
      className="py-section-sm md:py-section-lg border-b border-outline-variant overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col items-center text-center gap-gutter-xs max-w-2xl mx-auto">
          <span className="font-mono text-mono-sm text-primary uppercase tracking-wider">
            PROBLEM &amp; SOLUTION
          </span>
          <h2 className="font-headline text-headline-lg text-on-surface">
            One smart card. Eleven problems solved.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            See the everyday business problems QuickTap solves in a single tap.
          </p>
        </div>

        {/* 3D Coverflow Stage */}
        <div className="relative h-[400px] sm:h-[430px] flex items-center justify-center perspective-1000 select-none">
          {FEATURES.map((feat, idx) => {
            const offset = getOffset(idx);
            const absOffset = Math.abs(offset);
            const isVisible = absOffset <= 2;
            const isCenter = offset === 0;
            const Icon = feat.icon;

            if (!isVisible) return null;

            const translateX = offset * 210;
            const translateZ = -absOffset * 110;
            const rotateY = offset * -18;
            const scale = isCenter ? 1 : absOffset === 1 ? 0.86 : 0.72;
            const opacity = isCenter ? 1 : absOffset === 1 ? 0.72 : 0.4;
            const zIndex = 30 - absOffset * 10;

            return (
              <div
                key={feat.number}
                onClick={() => setActiveIndex(idx)}
                style={{
                  transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                }}
                className={`absolute w-[290px] sm:w-[350px] h-[360px] sm:h-[390px] rounded-2xl p-gutter-lg flex flex-col justify-between cursor-pointer transition-all duration-500 ease-out glass-panel ${
                  isCenter
                    ? 'border-champagne-gold/70 shadow-[0_24px_60px_-12px_rgba(212,178,106,0.28)]'
                    : 'border-white/10 hover:border-champagne-gold/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-champagne-gold/15 border border-champagne-gold/40 flex items-center justify-center text-primary">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-mono-sm text-primary">
                    {feat.number}
                  </span>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-[10px] text-primary uppercase tracking-widest">
                    {feat.badge}
                  </span>
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    {feat.title}
                  </h3>
                </div>

                <div className="flex flex-col gap-2.5 pt-gutter-sm border-t border-white/10">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest">
                      Problem
                    </span>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {feat.problem}
                    </p>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-mono text-[10px] text-primary uppercase tracking-widest">
                      QuickTap Solution
                    </span>
                    <p className="font-body text-body-sm text-on-surface">
                      {feat.solution}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Glassmorphic Control Pill */}
        <div className="flex flex-col items-center gap-3">
          <div className="glass-panel rounded-full px-3 py-1.5 flex items-center gap-4 border border-champagne-gold/30">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous feature"
              className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface hover:bg-white/10 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="font-title text-label-lg text-on-surface min-w-[180px] text-center truncate">
              {FEATURES[activeIndex].title}
            </span>

            <button
              type="button"
              onClick={next}
              aria-label="Next feature"
              className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface hover:bg-white/10 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {FEATURES.map((feat, idx) => (
              <button
                key={feat.number}
                type="button"
                aria-label={`Go to ${feat.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? 'w-6 bg-primary'
                    : 'w-1.5 bg-on-surface-variant/40 hover:bg-on-surface-variant'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
