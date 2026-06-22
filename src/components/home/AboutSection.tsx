const features = [
  {
    id: 1,
    icon: <span className="material-symbols-outlined text-[20px] text-gold">groups</span>,
    title: 'Skilled Professionals',
    description: 'Experienced team with meticulous attention to every detail.',
  },
  {
    id: 2,
    icon: <span className="material-symbols-outlined text-[20px] text-gold">sync</span>,
    title: 'End-to-End Solutions',
    description: 'Design, installation, and repairs — all under one roof.',
  },
  {
    id: 3,
    icon: <span className="material-symbols-outlined text-[20px] text-gold">check_circle</span>,
    title: 'Premium Materials',
    description: 'Trusted brands and long-lasting finishes that look great for years.',
  },
  {
    id: 4,
    icon: <span className="material-symbols-outlined text-[20px] text-gold">schedule</span>,
    title: 'On-Time Delivery',
    description: 'Clear timelines, transparent communication, reliable execution.',
  },
];

export const AboutSection = () => {
  return (
    <section className="py-16 md:py-24 px-5 sm:px-6 md:px-16 lg:px-24 max-w-[1440px] mx-auto overflow-hidden">

      {/* Section header */}
      <div className="mb-10 md:mb-14 text-center lg:text-left">
        <span className="section-label">About Us</span>
        <h2 className="section-heading">
          Why Clients Trust Us
        </h2>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">

        {/* Left — body text */}
        <div className="flex-1 text-text-secondary text-sm md:text-base leading-relaxed flex flex-col gap-5 text-center lg:text-left">
          <p>
            <strong className="text-text-primary font-semibold">Super Ceiling Decorations</strong> is Bapatla's
            trusted ceiling solutions provider - specializing in POP, Gypsum, PVC ceilings, and
            expert ceiling repairs for homes and commercial spaces.
          </p>
          <p>
            With 20+ years of hands-on experience, we focus on clean execution, durable materials,
            and designs that genuinely elevate the look and comfort of your space. Every project is
            handled with{' '}
            <span className="text-gold font-semibold">transparency</span> and a commitment
            to long-term quality.
          </p>
          <a
            href="#about"
            className="text-sm font-bold tracking-wider text-gold hover:opacity-70 transition-opacity mt-2 inline-block text-center lg:text-left"
          >
            OUR FULL STORY →
          </a>
        </div>

        {/* Right — feature pills */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="flex items-start gap-4 border border-border rounded-[8px] p-5 bg-card-bg hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-[6px] bg-gold/10 border border-gold/25 flex items-center justify-center">
                {feature.icon}
              </div>
              <div>
                <h4 className="text-text-primary font-semibold text-sm mb-1">{feature.title}</h4>
                <p className="text-text-secondary text-xs leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
