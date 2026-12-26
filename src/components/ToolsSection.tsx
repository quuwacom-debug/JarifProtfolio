import { Layers, LineChart, Megaphone, Sparkles, Store } from 'lucide-react';
import { TOOL_CATEGORIES, type ToolCategory } from '../data/portfolioData';

const ICON_MAP: Record<ToolCategory['icon'], typeof Megaphone> = {
  megaphone: Megaphone,
  lineChart: LineChart,
  store: Store,
  layers: Layers,
  sparkles: Sparkles,
};

export function ToolsSection() {
  return (
    <section className="bg-surface-container border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl py-20">
        <div className="flex flex-col gap-3 mb-12 max-w-2xl">
          <span className="font-label text-label-md text-on-surface-variant">Marketing Stack</span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            The Tools Behind My Work
          </h2>
        </div>

        <div className="border border-outline-variant bg-background divide-y divide-outline-variant">
          {TOOL_CATEGORIES.map((category) => {
            const Icon = ICON_MAP[category.icon];
            return (
              <div
                key={category.title}
                className="p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
              >
                <div className="md:col-span-4 flex items-center gap-3">
                  <Icon className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                  <span className="font-title text-title-md text-on-surface">{category.title}</span>
                </div>
                <div className="md:col-span-8 flex flex-wrap items-center gap-x-4 gap-y-2">
                  {category.tools.map((tool, index) => (
                    <span
                      key={tool}
                      className="inline-flex items-center gap-4 font-body text-body-md text-on-surface"
                    >
                      <span>{tool}</span>
                      {index < category.tools.length - 1 && (
                        <span aria-hidden="true" className="text-outline">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
