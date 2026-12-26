import {
  BarChart3,
  HeartHandshake,
  MousePointerClick,
  PenLine,
  ShoppingBag,
  TrendingUp,
} from 'lucide-react';
import { EXPERTISE_ITEMS, type ExpertiseItem } from '../data/portfolioData';

const ICON_MAP: Record<ExpertiseItem['icon'], typeof MousePointerClick> = {
  mousePointerClick: MousePointerClick,
  trendingUp: TrendingUp,
  barChart3: BarChart3,
  penLine: PenLine,
  shoppingBag: ShoppingBag,
  heartHandshake: HeartHandshake,
};

export function ExpertiseSection() {
  return (
    <section id="expertise" className="border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl py-20">
        <div className="flex flex-col gap-3 mb-12 max-w-2xl">
          <span className="font-label text-label-md text-on-surface-variant">Core Capabilities</span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            What I Bring to the Table
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {EXPERTISE_ITEMS.map((item) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <article
                key={item.index}
                className="bg-surface-container border border-outline-variant rounded p-6 flex flex-col gap-4 h-full transition-colors duration-state-change hover:border-outline"
              >
                <div className="flex items-center justify-between gap-2">
                  <Icon className="w-[22px] h-[22px] text-primary" aria-hidden="true" />
                  <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                    {item.index}
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-on-surface">{item.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
