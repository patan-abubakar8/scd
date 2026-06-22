export const ServiceListSection = () => {
  const services = [
    {
      id: 1,
      title: 'POP Ceilings',
      description: 'Elevate your interiors with Plaster of Paris (POP) solutions that offer unparalleled flexibility. From intricate floral motifs to sleek recessed panels, our craftsmen sculpt surfaces that define the character of a room.',
      features: [
        'Custom Hand-Sculpted Patterns',
        'Seamless Architectural Integration',
        'Premium Matte & Gloss Finishes'
      ],
      linkText: 'EXPLORE POP SOLUTIONS \u2192',
      image: '/service-pop.png',
      imageLeft: true
    },
    {
      id: 2,
      title: 'Gypsum Ceilings',
      description: 'The hallmark of modern architecture. Our gypsum board installations provide perfectly flat, fire-resistant surfaces that serve as a clean canvas for advanced lighting systems and minimalist design.',
      features: [
        'High Fire Resistance & Safety',
        'Perfect Acoustic Insulation',
        'Geometric Precision & Clean Lines'
      ],
      linkText: 'EXPLORE GYPSUM SOLUTIONS \u2192',
      image: '/service-gypsum.png',
      imageLeft: false
    },
    {
      id: 3,
      title: 'PVC Ceilings',
      description: 'Designed for high-performance environments. Our PVC ceiling systems combine 100% waterproof integrity with low-maintenance longevity, perfect for spa facilities, modern kitchens, and utility spaces.',
      features: [
        '100% Waterproof & Termite Proof',
        'Lightweight Durable Structures',
        'Rapid Installation Protocols'
      ],
      linkText: 'EXPLORE PVC SOLUTIONS \u2192',
      image: '/service-pvc.png',
      imageLeft: true
    },
    {
      id: 4,
      title: 'Ceiling Repairs',
      description: 'Protecting the architectural legacy of your space. We provide specialized restoration services for historic cornices and modern repairs that restore original structural integrity and aesthetic brilliance.',
      features: [
        'Artisan Cornice Restoration',
        'Structural Reinforcement',
        'Matching Original Finishes'
      ],
      linkText: 'EXPLORE CEILING REPAIRS \u2192',
      image: '/service-repair.png',
      imageLeft: false
    }
  ];

  return (
    <section className="py-16 md:py-24 px-5 sm:px-6 md:px-16 lg:px-24 max-w-[1440px] mx-auto">
      <div className="flex flex-col gap-20 md:gap-32">
        {services.map((service) => (
          <div key={service.id} className={`flex flex-col ${service.imageLeft ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-10 md:gap-16 lg:gap-24`}>
            {/* Image Container */}
            <div className="w-full md:w-1/2 flex justify-center">
              <div className="relative w-full max-w-[500px] aspect-square rounded-[8px] overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.10)] border border-[#ede8df]">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            </div>
            
            {/* Content Container */}
            <div className="w-full md:w-1/2 flex flex-col justify-center">
              <h2 className="section-heading text-gold mb-5">{service.title}</h2>
              <p className="text-text-secondary text-base md:text-lg leading-relaxed mb-8">
                {service.description}
              </p>
              
              <ul className="space-y-4 mb-10">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-gold text-xl leading-none mt-[-2px]">&bull;</span>
                    <span className="text-text-secondary font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <a href="#" className="text-gold font-bold text-sm tracking-wider flex items-center gap-2 hover:opacity-80 transition-opacity w-fit">
                {service.linkText}
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
