export const ServicesSection = () => {
  const services = [
    {
      id: 1,
      title: 'POP Ceilings',
      description: 'Elegant Plaster of Paris designs - intricate motifs, smooth finishes, and sculpted patterns that define every room.',
      image: '/service-pop.png',
    },
    {
      id: 2,
      title: 'Gypsum Ceilings',
      description: 'Sleek gypsum board installations with perfectly flat surfaces, fire resistance, and integrated LED cove lighting.',
      image: '/service-gypsum.png',
    },
    {
      id: 3,
      title: 'PVC Ceilings',
      description: '100% waterproof PVC ceiling panels - ideal for kitchens, bathrooms, and utility spaces with zero maintenance.',
      image: '/service-pvc.png',
    },
    {
      id: 4,
      title: 'Ceiling Repairs',
      description: 'Expert restoration and repair services that bring damaged ceilings back to their original strength and appearance.',
      image: '/service-repair.png',
    },
  ];

  return (
    <section className="py-16 md:py-24 px-5 sm:px-6 md:px-16 lg:px-24 max-w-[1440px] mx-auto overflow-hidden">

      {/* Section header */}
      <div className="mb-10 md:mb-14 text-center lg:text-left">
        <span className="section-label">What We Do</span>
        <h2 className="section-heading">Our Services</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className="group flex flex-col bg-card-bg rounded-[8px] overflow-hidden border border-border shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_32px_rgba(0,0,0,0.09)]"
          >
            {/* Image */}
            <div className="p-3">
              <div className="overflow-hidden rounded-[6px]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-[180px] sm:h-[200px] object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Content */}
            <div className="p-5 pt-2 flex flex-col flex-grow">
              <h3 className="text-lg font-bold text-text-primary mb-2">{service.title}</h3>
              <p className="text-text-secondary text-sm flex-grow leading-relaxed mb-4">
                {service.description}
              </p>
              <a
                href="#services"
                className="text-gold text-xs font-bold tracking-wider flex items-center gap-1.5 hover:gap-3 transition-all duration-200"
              >
                VIEW DETAILS <span>→</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
