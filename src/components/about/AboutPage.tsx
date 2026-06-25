import { AboutHeroSection } from './AboutHeroSection';
import { JourneySection } from './JourneySection';
import { MissionVisionSection } from './MissionVisionSection';
import { ArchitectSection } from './ArchitectSection';

export const AboutPage = () => {
  return (
    <div className="w-full bg-bg">
      <AboutHeroSection />
      <JourneySection />
      <MissionVisionSection />
      <ArchitectSection />
    </div>
  );
};
