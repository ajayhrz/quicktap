import { PROCESS_STEPS } from '../data/catalog';

export function ProcessSection() {
  return (
    <section className="py-section-sm md:py-section-lg border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-2xl">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
            05 / ORDERING PROCESS
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            From idea to tap in five steps.
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-gutter-md">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={step.index}
              className={`${
                idx === 4 ? 'col-span-2 sm:col-span-1' : ''
              } rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-xs hover:border-outline transition-colors duration-state-change`}
            >
              <span className="font-mono text-mono-sm text-primary">
                {step.index}
              </span>
              <span className="font-headline text-headline-sm text-on-surface">
                {step.title}
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                {step.description}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
