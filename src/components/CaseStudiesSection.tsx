import { useState } from 'react';
import { ChevronDown, ZoomIn } from 'lucide-react';
import {
  CASE_STUDIES,
  type CaseStudy,
  type EvidenceScreenshot,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface CaseStudiesSectionProps {
  onOpenLightbox: (screenshot: EvidenceScreenshot) => void;
}

function CaseStudyCard({
  study,
  onOpenLightbox,
}: {
  study: CaseStudy;
  onOpenLightbox: (screenshot: EvidenceScreenshot) => void;
}) {
  const [isOpen, setIsOpen] = useState(Boolean(study.defaultOpen));

  return (
    <article className="bg-background border border-outline-variant rounded p-6 lg:p-8 flex flex-col gap-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-outline-variant">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-3 text-label-sm">
            <span
              className={`font-label text-label-sm tabular-nums ${
                study.primaryBadge ? 'text-on-primary-container' : 'text-on-surface'
              }`}
            >
              {study.numberLabel}
            </span>
            <span aria-hidden="true" className="text-outline">
              ·
            </span>
            <span className="font-label text-label-md text-on-surface-variant">
              {study.roleLabel}
            </span>
          </div>
          <h3 className="font-headline text-headline-md text-on-surface">{study.title}</h3>
        </div>
        <p className="font-body text-body-md text-on-surface-variant max-w-md">{study.summary}</p>
      </header>

      {/* Verified Key Results Grid */}
      {study.keyResults && study.keyResults.length > 0 && (
        <div
          className={`grid grid-cols-1 gap-4 ${
            study.keyResults.length === 3
              ? 'sm:grid-cols-3'
              : 'sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {study.keyResults.map((metric) => (
            <div
              key={metric.label}
              className="bg-surface-container border border-outline-variant rounded-sm p-4 flex flex-col gap-1.5"
            >
              <span
                className={`font-title text-title-lg tabular-nums ${
                  metric.accent ? 'text-on-primary-container' : 'text-on-surface'
                }`}
              >
                {metric.value}
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">{metric.label}</span>
              {metric.progress && (
                <div
                  className="w-full h-1.5 bg-surface-container-high overflow-hidden flex mt-1"
                  role="progressbar"
                  aria-label="Repeat purchase rate increased from 18 percent to 34 percent"
                  aria-valuenow={metric.progress.basePercent + metric.progress.liftPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full bg-outline"
                    style={{ width: `${metric.progress.basePercent}%` }}
                  />
                  <div
                    className="h-full bg-primary"
                    style={{ width: `${metric.progress.liftPercent}%` }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Campaign Performance Evidence */}
      {study.evidence && (
        <div className="border-t border-outline-variant pt-6 flex flex-col gap-6">
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-on-primary-container">
              {study.evidence.kicker}
            </span>
            <h4 className="font-title text-title-lg text-on-surface">{study.evidence.heading}</h4>
            <p className="font-body text-body-md text-on-surface-variant">
              {study.evidence.description}
            </p>
          </div>

          {/* Verified Matched Row Figures */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 bg-surface-container border border-outline-variant rounded-sm p-4">
            {study.evidence.matchedMetrics.map((item) => (
              <div key={item.label} className="flex flex-col gap-0.5">
                <span
                  className={`font-title text-title-md tabular-nums ${
                    item.accent ? 'text-on-primary-container' : 'text-on-surface'
                  }`}
                >
                  {item.value}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">{item.label}</span>
              </div>
            ))}
          </div>

          {/* Responsive Screenshot Gallery */}
          <div className="grid grid-cols-1 gap-6">
            {study.evidence.screenshots.map((shot) => (
              <figure
                key={shot.title}
                className="bg-surface-container border border-outline-variant rounded overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onOpenLightbox(shot)}
                  aria-label={`Enlarge ${shot.title} screenshot`}
                  className="group relative w-full bg-background p-3 sm:p-4 text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <SafeImage
                    src={shot.src}
                    alt={shot.alt}
                    fallbackLabel={shot.title}
                    fallbackAspectClass="aspect-[16/5]"
                    className="w-full h-auto object-contain rounded-sm border border-outline-variant transition-opacity duration-state-change group-hover:opacity-95"
                  />
                  <span className="mt-3 inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-variant group-hover:text-on-surface transition-colors duration-state-change">
                    <ZoomIn className="w-4 h-4" aria-hidden="true" />
                    <span>Click to view full-size screenshot</span>
                  </span>
                </button>
                <figcaption className="px-4 pb-4 pt-3 border-t border-outline-variant flex flex-col gap-1">
                  <span className="font-title text-title-md text-on-surface">{shot.title}</span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {shot.caption}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}

      {/* Expandable Responsibilities */}
      <div className={study.keyResults ? 'border-t border-outline-variant pt-4' : 'pt-1'}>
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="w-full flex items-center justify-between gap-4 py-1 text-left text-on-surface hover:text-on-primary-container transition-colors duration-state-change cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
        >
          <span className="font-title text-title-md">Key Responsibilities &amp; Execution</span>
          <ChevronDown
            className={`w-5 h-5 text-on-surface-variant shrink-0 transition-transform duration-state-change ${
              isOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {isOpen && (
          <ul className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 text-on-surface-variant font-body text-body-md">
            {study.responsibilities.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export function CaseStudiesSection({ onOpenLightbox }: CaseStudiesSectionProps) {
  return (
    <section id="case-studies" className="bg-surface-container border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl py-20">
        <div className="flex flex-col gap-3 mb-12 max-w-2xl">
          <span className="font-label text-label-md text-on-surface-variant">Case Studies</span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Selected Work. Measurable Outcomes.
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            A selection of marketing projects where strategy, execution, and performance data came
            together.
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {CASE_STUDIES.map((study) => (
            <CaseStudyCard key={study.id} study={study} onOpenLightbox={onOpenLightbox} />
          ))}
        </div>
      </div>
    </section>
  );
}
