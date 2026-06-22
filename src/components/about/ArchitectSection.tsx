export const ArchitectSection = () => {
  return (
    <section className="py-16 md:py-24 px-5 sm:px-6 md:px-16 lg:px-24 max-w-[1440px] mx-auto">
      
      {/* Section header */}
      <div className="mb-10 md:mb-14 text-center lg:text-left">
        <span className="section-label">The Team</span>
        <h2 className="section-heading">The Architect of Ambiance</h2>
      </div>

      <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-center max-w-4xl mx-auto">
        
        {/* Photo */}
        <div className="flex-shrink-0">
          <div className="rounded-[8px] border border-gold/30 p-1.5 shadow-[0_8px_32px_rgba(184,151,46,0.15)]">
            <img
              src="/Patan-Munna.png"
              alt="Patan Munna — Founder, Super Ceiling Decorations"
              className="w-[260px] md:w-[300px] h-[340px] md:h-[380px] object-cover object-top rounded-[6px]"
            />
          </div>
        </div>

        {/* Bio */}
        <div className="flex flex-col gap-6 text-center md:text-left">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-text-primary tracking-tight">
              Patan Munna
            </h3>
            <p className="text-gold font-semibold mt-1.5 tracking-widest text-xs md:text-sm uppercase">
              Founder & Master Contractor
            </p>
          </div>

          <div className="text-text-secondary text-sm md:text-base leading-relaxed flex flex-col gap-4">
            <p>
              With over <span className="text-text-primary font-semibold">20+ years of experience</span> and
              more than <span className="text-text-primary font-semibold">500+ projects</span> delivered
              across Andhra Pradesh, Patan Munna is a trusted name in premium ceiling and interior
              solutions.
            </p>
            <p>
              His work reflects precision, craftsmanship, and an unwavering commitment to creating
              refined architectural experiences that clients remember for a lifetime.
            </p>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            {['20+ Years', '500+ Projects', 'Bapatla, AP', '70 KM Coverage'].map((badge) => (
              <span
                key={badge}
                className="text-xs font-semibold border border-gold/25 bg-gold/10 text-gold rounded-[6px] px-3 py-1.5"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
