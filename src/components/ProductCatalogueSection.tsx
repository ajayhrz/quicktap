import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import { PRODUCTS, formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { MiniCardPreview } from './CardPreview';
import type { CardFinish } from '../types/store';

const FINISH_MAP: Record<string, CardFinish> = {
  'classic-pvc': 'pvc',
  'silver-edition': 'silver',
  'gold-edition': 'gold',
  'black-edition': 'black-metal',
};

export function ProductCatalogueSection() {
  const {
    activeCollection: activeTab,
    customisation,
    updateCustomisation,
    addItem,
    totalItems,
    navigate,
  } = useStore();
  const [qty, setQty] = useState(1);
  const [cardHolderName, setCardHolderName] = useState('');

  const items = PRODUCTS.filter((p) => p.collection === activeTab);
  const total = items.length;
  const activeIndex = Math.max(
    0,
    items.findIndex((p) => FINISH_MAP[p.id] === customisation.previewFinish)
  );
  const currentProduct = items[activeIndex] ?? items[0];

  const selectIndex = (idx: number) => {
    const target = items[(idx + total) % total];
    if (target && FINISH_MAP[target.id]) {
      updateCustomisation('previewFinish', FINISH_MAP[target.id]);
      setQty(1);
    }
  };

  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const handleAdd = () => {
    if (!currentProduct) return;
    for (let i = 0; i < qty; i += 1) {
      addItem({
        id: currentProduct.id,
        name: currentProduct.name,
        spec: currentProduct.spec,
        price: currentProduct.price,
        channel: (cardHolderName.trim() || undefined) as never,
      });
    }
    setCardHolderName('');
    navigate('checkout');
  };

  return (
    <section
      id="products"
      className="scroll-mt-16 py-section-sm md:py-section-lg border-b border-outline-variant overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col items-center text-center gap-gutter-xs max-w-2xl mx-auto">
          <span className="font-mono text-mono-sm text-primary uppercase tracking-wider">
            03 / PRODUCT CATALOGUE
          </span>
          <h2 className="font-headline text-headline-lg text-on-surface">
            Precision hardware for every counter and pocket.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Click any card or use the controls below to switch finishes.
          </p>
        </div>

        {/* 3D Coverflow Stage */}
        <div className="relative h-[460px] sm:h-[440px] flex items-center justify-center perspective-1000 select-none">
          {items.map((product, idx) => {
            const offset = getOffset(idx);
            const absOffset = Math.abs(offset);
            const isVisible = absOffset <= 2;
            const isCenter = offset === 0;
            const finish = FINISH_MAP[product.id] ?? 'pvc';

            if (!isVisible) return null;

            const translateX = offset * 240;
            const translateZ = -absOffset * 120;
            const rotateY = offset * -18;
            const scale = isCenter ? 1 : absOffset === 1 ? 0.84 : 0.68;
            const opacity = isCenter ? 1 : absOffset === 1 ? 0.65 : 0.35;
            const zIndex = 30 - absOffset * 10;

            return (
              <div
                key={product.id}
                id={product.id}
                onClick={() => selectIndex(idx)}
                style={{
                  transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                }}
                className={`absolute w-[310px] sm:w-[660px] overflow-hidden rounded-2xl p-gutter-lg flex flex-col gap-gutter-md cursor-pointer transition-all duration-500 ease-out glass-panel ${
                  isCenter
                    ? 'border-champagne-gold/70 shadow-[0_24px_60px_-12px_rgba(212,178,106,0.28)]'
                    : 'border-white/10 hover:border-champagne-gold/40'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10px] text-primary uppercase tracking-widest block">
                      .0{idx + 1} • {product.spec}
                    </span>
                    <h3 className="font-headline text-headline-sm text-on-surface">
                      {product.name}
                    </h3>
                  </div>
                  <span className="font-headline text-headline-md text-primary tabular-nums">
                    {formatINR(product.price)}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-xs border-t border-white/10">
                  <div className="flex flex-col items-center gap-1.5">
                    <span className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider">
                      Front
                    </span>
                    <MiniCardPreview side="front" finishOverride={finish} />
                  </div>
                  <div className="hidden sm:flex flex-col items-center gap-1.5">
                    <span className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider">
                      Back
                    </span>
                    <MiniCardPreview side="back" finishOverride={finish} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Glassmorphic Control Pill + Quantity & Add to Cart */}
        <div className="flex flex-col items-center gap-4">
          <div className="glass-panel rounded-full px-3 py-1.5 flex items-center gap-4 border border-champagne-gold/30">
            <button
              type="button"
              onClick={() => selectIndex(activeIndex - 1)}
              aria-label="Previous card"
              className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface hover:bg-white/10 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="font-title text-label-lg text-on-surface min-w-[180px] text-center truncate">
              {currentProduct?.name}
            </span>

            <button
              type="button"
              onClick={() => selectIndex(activeIndex + 1)}
              aria-label="Next card"
              className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface hover:bg-white/10 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {items.map((product, idx) => (
              <button
                key={product.id}
                type="button"
                aria-label={`Select ${product.name}`}
                onClick={() => selectIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? 'w-6 bg-primary'
                    : 'w-1.5 bg-on-surface-variant/40 hover:bg-on-surface-variant'
                }`}
              />
            ))}
          </div>

          {currentProduct && (
            <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-2">
              <input
                type="text"
                value={cardHolderName}
                onChange={(e) => setCardHolderName(e.target.value)}
                placeholder="Name on card (optional)"
                className="rounded-full bg-surface-container border border-white/10 px-4 py-2 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary w-48 sm:w-56"
              />
              <div className="flex items-center gap-2 rounded-full bg-surface-container px-2 py-1">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-7 h-7 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-white/10 transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="font-mono text-mono-sm text-on-surface w-6 text-center tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => q + 1)}
                  className="w-7 h-7 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-white/10 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              <span className="font-headline text-headline-sm text-primary tabular-nums">
                {formatINR(currentProduct.price * qty)}
              </span>
              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-label-lg hover:opacity-90 active:scale-[0.99] transition-all duration-state-change"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>Add to Cart</span>
              </button>
              {totalItems > 0 && (
                <button
                  type="button"
                  onClick={() => navigate('checkout')}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-surface-container text-on-surface border border-champagne-gold/50 px-5 py-2.5 font-label text-label-lg hover:border-primary transition-all duration-state-change"
                >
                  <span>View Cart ({totalItems})</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
