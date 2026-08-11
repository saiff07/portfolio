import { MainLayout } from './layouts/MainLayout';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { SelectedWorkSection } from './components/sections/SelectedWorkSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { SkillsSection } from './components/sections/SkillsSection';
// import { EducationSection } from './components/sections/EducationSection';
import { ContactSection } from './components/sections/ContactSection';
// import { ProjectsSection } from './components/sections/ProjectsSection'; // Preserved for future personal projects

export function App() {
  return (
    <MainLayout>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <SelectedWorkSection />
      <SkillsSection />
      {/* <EducationSection /> */}
      <ContactSection />
      {/* <ProjectsSection /> */}
    </MainLayout>
  );
}

export default App;
