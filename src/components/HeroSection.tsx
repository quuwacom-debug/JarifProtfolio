import { ArrowDown, Mail } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  return (
    <section id="home" className="border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl py-8 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-stretch">
          {/* Left Column: Editorial Bio Stack */}
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col justify-center gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-block w-6 h-1 bg-primary" aria-hidden="true" />
              <span className="font-label text-label-md text-on-surface-variant tracking-wider">
                {PORTFOLIO_PROFILE.kicker}
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              {PORTFOLIO_PROFILE.heroHeadline}
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {PORTFOLIO_PROFILE.heroBio}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#case-studies"
                className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-sm font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>Explore My Work</span>
                <ArrowDown className="w-[18px] h-[18px]" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-transparent text-on-surface border border-outline px-6 py-3 rounded-sm font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-surface-container-high hover:border-on-surface-variant focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-surface"
              >
                <Mail className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>Contact With Me</span>
              </a>
            </div>

            {/* Metadata & Direct Links */}
            <div className="pt-6 mt-2 border-t border-outline-variant grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface-variant">Consultant</span>
                <span className="font-body text-body-sm text-on-surface">
                  {PORTFOLIO_PROFILE.consultantLabel}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface-variant">Location</span>
                <span className="font-body text-body-sm text-on-surface">
                  {PORTFOLIO_PROFILE.location}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface-variant">Connect</span>
                <div className="flex items-center gap-4">
                  <a
                    href={PORTFOLIO_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-body-sm text-on-surface underline decoration-outline underline-offset-4 hover:decoration-primary transition-colors duration-state-change"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={`mailto:${PORTFOLIO_PROFILE.email}`}
                    className="font-body text-body-sm text-on-surface underline decoration-outline underline-offset-4 hover:decoration-primary transition-colors duration-state-change"
                  >
                    Email
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Portrait & Attribution Chart Card */}
          <div className="order-1 lg:order-2 lg:col-span-5 flex flex-col">
            <div className="bg-surface-container border border-outline-variant rounded overflow-hidden flex flex-col h-full">
              <div className="relative pt-6 px-6 bg-surface-container flex justify-center items-end flex-1 min-h-[280px]">
                <SafeImage
                  src={PORTFOLIO_PROFILE.portraitUrl}
                  alt="Jarif Khan, Performance Marketer"
                  fallbackLabel="Jarif Khan — Performance Marketer"
                  fallbackAspectClass="aspect-[4/5]"
                  className="w-full max-w-[340px] h-auto object-contain object-bottom"
                />
              </div>

              {/* Performance Attribution Sparkline Strip */}
              <div className="border-t border-outline-variant bg-background p-5 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    Attribution &amp; Efficiency Index
                  </span>
                  <span className="font-label text-label-sm text-on-primary-container tabular-nums whitespace-nowrap shrink-0">
                    4.8x–5.6x ROAS
                  </span>
                </div>

                <svg
                  viewBox="0 0 360 56"
                  className="w-full h-14 overflow-visible"
                  role="img"
                  aria-label="Performance trajectory chart showing campaign efficiency lift"
                >
                  <line x1="0" y1="52" x2="360" y2="52" stroke="#2A313B" strokeWidth="1" />
                  <line
                    x1="0"
                    y1="28"
                    x2="360"
                    y2="28"
                    stroke="#2A313B"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <polyline
                    fill="none"
                    stroke="#9A968D"
                    strokeWidth="1.5"
                    points="0,46 55,44 110,39 165,36 220,28 275,18 330,10 360,8"
                  />
                  <polyline
                    fill="none"
                    stroke="#C50337"
                    strokeWidth="2"
                    points="165,36 220,28 275,18 330,10 360,8"
                  />
                  <circle cx="360" cy="8" r="3.5" fill="#C50337" />
                </svg>

                <div className="flex items-center justify-between gap-2 text-on-surface-variant">
                  <span className="font-label text-label-sm tabular-nums">480+ Purchases</span>
                  <span className="font-label text-label-sm tabular-nums">18% → 34% Retention</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
