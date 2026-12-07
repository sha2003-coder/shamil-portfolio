import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { AboutSection } from './components/sections/AboutSection';
import { EducationSection } from './components/sections/EducationSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { LearningJourneySection } from './components/sections/LearningJourneySection';
import { ContactSection } from './components/sections/ContactSection';
import { ResumeModal } from './components/ui/ResumeModal';
import { profileData } from './data/profile';

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  const handleOpenResume = () => {
    if (profileData.resumePdfUrl) {
      const link = document.createElement('a');
      link.href = profileData.resumePdfUrl;
      link.download = 'AJM_Shamil_CV.pdf';
      link.click();
      return;
    }
    setResumeOpen(true);
  };

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] selection:bg-[var(--text-primary)] selection:text-[var(--bg-canvas)]">
          <Navbar onOpenResume={handleOpenResume} />

          <main>
            <Hero onOpenResume={handleOpenResume} />
            <AboutSection />
            <EducationSection />
            <SkillsSection />
            <ProjectsSection />
            <LearningJourneySection />
            <ContactSection />
          </main>

          <Footer />

          <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
