import { useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { CHANNELS, PRODUCTS, formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import type { CollectionTab, Product, SingleChannel } from '../types/store';

const TABS: { id: CollectionTab; label: string; shortLabel: string }[] = [
  { id: 'business', label: 'Business Collection', shortLabel: 'Business' },
  { id: 'visiting', label: 'Visiting Collection', shortLabel: 'Visiting' },
  {
    id: 'stands',
    label: 'Countertop Stands & Add-Ons',
    shortLabel: 'Stands & Add-Ons',
  },
];

const BORDER_MAP = {
  default: 'border-outline-variant',
  silver: 'border-brushed-silver',
  gold: 'border-champagne-gold',
  primary: 'border-primary',
};

function ProductCard({ product }: { product: Product }) {
  const { addItem } = useStore();
  const [selectedChannel, setSelectedChannel] =
    useState<SingleChannel>('Google Reviews');

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      spec: product.spec,
      price: product.price,
      channel: product.hasChannelPicker ? selectedChannel : undefined,
    });
  };

  return (
    <article
      className={`h-full rounded-lg bg-surface-container-low border ${
        BORDER_MAP[product.accent ?? 'default']
      } p-gutter-lg flex flex-col justify-between gap-gutter-lg hover:border-primary transition-colors duration-state-change`}
    >
      <div className="flex flex-col gap-gutter-md">
        {product.swatchColor && (
          <div className={`h-2 w-12 rounded-full ${product.swatchColor}`} />
        )}

        <div className="flex items-start justify-between gap-gutter-md">
          <div>
            {product.tag && (
              <span className="font-mono text-mono-sm text-on-surface-variant uppercase block mb-1">
                {product.tag}
              </span>
            )}
            <h3 className="font-headline text-headline-sm text-on-surface">
              {product.name}
            </h3>
          </div>
          <span className="font-headline text-headline-sm text-on-surface tabular-nums shrink-0">
            {formatINR(product.price)}
          </span>
        </div>

        <p className="font-body text-body-md text-on-surface-variant">
          {product.description}
        </p>

        {product.hasChannelPicker && (
          <div className="flex flex-col gap-2 pt-1">
            <span className="font-mono text-[11px] text-on-surface-variant uppercase">
              Select Channel
            </span>
            <div className="flex flex-wrap gap-1.5">
              {CHANNELS.map((ch) => {
                const active = selectedChannel === ch;
                return (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setSelectedChannel(ch)}
                    className={`rounded-full px-3 py-1 font-label text-label-md border transition-colors duration-state-change ${
                      active
                        ? 'bg-primary/15 border-primary text-primary'
                        : 'bg-surface border-outline-variant text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {ch}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="pt-gutter-md border-t border-outline-variant">
        <button
          type="button"
          onClick={handleAdd}
          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-surface-container text-on-surface border border-outline-variant px-5 py-2.5 font-label text-label-lg hover:bg-primary hover:text-on-primary hover:border-primary active:scale-[0.99] transition-all duration-state-change"
        >
          <ShoppingBag className="w-4 h-4" aria-hidden="true" />
          <span>Add to Cart</span>
        </button>
      </div>
    </article>
  );
}

export function ProductCatalogueSection() {
  const { activeCollection: activeTab, setActiveCollection: setActiveTab } = useStore();

  const items = PRODUCTS.filter((p) => p.collection === activeTab);

  return (
    <section
      id="products"
      className="scroll-mt-16 py-section-sm md:py-section-lg border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-2xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
            03 / PRODUCT CATALOGUE
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Precision hardware for every counter and pocket.
          </h2>
        </div>

        <div className="flex flex-col gap-gutter-xl">
          {/* Filterable Pill Tabs */}
          <div
            role="tablist"
            aria-label="Product collections"
            className="inline-flex flex-wrap items-center gap-2 p-1.5 rounded-full bg-surface-container border border-outline-variant self-start"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-full px-4 sm:px-5 py-2 font-label text-label-lg transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Panels */}
          {activeTab === 'business' && (
            <div className="flex flex-col gap-gutter-lg animate-fade-up">
              <p className="font-body text-body-md text-on-surface-variant">
                Cards designed for shops, restaurants, salons, hotels &amp; showrooms.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
                {items.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'visiting' && (
            <div className="flex flex-col gap-gutter-lg animate-fade-up">
              <p className="font-body text-body-md text-on-surface-variant">
                Personalised smart visiting cards with a digital professional
                profile. Three finishes, two sides — Front: Monogram • Back:
                Contact + QR.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
                {items.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'stands' && (
            <div className="flex flex-col gap-gutter-lg animate-fade-up">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center rounded-lg bg-surface-container-low border border-outline-variant p-gutter-md">
                <div className="lg:col-span-5">
                  <img
                    src={`${import.meta.env.BASE_URL}images/image_3.png`}
                    alt="Sleek NFC countertop review stands on a stone reception counter"
                    className="w-full h-48 sm:h-52 object-cover rounded-md"
                  />
                </div>
                <div className="lg:col-span-7 flex flex-col gap-gutter-xs px-gutter-sm">
                  <span className="font-mono text-mono-sm text-primary uppercase">
                    RECEPTION &amp; COUNTERTOP HARDWARE
                  </span>
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    Always-on customer touchpoints.
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Built for checkout counters, reception desks, and restaurant
                    tables with instant tap and QR access.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
                {items.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
