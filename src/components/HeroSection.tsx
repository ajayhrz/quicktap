import { MessageCircle } from 'lucide-react';
import { BRAND } from '../data/catalog';
import { useStore } from '../context/StoreContext';

const FINISH_SWATCHES = [
  {
    label: 'Classic PVC',
    shortLabel: 'PVC',
    dotClass: 'bg-surface-container border border-outline',
    finish: 'pvc' as const,
  },
  {
    label: 'Silver Metal',
    shortLabel: 'Silver',
    dotClass: 'bg-brushed-silver',
    finish: 'silver' as const,
  },
  {
    label: 'Gold Metal',
    shortLabel: 'Gold',
    dotClass: 'bg-champagne-gold',
    finish: 'gold' as const,
  },
];

export function HeroSection() {
  const { navigate, updateCustomisation } = useStore();

  const whatsappUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    'Hello Ajay, I would like to know more about smart NFC visiting cards.'
  )}`;

  const handleSelectFinish = (finish: 'pvc' | 'silver' | 'gold') => {
    updateCustomisation('previewFinish', finish);
    navigate('home', 'products');
  };

  return (
    <section
      id="top"
      className="py-section-sm md:py-section-lg border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
        {/* Left Copy */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg items-start">
          <span className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-surface-variant border border-outline-variant text-on-secondary font-mono text-mono-sm uppercase">
            2027 COLLECTION • VARANASI, INDIA
          </span>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Connection, refined.
          </h1>

          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
            One tap. Infinite possibilities. Smart visiting cards and digital
            business solutions designed for modern businesses and professionals.
          </p>

          <div className="flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center gap-gutter-md pt-gutter-xs">
            <button
              type="button"
              onClick={() => navigate('home', 'products')}
              className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg transition-all duration-state-change ease-state-change hover:opacity-90 active:scale-[0.98]"
            >
              Shop Collection
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-surface-container-low text-on-surface border border-outline-variant px-6 py-3 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-surface-variant hover:border-outline"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Right Showcase */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          <div className="rounded-xl bg-surface-variant border border-outline-variant overflow-hidden p-gutter-sm sm:p-gutter-md group">
            <img
              src={`${import.meta.env.BASE_URL}images/image_1.png`}
              alt="Three angled smart NFC cards in Classic PVC, Silver Metal, and Champagne Gold Metal finishes with embossed monograms and NFC wave icons"
              className="w-full h-64 sm:h-96 object-cover rounded-lg transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </div>

          <div className="grid grid-cols-3 gap-gutter-sm">
            {FINISH_SWATCHES.map((swatch) => (
              <button
                key={swatch.finish}
                type="button"
                onClick={() => handleSelectFinish(swatch.finish)}
                className="rounded-lg bg-surface-container-low border border-outline-variant px-gutter-sm sm:px-gutter-md py-gutter-sm flex items-center gap-gutter-sm hover:border-primary transition-colors duration-state-change text-left"
              >
                <span className={`w-3 h-3 rounded-full shrink-0 ${swatch.dotClass}`} />
                <span className="font-mono text-mono-sm text-on-surface hidden sm:inline truncate">
                  {swatch.label}
                </span>
                <span className="font-mono text-mono-sm text-on-surface sm:hidden">
                  {swatch.shortLabel}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
