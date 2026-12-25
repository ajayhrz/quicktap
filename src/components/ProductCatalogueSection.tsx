import { useEffect, useRef, useState } from 'react';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import { PRODUCTS, formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { MiniCardPreview } from './CardPreview';
import type { CardFinish, Product } from '../types/store';

const FINISH_MAP: Record<string, CardFinish> = {
  'classic-pvc': 'pvc',
  'silver-edition': 'silver',
  'gold-edition': 'gold',
  'black-edition': 'black-metal',
};

function ProductCard({ product, index }: { product: Product; index: number }) {
  const { addItem } = useStore();
  const [qty, setQty] = useState(1);
  const finish = FINISH_MAP[product.id] ?? 'pvc';
  const indexLabel = `.0${index + 1}`;

  const handleAdd = () => {
    for (let i = 0; i < qty; i += 1) {
      addItem({
        id: product.id,
        name: product.name,
        spec: product.spec,
        price: product.price,
      });
    }
  };

  return (
    <article
      id={product.id}
      className="scroll-mt-20 panel-3d rounded-xl bg-surface-container-low/60 p-gutter-lg flex flex-col gap-gutter-lg"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-3">
            <span className="font-mono text-mono-sm text-primary font-semibold">
              {indexLabel}
            </span>
            <span className="font-mono text-[11px] text-on-surface-variant uppercase tracking-widest">
              {product.spec}
            </span>
          </div>
          <h3 className="font-headline text-headline-sm text-on-surface">
            {product.name}
          </h3>
          <p className="font-body text-body-md text-on-surface-variant max-w-lg">
            {product.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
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
          <span className="font-headline text-headline-md text-primary tabular-nums">
            {formatINR(product.price * qty)}
          </span>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-surface-container text-on-surface px-6 py-2.5 font-label text-label-lg hover:bg-primary hover:text-on-primary active:scale-[0.99] transition-all duration-state-change"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>

      {/* Front & Back Card Previews */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg pt-gutter-md border-t border-outline-variant/60">
        <div className="flex flex-col items-center gap-2 animate-fade-up perspective-1000">
          <span className="font-mono text-mono-sm text-on-surface-variant uppercase tracking-wider">
            Front
          </span>
          <div className="card-3d rounded-xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.85)]">
            <MiniCardPreview side="front" finishOverride={finish} />
          </div>
        </div>
        <div className="flex flex-col items-center gap-2 animate-fade-up perspective-1000">
          <span className="font-mono text-mono-sm text-on-surface-variant uppercase tracking-wider">
            Back
          </span>
          <div className="card-3d rounded-xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.85)]">
            <MiniCardPreview side="back" finishOverride={finish} />
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProductCatalogueSection() {
  const { activeCollection: activeTab } = useStore();

  const items = PRODUCTS.filter((p) => p.collection === activeTab);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const cards = Array.from(
      listRef.current?.querySelectorAll('article') ?? []
    );
    if (!cards.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    cards.forEach((card) => {
      card.classList.add('reveal-section');
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="products"
      className="scroll-mt-16 py-section-sm md:py-section-lg border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-2xl">
        <div className="sticky top-16 z-20 bg-surface/90 backdrop-blur-md py-gutter-sm border-b border-outline-variant/40 flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
            03 / PRODUCT CATALOGUE
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Precision hardware for every counter and pocket.
          </h2>
        </div>

        <div className="flex flex-col gap-gutter-xl">
          {/* Tab Panels */}
          {activeTab === 'visiting' && (
            <div className="flex flex-col gap-gutter-lg animate-fade-up">
              <p className="font-body text-body-md text-on-surface-variant">
                Personalised smart visiting cards with a digital professional
                profile. Three finishes, two sides — Front: Monogram • Back:
                Contact + QR.
              </p>
              <div ref={listRef} className="flex flex-col gap-gutter-lg">
                {items.map((product, idx) => (
                  <ProductCard key={product.id} product={product} index={idx} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
