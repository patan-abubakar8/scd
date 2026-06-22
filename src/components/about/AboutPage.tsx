import { AboutHeroSection } from './AboutHeroSection';
import { JourneySection } from './JourneySection';
import { MissionVisionSection } from './MissionVisionSection';
import { ArchitectSection } from './ArchitectSection';

interface IAboutPageProps {
  onBookAppointment?: () => void;
}

export const AboutPage = ({ onBookAppointment }: IAboutPageProps) => {
  return (
    <div className="w-full bg-bg">
      <AboutHeroSection onBookAppointment={onBookAppointment} />
      <JourneySection />
      <MissionVisionSection />
      <ArchitectSection />
    </div>
  );
};
