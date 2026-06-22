interface IAboutHeroSectionProps {
  onBookAppointment?: () => void;
}

export const AboutHeroSection = ({ onBookAppointment }: IAboutHeroSectionProps) => {
  return (
    <section className="py-20 md:py-32 px-5 sm:px-6 md:px-16 lg:px-24 max-w-[1440px] mx-auto text-center flex flex-col items-center pt-20 md:pt-28">
      <span className="section-label" style={{ display: 'block', textAlign: 'center' }}>
        Our Story
      </span>
      <h1 className="section-heading mb-5" style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)', textAlign: 'center' }}>
        The <span className="text-gold">Super</span> Story
      </h1>
      <p className="text-text-secondary text-sm md:text-base lg:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
        Crafting extraordinary overhead experiences since 2004. We redefine the boundaries of
        interior architecture through precision, artistry, and decades of craftsmanship.
      </p>
      <button
        onClick={onBookAppointment}
        className="bg-black text-white px-8 py-3.5 text-sm font-bold tracking-wider hover:bg-gold transition-colors duration-300 rounded-[8px]"
      >
        Book Free Appointment
      </button>
    </section>
  );
};
