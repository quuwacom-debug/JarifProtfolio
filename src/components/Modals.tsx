import { useEffect } from 'react';
import { Download, Mail, X } from 'lucide-react';
import {
  generateCvSummaryText,
  PORTFOLIO_PROFILE,
  type EvidenceScreenshot,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CvModal({ isOpen, onClose }: CvModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadSummary = () => {
    const content = generateCvSummaryText();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Jarif-Khan-CV-Summary.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-background/85 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-surface-container border border-outline rounded max-w-lg w-full p-6 lg:p-8 flex flex-col gap-6">
        <div className="flex items-start justify-between gap-4 border-b border-outline-variant pb-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-on-primary-container">
              Curriculum Vitae
            </span>
            <h3 id="cv-modal-title" className="font-headline text-headline-md text-on-surface">
              {PORTFOLIO_PROFILE.name} — CV
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close CV dialog"
            className="inline-flex items-center justify-center w-9 h-9 bg-background text-on-surface border border-outline-variant rounded-sm hover:bg-surface-container-high cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <X className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-3 text-body-md text-on-surface-variant">
          <p>
            Performance Marketer based in Dhaka, Bangladesh specializing in Meta Ads, Growth
            Marketing, E-commerce Optimization, and Conversion Tracking.
          </p>
          <p className="text-on-surface font-medium">
            To receive the latest PDF copy of my CV directly, reach out via email or LinkedIn, or
            download a quick text summary below.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={`mailto:${PORTFOLIO_PROFILE.email}?subject=CV%20Request%20%E2%80%94%20Jarif%20Khan`}
            className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-5 py-2.5 rounded-sm font-body text-label-lg whitespace-nowrap shrink-0 hover:bg-primary-container transition-colors duration-state-change"
          >
            <Mail className="w-[18px] h-[18px]" aria-hidden="true" />
            <span>Request CV via Email</span>
          </a>
          <button
            type="button"
            onClick={handleDownloadSummary}
            className="inline-flex items-center justify-center gap-2 bg-transparent text-on-surface border border-outline px-5 py-2.5 rounded-sm font-body text-label-lg whitespace-nowrap shrink-0 hover:bg-surface-container-high transition-colors duration-state-change cursor-pointer"
          >
            <Download className="w-[18px] h-[18px]" aria-hidden="true" />
            <span>Save Summary</span>
          </button>
          <a
            href={PORTFOLIO_PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-transparent text-on-surface-variant hover:text-on-surface px-3 py-2.5 font-body text-label-lg whitespace-nowrap shrink-0 underline decoration-outline underline-offset-4 transition-colors duration-state-change"
          >
            LinkedIn Profile
          </a>
        </div>
      </div>
    </div>
  );
}

interface EvidenceLightboxProps {
  screenshot: EvidenceScreenshot | null;
  onClose: () => void;
}

export function EvidenceLightbox({ screenshot, onClose }: EvidenceLightboxProps) {
  useEffect(() => {
    if (!screenshot) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [screenshot, onClose]);

  if (!screenshot) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-background/90 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
    >
      <div className="bg-surface-container border border-outline rounded max-w-6xl w-full p-4 sm:p-6 flex flex-col gap-4 max-h-[92vh]">
        <div className="flex items-start justify-between gap-4 border-b border-outline-variant pb-3">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-on-primary-container">
              Meta-Attributed Evidence
            </span>
            <h3 id="lightbox-title" className="font-title text-title-lg text-on-surface">
              {screenshot.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enlarged screenshot"
            className="inline-flex items-center justify-center w-9 h-9 bg-background text-on-surface border border-outline-variant rounded-sm hover:bg-surface-container-high cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <X className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>

        <div className="bg-background border border-outline-variant rounded-sm p-2 sm:p-4 flex justify-center overflow-auto">
          <SafeImage
            src={screenshot.src}
            alt={screenshot.alt}
            fallbackLabel={screenshot.title}
            fallbackAspectClass="aspect-[16/5]"
            className="w-full h-auto max-h-[72vh] object-contain"
          />
        </div>

        <p className="font-body text-body-sm text-on-surface-variant">{screenshot.caption}</p>
      </div>
    </div>
  );
}
