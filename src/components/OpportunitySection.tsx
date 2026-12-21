import { ArrowDown } from 'lucide-react';
import { OPPORTUNITIES } from '../data/catalog';

export function OpportunitySection() {
  return (
    <section className="py-section-sm md:py-section-lg border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-2xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
            01 / THE OPPORTUNITY
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Less friction. More connection.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {OPPORTUNITIES.map((item) => (
            <article
              key={item.title}
              className="h-full rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-lg hover:border-outline transition-colors duration-state-change"
            >
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm text-on-surface-variant line-through">
                  {item.oldText}
                </span>
                <ArrowDown
                  className="w-4 h-4 text-primary"
                  aria-hidden="true"
                />
                <h3 className="font-title text-title-md text-on-surface">
                  {item.title}
                </h3>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
