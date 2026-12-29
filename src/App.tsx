import { useState } from 'react';
import { ArchitectureSection } from './components/ArchitectureSection';
import { ContactAndFooterSection } from './components/ContactAndFooterSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PillarsAndWorkflowSection } from './components/PillarsAndWorkflowSection';
import { ResumeModal } from './components/ResumeModal';

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="paper-grain min-h-screen text-[var(--color-ink)]">
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main>
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <ExperienceSection />
        <ExpertiseSection />
        <ArchitectureSection />
        <PillarsAndWorkflowSection />
        <ContactAndFooterSection onOpenResume={() => setResumeOpen(true)} />
      </main>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;
