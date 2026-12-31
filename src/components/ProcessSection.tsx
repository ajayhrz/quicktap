import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/catalog';

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = PROCESS_STEPS.length;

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
      id="process"
      className="scroll-mt-16 py-section-sm md:py-section-lg border-b border-outline-variant overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col items-center text-center gap-gutter-xs max-w-2xl mx-auto">
          <span className="font-mono text-mono-sm text-primary uppercase tracking-wider">
            04 / ORDERING PROCESS
          </span>
          <h2 className="font-headline text-headline-lg text-on-surface">
            From idea to tap in five steps.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Click any step or use the controls below to see how your card is crafted.
          </p>
        </div>

        {/* 3D Coverflow Stage */}
        <div className="relative h-[320px] sm:h-[340px] flex items-center justify-center perspective-1000 select-none">
          {PROCESS_STEPS.map((step, idx) => {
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
                key={step.index}
                onClick={() => setActiveIndex(idx)}
                style={{
                  transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                }}
                className={`absolute w-[280px] sm:w-[330px] h-[270px] sm:h-[290px] rounded-2xl p-gutter-lg flex flex-col justify-between cursor-pointer transition-all duration-500 ease-out glass-panel ${
                  isCenter
                    ? 'border-champagne-gold/70 shadow-[0_24px_60px_-12px_rgba(212,178,106,0.28)]'
                    : 'border-white/10 hover:border-champagne-gold/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-mono-sm text-primary font-semibold">
                    STEP {step.index}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-primary/80" />
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    {step.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {step.description}
                  </p>
                </div>

                <div className="pt-gutter-sm border-t border-white/10 font-mono text-[11px] text-on-surface-variant uppercase tracking-widest">
                  QuickTap Studio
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
              aria-label="Previous step"
              className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface hover:bg-white/10 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="font-title text-label-lg text-on-surface min-w-[180px] text-center truncate">
              {PROCESS_STEPS[activeIndex].title}
            </span>

            <button
              type="button"
              onClick={next}
              aria-label="Next step"
              className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface hover:bg-white/10 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {PROCESS_STEPS.map((step, idx) => (
              <button
                key={step.index}
                type="button"
                aria-label={`Go to ${step.title}`}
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
