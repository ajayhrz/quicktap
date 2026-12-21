import { BUNDLES, formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';

const BORDER_MAP = {
  default: 'border-outline-variant',
  silver: 'border-brushed-silver',
  gold: 'border-champagne-gold',
  primary: 'border-primary',
};

export function BundlesSection() {
  const { addItem, requestBulkQuote } = useStore();

  return (
    <section
      id="bundles"
      className="scroll-mt-16 py-section-sm md:py-section-lg bg-surface-container border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-2xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
            04 / BUNDLES &amp; OFFERS
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Better together.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {BUNDLES.map((bundle) => (
            <article
              key={bundle.id}
              className={`h-full rounded-lg bg-surface-container-low border ${
                BORDER_MAP[bundle.accent ?? 'default']
              } p-gutter-lg flex flex-col justify-between gap-gutter-lg hover:border-primary transition-colors duration-state-change`}
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="inline-flex items-center rounded-full bg-surface-variant border border-outline-variant text-primary px-3 py-1 font-mono text-mono-sm tabular-nums">
                    Save {formatINR(bundle.savings)}
                  </span>
                  <span className="font-headline text-headline-sm text-on-surface tabular-nums">
                    {formatINR(bundle.price)}
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm text-on-surface mt-1">
                  {bundle.name}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {bundle.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  addItem({
                    id: bundle.id,
                    name: bundle.cartName,
                    spec: bundle.spec,
                    price: bundle.price,
                  })
                }
                className="w-full inline-flex items-center justify-center rounded-full bg-surface-container text-on-surface border border-outline-variant px-5 py-2.5 font-label text-label-lg hover:bg-primary hover:text-on-primary hover:border-primary active:scale-[0.99] transition-all duration-state-change"
              >
                Add Bundle
              </button>
            </article>
          ))}
        </div>

        {/* Corporate & Bulk Banner */}
        <div className="rounded-lg bg-surface-variant border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
          <p className="font-body text-body-lg text-on-surface">
            Corporate &amp; bulk orders? Get custom quotations for teams, branches,
            and resellers.
          </p>
          <button
            type="button"
            onClick={requestBulkQuote}
            className="shrink-0 inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg hover:opacity-90 active:scale-[0.98] transition-all duration-state-change"
          >
            Request Bulk Quote
          </button>
        </div>
      </div>
    </section>
  );
}
