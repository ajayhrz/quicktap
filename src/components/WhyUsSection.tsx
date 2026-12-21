import {
  BadgeCheck,
  MapPin,
  PenTool,
  QrCode,
  RefreshCw,
  Tag,
} from 'lucide-react';

const REASONS = [
  {
    icon: Tag,
    title: 'Accessible pricing',
    description:
      'Transparent hardware starting at ₹500 with no hidden monthly lock-ins.',
  },
  {
    icon: PenTool,
    title: 'Personalised design',
    description:
      'Tailored typography, logo placement, and brand colours approved before print.',
  },
  {
    icon: QrCode,
    title: 'NFC + QR access',
    description:
      'Works seamlessly across modern smartphones via tap or instant camera scan.',
  },
  {
    icon: RefreshCw,
    title: 'Reusable profiles',
    description:
      'Update your links, contact numbers, or business hours whenever they change.',
  },
  {
    icon: MapPin,
    title: 'Local support (Varanasi)',
    description:
      'Direct assistance in Varanasi, Uttar Pradesh from setup to delivery.',
  },
  {
    icon: BadgeCheck,
    title: 'Genuine engagement',
    description:
      'Built to turn real in-person interactions into reviews, followers, and enquiries.',
  },
];

export function WhyUsSection() {
  return (
    <section
      id="why-us"
      className="scroll-mt-16 py-section-sm md:py-section-lg border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-2xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
            06 / WHY CHOOSE US
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Built for trust and everyday reliability.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {REASONS.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm hover:border-outline transition-colors duration-state-change"
              >
                <Icon
                  className="w-6 h-6 text-primary stroke-[1.75]"
                  aria-hidden="true"
                />
                <h3 className="font-title text-title-md text-on-surface">
                  {reason.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
