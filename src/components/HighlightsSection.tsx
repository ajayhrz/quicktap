import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CarouselItem {
  number: string;
  title: string;
  description: string;
  tag: string;
}

const PROBLEMS_SOLVED: CarouselItem[] = [
  {
    number: '01',
    tag: 'PROBLEM SOLVED',
    title: 'No More Lost Paper Cards',
    description: 'Paper cards run out, get lost or get thrown away.',
  },
  {
    number: '02',
    tag: 'PROBLEM SOLVED',
    title: 'Zero Reprinting Costs',
    description: 'Every change in number, address or price means reprinting.',
  },
  {
    number: '03',
    tag: 'PROBLEM SOLVED',
    title: 'Instant Profile Discovery',
    description:
      'Customers have to type your number or search for your social pages.',
  },
  {
    number: '04',
    tag: 'PROBLEM SOLVED',
    title: 'All-in-One Sharing',
    description: 'Catalog, payment QR and review link are all shared separately.',
  },
  {
    number: '05',
    tag: 'PROBLEM SOLVED',
    title: 'Never Miss a Review',
    description: 'Happy customers forget to leave a review.',
  },
];

const MORE_FEATURES: CarouselItem[] = [
  {
    number: '01',
    tag: 'FEATURE',
    title: 'One-tap "Save Contact"',
    description: 'Save your name, number, and email to any phone in one tap.',
  },
  {
    number: '02',
    tag: 'FEATURE',
    title: 'QR Code Backup',
    description: 'QR code backup for phones without NFC.',
  },
  {
    number: '03',
    tag: 'FEATURE',
    title: 'No App Needed',
    description: 'No app needed for the person receiving your details.',
  },
  {
    number: '04',
    tag: 'FEATURE',
    title: 'Direct Action Buttons',
    description: 'WhatsApp, call, email and Google Maps buttons.',
  },
  {
    number: '05',
    tag: 'FEATURE',
    title: 'UPI Payment Options',
    description: 'Accept instant UPI payments right from your profile.',
  },
  {
    number: '06',
    tag: 'FEATURE',
    title: 'Update Anytime',
    description: 'Update your profile anytime, with no reprint.',
  },
  {
    number: '07',
    tag: 'FEATURE',
    title: 'Custom Brand Design',
    description: 'Custom design with your logo and brand colours.',
  },
  {
    number: '08',
    tag: 'FEATURE',
    title: 'Tap & View Analytics',
    description: 'Track how many people tap and view your profile.',
  },
  {
    number: '09',
    tag: 'FEATURE',
    title: 'Lead Capture Form',
    description: 'Lead capture form, so visitors can leave their number.',
  },
  {
    number: '10',
    tag: 'FEATURE',
    title: 'Rich Media & Hours',
    description: 'Photo gallery, videos, services and business hours.',
  },
];

const WHY_CHOOSE_US: CarouselItem[] = [
  {
    number: '01',
    tag: 'WHY QUICKTAP',
    title: 'Pay once, use for years',
    description: 'No repeated printing costs.',
  },
  {
    number: '02',
    tag: 'WHY QUICKTAP',
    title: 'Easy setup',
    description: 'We create your profile for you.',
  },
  {
    number: '03',
    tag: 'WHY QUICKTAP',
    title: 'Looks professional',
    description: 'You stand out in meetings, shops and exhibitions.',
  },
  {
    number: '04',
    tag: 'WHY QUICKTAP',
    title: 'Always up to date',
    description: 'Change your details in minutes.',
  },
  {
    number: '05',
    tag: 'WHY QUICKTAP',
    title: 'Local support',
    description: 'Help on call or WhatsApp.',
  },
  {
    number: '06',
    tag: 'WHY QUICKTAP',
    title: 'Eco-friendly',
    description: 'Less paper waste.',
  },
];

function CoverflowCarouselSection({
  eyebrow,
  heading,
  items,
}: {
  eyebrow: string;
  heading: string;
  items: CarouselItem[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = items.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((i) => (i + 1) % total);
    }, 3000);
    return () => clearInterval(timer);
  }, [total]);

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section className="py-section-sm md:py-section-lg border-b border-outline-variant overflow-hidden">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col items-center text-center gap-gutter-xs max-w-2xl mx-auto">
          <span className="font-mono text-mono-sm text-primary uppercase tracking-wider">
            {eyebrow}
          </span>
          <h2 className="font-headline text-headline-lg text-on-surface">
            {heading}
          </h2>
        </div>

        <div className="relative h-[300px] sm:h-[320px] flex items-center justify-center perspective-1000 select-none">
          {items.map((item, idx) => {
            const offset = getOffset(idx);
            const absOffset = Math.abs(offset);
            const isVisible = absOffset <= 2;
            const isCenter = offset === 0;

            if (!isVisible) return null;

            const translateX = offset * 210;
            const translateZ = -absOffset * 110;
            const rotateY = offset * -18;
            const scale = isCenter ? 1 : absOffset === 1 ? 0.86 : 0.72;
            const opacity = isCenter ? 1 : absOffset === 1 ? 0.72 : 0.4;
            const zIndex = 30 - absOffset * 10;

            return (
              <div
                key={item.number + item.title}
                onClick={() => setActiveIndex(idx)}
                style={{
                  transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                }}
                className={`absolute w-[280px] sm:w-[330px] h-[250px] sm:h-[270px] rounded-2xl p-gutter-lg flex flex-col justify-between cursor-pointer transition-all duration-500 ease-out glass-panel ${
                  isCenter
                    ? 'border-champagne-gold/70 shadow-[0_24px_60px_-12px_rgba(212,178,106,0.28)]'
                    : 'border-white/10 hover:border-champagne-gold/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-primary uppercase tracking-widest">
                    {item.tag}
                  </span>
                  <span className="font-mono text-mono-sm text-primary">
                    {item.number}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {item.description}
                  </p>
                </div>

                <div className="pt-gutter-sm border-t border-white/10 font-mono text-[10px] text-on-surface-variant uppercase tracking-widest">
                  QuickTap
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="glass-panel rounded-full px-3 py-1.5 flex items-center gap-4 border border-champagne-gold/30">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous"
              className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface hover:bg-white/10 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="font-title text-label-lg text-on-surface min-w-[180px] text-center truncate">
              {items[activeIndex].title}
            </span>

            <button
              type="button"
              onClick={next}
              aria-label="Next"
              className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface hover:bg-white/10 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {items.map((item, idx) => (
              <button
                key={item.number + item.title}
                type="button"
                aria-label={`Go to ${item.title}`}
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

export function HighlightsSection() {
  return (
    <>
      <CoverflowCarouselSection
        eyebrow="PROBLEMS YOU SOLVE"
        heading="Why paper cards hold you back."
        items={PROBLEMS_SOLVED}
      />
      <CoverflowCarouselSection
        eyebrow="MORE FEATURES"
        heading="Everything your smart card supports."
        items={MORE_FEATURES}
      />
      <CoverflowCarouselSection
        eyebrow="WHY CHOOSE US"
        heading="Built for modern businesses & professionals."
        items={WHY_CHOOSE_US}
      />
    </>
  );
}
