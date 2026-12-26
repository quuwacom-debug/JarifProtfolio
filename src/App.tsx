import { useState } from 'react';
import { ApproachSection } from './components/ApproachSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { HeroSection } from './components/HeroSection';
import { HighlightsSection } from './components/HighlightsSection';
import { CvModal, EvidenceLightbox } from './components/Modals';
import { Navbar } from './components/Navbar';
import { ToolsSection } from './components/ToolsSection';
import type { EvidenceScreenshot } from './data/portfolioData';

export default function App() {
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [activeScreenshot, setActiveScreenshot] = useState<EvidenceScreenshot | null>(null);

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <Navbar />

      <main>
        <HeroSection />
        <HighlightsSection />
        <ExpertiseSection />
        <CaseStudiesSection onOpenLightbox={setActiveScreenshot} />
        <ExperienceSection />
        <ToolsSection />
        <ApproachSection />
        <ContactSection onOpenCvModal={() => setCvModalOpen(true)} />
      </main>

      <CvModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
      <EvidenceLightbox
        screenshot={activeScreenshot}
        onClose={() => setActiveScreenshot(null)}
      />
    </div>
  );
}
