import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Mail } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  onOpenCvModal: () => void;
}

export function ContactSection({ onOpenCvModal }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <>
      <section id="contact" className="bg-surface-container border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <span className="font-label text-label-md text-on-surface-variant">Get in Touch</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Let&apos;s Talk About Growth.
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
                Whether you&apos;re looking for a performance marketer, exploring a growth
                opportunity, or discussing an e-commerce project, I&apos;d be glad to connect.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}?subject=Performance%20Marketing%20Inquiry`}
                  className="inline-flex items-center justify-center bg-primary text-on-primary px-6 py-3 rounded-sm font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Contact Me
                </a>

                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  className="inline-flex items-center justify-center gap-2 bg-transparent text-on-surface border border-outline px-5 py-3 rounded-sm font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-surface-container-high focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-surface"
                >
                  <Mail className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>Email</span>
                </a>

                <a
                  href={PORTFOLIO_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-transparent text-on-surface border border-outline px-5 py-3 rounded-sm font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-surface-container-high focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-surface"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-[18px] h-[18px]" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenCvModal}
                  className="inline-flex items-center justify-center gap-2 bg-background text-on-surface border border-outline-variant px-5 py-3 rounded-sm font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-surface-container-high cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-surface"
                >
                  <FileText className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>Download CV</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-background border border-outline-variant rounded p-6 lg:p-8 flex flex-col gap-6">
              <div className="flex flex-col gap-1 pb-4 border-b border-outline-variant">
                <span className="font-label text-label-sm text-on-surface-variant">Email</span>
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${PORTFOLIO_PROFILE.email}`}
                    className="font-title text-title-md text-on-surface hover:text-on-primary-container transition-colors duration-state-change truncate"
                  >
                    {PORTFOLIO_PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PORTFOLIO_PROFILE.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                        <span className="text-on-surface">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-1 pb-4 border-b border-outline-variant">
                <span className="font-label text-label-sm text-on-surface-variant">LinkedIn</span>
                <a
                  href={PORTFOLIO_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-title text-title-md text-on-surface hover:text-on-primary-container transition-colors duration-state-change truncate"
                >
                  {PORTFOLIO_PROFILE.linkedinDisplay}
                </a>
              </div>

              <div className="flex flex-col gap-1 pb-4 border-b border-outline-variant">
                <span className="font-label text-label-sm text-on-surface-variant">WhatsApp</span>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={PORTFOLIO_PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-title text-title-md text-on-surface tabular-nums hover:text-on-primary-container transition-colors duration-state-change"
                  >
                    {PORTFOLIO_PROFILE.whatsappNumber}
                  </a>
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopy(PORTFOLIO_PROFILE.whatsappNumber, 'phone')}
                      aria-label="Copy WhatsApp number"
                      className="inline-flex items-center gap-1 font-label text-label-sm text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {copiedField === 'phone' ? (
                        <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
                    </button>
                    <a
                      href={PORTFOLIO_PROFILE.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-label text-label-sm text-on-primary-container underline decoration-outline underline-offset-4 hover:decoration-primary transition-colors duration-state-change whitespace-nowrap"
                    >
                      Chat
                    </a>
                    <a
                      href={`tel:${PORTFOLIO_PROFILE.whatsappTel}`}
                      className="font-label text-label-sm text-on-surface-variant underline decoration-outline underline-offset-4 hover:text-on-surface transition-colors duration-state-change whitespace-nowrap"
                    >
                      Call
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface-variant">Location</span>
                <span className="font-title text-title-md text-on-surface">
                  {PORTFOLIO_PROFILE.location}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-title text-title-md text-on-surface">
              {PORTFOLIO_PROFILE.roleLine}
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              {PORTFOLIO_PROFILE.location}
            </span>
          </div>

          <div className="flex flex-col md:items-end gap-2">
            <div className="flex items-center gap-6">
              <a
                href={PORTFOLIO_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-body-sm text-on-surface hover:text-on-primary-container transition-colors duration-state-change"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${PORTFOLIO_PROFILE.email}`}
                className="font-body text-body-sm text-on-surface hover:text-on-primary-container transition-colors duration-state-change"
              >
                Email
              </a>
            </div>
            <p className="font-body text-body-sm text-on-surface-variant">
              Copyright © 2026 {PORTFOLIO_PROFILE.name}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
