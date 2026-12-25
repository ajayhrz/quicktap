import { ShieldCheck, Zap, Nfc, Globe } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const FINISH_SWATCHES = [
  {
    label: 'Classic PVC',
    shortLabel: 'PVC',
    dotClass: 'bg-black border border-outline',
    finish: 'pvc' as const,
    productId: 'classic-pvc',
  },
  {
    label: 'Silver Metal',
    shortLabel: 'Silver',
    dotClass: 'bg-brushed-silver',
    finish: 'silver' as const,
    productId: 'silver-edition',
  },
  {
    label: 'Gold Metal',
    shortLabel: 'Gold',
    dotClass: 'bg-champagne-gold',
    finish: 'gold' as const,
    productId: 'gold-edition',
  },
  {
    label: 'Black Metal',
    shortLabel: 'Black',
    dotClass: 'bg-black border border-champagne-gold',
    finish: 'black-metal' as const,
    productId: 'black-edition',
  },
];

const HERO_PILLARS = [
  { icon: ShieldCheck, label: 'NO ANNUAL FEE' },
  { icon: Zap, label: 'INSTANT TAP SHARE' },
  { icon: Nfc, label: 'NFC + QR BACKUP' },
  { icon: Globe, label: 'LIFETIME SUPPORT' },
];

export function HeroSection() {
  const { navigate, updateCustomisation } = useStore();

  const handleSelectFinish = (
    finish: 'pvc' | 'silver' | 'gold' | 'black-metal',
    productId: string
  ) => {
    updateCustomisation('previewFinish', finish);
    navigate('home', productId);
  };

  return (
    <section
      id="top"
      className="py-section-sm md:py-section-lg border-b border-outline-variant overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
          {/* Left Copy */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg items-start">
            <span className="font-mono text-mono-sm text-primary uppercase tracking-[0.2em]">
              IDENTITY, MADE PRECISE
            </span>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance leading-[1.02]">
              <span className="text-gold-foil">QuickTap</span> — Smart NFC Visiting Cards &amp; Digital Business Solutions.
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
              One tap. Infinite possibilities. Smart visiting cards and digital
              business solutions designed for modern businesses and professionals.
            </p>
          </div>

          {/* Right 3D Architectural Showcase */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="relative perspective-1000 py-4">
              {/* Top Spec Callout */}
              <div className="hidden sm:flex items-center justify-between mb-3 px-2">
                <div className="flex items-center gap-2 font-mono text-[10px] text-on-surface-variant uppercase tracking-widest">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span>METAL &amp; PVC BODY</span>
                </div>
                <div className="border border-white/15 bg-surface-container-low/80 px-3 py-1.5 rounded text-right">
                  <div className="font-mono text-[10px] text-on-surface uppercase tracking-widest">
                    QUICKTAP ONE
                  </div>
                  <div className="font-mono text-[9px] text-on-surface-variant uppercase tracking-wider">
                    NFC + QR • 17 G
                  </div>
                </div>
              </div>

              {/* Floating 3D Card Visual */}
              <div className="animate-float-3d relative rounded-xl overflow-hidden bg-surface-container border border-white/10 shadow-[0_32px_70px_-15px_rgba(0,0,0,0.85)]">
                <img
                  src={`${import.meta.env.BASE_URL}images/image_1.png`}
                  alt="QuickTap Smart NFC Cards in Classic PVC, Silver Metal, Gold Metal, and Black Metal finishes"
                  className="w-full aspect-[16/10] object-cover"
                />
                {/* Subtle right-side architectural callouts */}
                <div className="hidden md:flex flex-col gap-6 absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                  <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md border border-white/15 rounded-full px-3 py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="font-mono text-[10px] text-on-surface uppercase tracking-widest">
                      INSTANT CONTROL
                    </span>
                  </div>
                  <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md border border-white/15 rounded-full px-3 py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="font-mono text-[10px] text-on-surface uppercase tracking-widest">
                      GLOBAL ACCESS
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Card Finish Selectors */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
              {FINISH_SWATCHES.map((swatch) => (
                <button
                  key={swatch.finish}
                  type="button"
                  onClick={() => handleSelectFinish(swatch.finish, swatch.productId)}
                  className="panel-3d rounded-lg bg-surface-container-low border border-outline-variant px-gutter-sm sm:px-gutter-md py-gutter-sm flex items-center gap-gutter-sm hover:border-primary text-left"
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

        {/* Bottom Architectural Feature Bar */}
        <div className="border-t border-outline-variant/60 pt-gutter-lg grid grid-cols-2 md:grid-cols-4 gap-gutter-md">
          {HERO_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.label}
                className="flex items-center justify-center md:justify-start gap-2.5 text-on-surface-variant"
              >
                <Icon className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase tracking-widest">
                  {pillar.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
