import { FaWhatsapp } from 'react-icons/fa';

const MAPS_EMBED = 'https://maps.google.com/maps?q=Super+Ceiling+Decorations+Bapatla&output=embed&z=16';
const MAPS_URL = 'https://maps.google.com/?q=Super+Ceiling+Decorations+Bapatla';

const contactActions = [
  {
    id: 'whatsapp',
    label: 'WhatsApp Us',
    sublabel: '+91 92488 97902',
    icon: <FaWhatsapp size={18} />,
    href: 'https://wa.me/919248897902',
    external: true,
    iconBg: '#25D366',
  },
  {
    id: 'call',
    label: 'Call Us',
    sublabel: '+91 92488 97902',
    icon: <span className="material-symbols-outlined text-[20px]">call</span>,
    href: 'tel:+919248897902',
    external: false,
    iconBg: '#111',
  },
  {
    id: 'location',
    label: 'Get Directions',
    sublabel: 'Islampeta, Bapatla',
    icon: <span className="material-symbols-outlined text-[20px]">location_on</span>,
    href: MAPS_URL,
    external: true,
    iconBg: '#b8972e',
  },
];

export const ServiceAreaSection = () => {
  return (
    <section className="py-16 md:py-24 px-5 sm:px-6 md:px-16 lg:px-24 max-w-[1440px] mx-auto overflow-hidden">

      {/* Section header */}
      <div className="mb-10 md:mb-14 text-center lg:text-left">
        <span className="section-label">Where We Work</span>
        <h2 className="section-heading">Our Service Area</h2>
      </div>

      <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">

        {/* Left */}
        <div className="flex-1 flex flex-col gap-6 w-full max-w-md">
          <p className="text-text-secondary text-sm md:text-base leading-relaxed">
            We proudly serve <strong className="text-text-primary font-semibold">Bapatla</strong> and
            all surrounding areas within a{' '}
            <strong className="text-text-primary font-semibold">70 KM radius</strong>, delivering
            reliable ceiling solutions for homes and commercial spaces.
          </p>

          <div className="flex flex-col gap-3 mt-2">
            {contactActions.map((action) => (
              <a
                key={action.id}
                href={action.href}
                target={action.external ? '_blank' : undefined}
                rel={action.external ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-4 border border-border rounded-[8px] px-5 py-4 bg-card-bg hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 group no-underline"
              >
                {/* Left icon chip */}
                <span
                  className="w-10 h-10 rounded-[6px] flex items-center justify-center text-white flex-shrink-0"
                  style={{ background: action.iconBg }}
                >
                  {action.icon}
                </span>

                {/* Text */}
                <span className="flex flex-col flex-1">
                  <span className="text-sm font-700 text-text-primary font-bold group-hover:text-gold transition-colors">
                    {action.label}
                  </span>
                  <span className="text-xs text-text-secondary mt-0.5">{action.sublabel}</span>
                </span>

                {/* Circular arrow */}
                <span className="arrow-circle arrow-circle-gold group-hover:translate-x-1 transition-transform">
                  <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Right — live map */}
        <div className="flex-1 w-full">
          <div className="rounded-[8px] overflow-hidden border border-border shadow-sm h-[300px] sm:h-[380px]">
            <iframe
              title="Super Ceiling Decorations — Bapatla"
              src={MAPS_EMBED}
              width="100%"
              height="100%"
              style={{ border: 0, display: 'block' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
