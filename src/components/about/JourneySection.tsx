export const JourneySection = () => {
  return (
    <section className="py-16 md:py-24 px-5 sm:px-6 md:px-16 lg:px-24 max-w-[1440px] mx-auto">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
        
        {/* Left — text & stats */}
        <div className="flex-1 text-center lg:text-left">
          <span className="section-label">Our Journey</span>
          <h2 className="section-heading mb-8">
            Two Decades of<br />
            <span className="text-gold">Excellence</span>
          </h2>
          <div className="text-text-secondary text-sm md:text-base leading-relaxed flex flex-col gap-4 mb-10">
            <p>
              For two decades, Super Ceiling Decorations has been at the forefront of
              architectural innovation in Andhra Pradesh.
            </p>
            <p>
              What started as a small workshop of master craftsmen has evolved into the
              region's premier destination for bespoke ceiling solutions.
            </p>
            <p>
              Our philosophy remains unchanged: <span className="text-text-primary font-semibold">every square inch is a canvas for perfection.</span>
            </p>
          </div>

          {/* Stat pills */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-3">
            {[
              { value: '20+', label: 'Years Experience' },
              { value: '500+', label: 'Projects Delivered' },
            ].map((s) => {
              const hasPlus = s.value.endsWith('+');
              const num = hasPlus ? s.value.slice(0, -1) : s.value;
              return (
                <div
                  key={s.label}
                  className="border border-border rounded-[8px] px-7 py-5 flex flex-col items-center justify-center bg-card-bg min-w-[160px]"
                >
                  <span className="text-2xl font-bold text-text-primary mb-1 inline-flex items-baseline">
                    {num}
                    {hasPlus && <span className="text-gold font-bold ml-0.5 select-none">+</span>}
                  </span>
                  <span className="text-gold text-[10px] sm:text-xs font-bold tracking-widest uppercase">{s.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right — craftsmanship photo */}
        <div className="flex-1 w-full flex justify-center lg:justify-end">
          <div className="rounded-[8px] overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-border w-full max-w-lg lg:max-w-none">
            <img
              src="/about-excellence.png"
              alt="Artisan craftsmanship at Super Ceiling Decorations"
              className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
