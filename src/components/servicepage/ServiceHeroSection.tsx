export const ServiceHeroSection = () => {
  return (
    <section className="py-20 md:py-32 px-5 sm:px-6 md:px-16 lg:px-24 max-w-[1440px] mx-auto text-center flex flex-col items-center pt-20 md:pt-28">
      <span className="section-label" style={{ display: 'block', textAlign: 'center' }}>
        What We Offer
      </span>
      <h1 className="section-heading mb-5" style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)', textAlign: 'center' }}>
        Our <span className="text-gold">Services</span>
      </h1>
      <p className="text-text-secondary text-sm md:text-base lg:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
        We blend structural integrity with artisan craftsmanship - creating ceilings that are
        architectural statements, not just surfaces.
      </p>
    </section>
  );
};
