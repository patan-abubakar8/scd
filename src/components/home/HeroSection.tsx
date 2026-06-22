import { ImageCollage } from '../ui/ImageCollage';

interface IHeroSectionProps {
  onBookAppointment: () => void;
}

export const HeroSection = ({ onBookAppointment }: IHeroSectionProps) => {
  return (
    <section className="flex flex-col lg:flex-row items-center justify-between py-8 md:py-24 px-5 sm:px-6 md:px-16 lg:px-24 max-w-[1440px] mx-auto min-h-[calc(100vh-250px)] gap-8 lg:gap-8 overflow-hidden">
      <div className="flex-1 w-full max-w-[500px] z-10 text-center lg:text-left">
        <h1 className="text-[2.5rem] sm:text-[3.5rem] md:text-6xl lg:text-[4.1rem] leading-[1.1] mb-4 md:mb-6 text-text-primary tracking-tight">
          <span className="whitespace-nowrap">
            <span className="font-extralight">SUPER</span> <span className="text-gold font-medium">CEILING</span>
          </span>
          <br />
          <span className="text-gold font-medium">DECORATIONS</span>
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-text-primary mb-8 md:mb-12 font-normal">
          Crafting Ceilings That <span className="text-gold font-medium">Define Your Space</span>
        </p>
        <button
          onClick={onBookAppointment}
          className="bg-text-primary text-bg py-3 md:py-4 px-6 md:px-10 rounded-[6px] text-base md:text-lg font-semibold transition-all duration-300 hover:bg-gold hover:text-white hover:-translate-y-1 shadow-none hover:shadow-card-hover w-full sm:w-auto"
        >
          Book free Appointment
        </button>
      </div>

      <div className="flex-1 flex justify-center items-center relative w-full max-w-[500px] h-full">
        <ImageCollage />
      </div>
    </section>
  );
};
