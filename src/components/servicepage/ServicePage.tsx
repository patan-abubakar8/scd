import { ServiceHeroSection } from './ServiceHeroSection';
import { ServiceListSection } from './ServiceListSection';

export const ServicePage = () => {
  return (
    <div className="w-full bg-bg">
      <ServiceHeroSection />
      <ServiceListSection />
    </div>
  );
};
