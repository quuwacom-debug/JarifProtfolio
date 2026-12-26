import { PERFORMANCE_HIGHLIGHTS } from '../data/portfolioData';

export function HighlightsSection() {
  return (
    <section
      aria-label="Performance Highlights"
      className="bg-surface-container border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-outline-variant divide-y sm:divide-y-0 sm:divide-x divide-outline-variant bg-background">
          {PERFORMANCE_HIGHLIGHTS.map((metric) => (
            <div key={metric.label} className="p-6 lg:p-8 flex flex-col gap-2">
              <span className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface tabular-nums">
                {metric.value}
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">{metric.label}</span>
            </div>
          ))}
        </div>
        <p className="font-body text-body-sm text-on-surface-variant mt-4">
          Results are based on specific campaigns and projects. ROAS and purchase figures are
          Meta-attributed where applicable.
        </p>
      </div>
    </section>
  );
}
