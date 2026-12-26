import { APPROACH_STEPS } from '../data/portfolioData';

export function ApproachSection() {
  return (
    <section className="border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl py-20">
        <div className="flex flex-col gap-3 mb-12 max-w-2xl">
          <span className="font-label text-label-md text-on-surface-variant">Methodology</span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            A Structured Approach to Better Marketing Performance.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-outline-variant divide-y md:divide-y-0 md:divide-x divide-outline-variant bg-surface-container">
          {APPROACH_STEPS.map((item) => (
            <div key={item.step} className="p-6 lg:p-8 flex flex-col gap-4">
              <span className="font-label text-label-md text-on-primary-container tabular-nums">
                {item.step}
              </span>
              <h3 className="font-title text-title-lg text-on-surface">{item.title}</h3>
              <p className="font-body text-body-md text-on-surface-variant">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
