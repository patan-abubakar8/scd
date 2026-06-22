import { FaWhatsapp } from 'react-icons/fa';

const PHONE_PRIMARY = '9248897902';
const PHONE_SECONDARY = '9110714796';
const EMAIL = 'patan.abubakar.2002@gmail.com';
const ADDRESS_LINE1 = '5, 14-4-28, 14-4-32/1, Islampeta';
const ADDRESS_LINE2 = 'Maddiboinavaripalem, Bapatla, AP 522101';
const MAPS_URL = 'https://maps.google.com/?q=Super+Ceiling+Decorations+Bapatla';
const MAPS_EMBED = 'https://maps.google.com/maps?q=Super+Ceiling+Decorations+Bapatla&output=embed&z=16';

// ─── Contact Card ─────────────────────────────────────────────────────────────
const ContactCard = ({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) => (
  <div className="border border-border rounded-[8px] p-6 bg-card-bg flex flex-col gap-5 hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 h-full">
    {/* Header - Side by Side */}
    <div className="flex items-center gap-4 border-b border-border/50 pb-4">
      <div className="w-10 h-10 rounded-[6px] bg-gold/10 border border-gold/25 flex items-center justify-center text-gold flex-shrink-0">
        {icon}
      </div>
      <h3 className="font-bold text-base md:text-lg text-text-primary tracking-tight">{title}</h3>
    </div>
    <div className="flex flex-col gap-3 pt-1">{children}</div>
  </div>
);

// ─── Contact Link ─────────────────────────────────────────────────────────────
const ContactLink = ({
  href,
  label,
  sublabel,
  external,
}: {
  href: string;
  label: string;
  sublabel?: string;
  external?: boolean;
}) => (
  <a
    href={href}
    target={external ? '_blank' : undefined}
    rel={external ? 'noopener noreferrer' : undefined}
    className="flex items-center justify-between gap-3 group no-underline"
  >
    <span className="flex flex-col gap-0.5">
      <span className="text-sm font-bold text-text-primary group-hover:text-gold transition-colors">
        {label}
      </span>
      {sublabel && <span className="text-xs text-text-secondary">{sublabel}</span>}
    </span>
    <span className="arrow-circle arrow-circle-gold group-hover:translate-x-1 transition-transform flex-shrink-0">
      <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
    </span>
  </a>
);

// ─── Main Page ────────────────────────────────────────────────────────────────
export const ContactPage = () => {
  return (
    <div className="bg-bg min-h-screen py-16 md:py-24 px-5 sm:px-6 md:px-16 lg:px-24 max-w-[1440px] mx-auto">

      {/* Page header — consistent with all sections */}
      <div className="text-center mb-12 md:mb-16">
        <span className="section-label" style={{ display: 'block', textAlign: 'center' }}>
          Get In Touch
        </span>
        <h1 className="section-heading" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          Contact <span className="text-gold">Us</span>
        </h1>
        <p className="text-text-secondary text-sm md:text-base leading-relaxed max-w-md mx-auto mt-4">
          Reach out through any channel below - we'll get back to you promptly.
        </p>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5 mb-8">

        {/* Phone */}
        <div className="sm:col-span-1 lg:col-span-2">
          <ContactCard icon={<span className="material-symbols-outlined text-[20px]">call</span>} title="Call Us">
            <ContactLink href={`tel:+91${PHONE_PRIMARY}`} label={PHONE_PRIMARY} sublabel="Tap to call" />
            <ContactLink href={`tel:+91${PHONE_SECONDARY}`} label={PHONE_SECONDARY} sublabel="Tap to call" />
          </ContactCard>
        </div>

        {/* WhatsApp */}
        <div className="sm:col-span-1 lg:col-span-2">
          <ContactCard icon={<FaWhatsapp size={18} />} title="WhatsApp">
            <ContactLink href={`https://wa.me/91${PHONE_PRIMARY}`} label={PHONE_PRIMARY} sublabel="Chat on WhatsApp" external />
            <ContactLink href={`https://wa.me/91${PHONE_SECONDARY}`} label={PHONE_SECONDARY} sublabel="Chat on WhatsApp" external />
          </ContactCard>
        </div>

        {/* Email */}
        <div className="sm:col-span-2 lg:col-span-2">
          <ContactCard icon={<span className="material-symbols-outlined text-[20px]">mail</span>} title="Email Us">
            <ContactLink href={`mailto:${EMAIL}`} label={EMAIL} sublabel="Opens Gmail" />
          </ContactCard>
        </div>

        {/* Spacer to center bottom row items on desktop */}
        <div className="hidden lg:block lg:col-span-1" />

        {/* Location */}
        <div className="sm:col-span-1 lg:col-span-2">
          <ContactCard icon={<span className="material-symbols-outlined text-[20px]">location_on</span>} title="Our Location">
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start justify-between gap-3 group no-underline h-full"
            >
              <span className="flex flex-col gap-0.5">
                <span className="text-sm font-bold text-text-primary group-hover:text-gold transition-colors leading-relaxed">
                  {ADDRESS_LINE1}<br />{ADDRESS_LINE2}
                </span>
                <span className="text-xs text-text-secondary">Open in Maps</span>
              </span>
              <span className="arrow-circle arrow-circle-gold group-hover:translate-x-1 transition-transform flex-shrink-0 mt-1">
                <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
              </span>
            </a>
          </ContactCard>
        </div>

        {/* Hours */}
        <div className="sm:col-span-1 lg:col-span-2">
          <ContactCard icon={<span className="material-symbols-outlined text-[20px]">schedule</span>} title="Business Hours">
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-text-primary">Mon – Sat</span>
                <span className="text-sm font-bold text-gold">9 AM – 7 PM</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Sunday</span>
                <span className="text-xs font-medium text-text-secondary bg-border px-2.5 py-1 rounded-[6px]">By Appointment</span>
              </div>
            </div>
          </ContactCard>
        </div>

        {/* Spacer */}
        <div className="hidden lg:block lg:col-span-1" />

      </div>

      {/* Live map */}
      <div className="rounded-[8px] overflow-hidden border border-border shadow-sm mb-8" style={{ height: 360 }}>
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

      {/* CTA strip */}
      <div className="bg-card-bg border border-border rounded-[8px] p-8 md:p-12 flex flex-wrap items-center justify-between gap-6">
        <div>
          <p className="text-[#b8972e] text-xs font-bold tracking-[0.14em] uppercase mb-2">
            Ready to transform your space?
          </p>
          <h2 className="text-text-primary font-bold text-xl md:text-2xl" style={{ letterSpacing: '-0.02em' }}>
            Let's start your ceiling project today.
          </h2>
        </div>
        <div className="flex gap-3 flex-wrap">
          <a
            href={`tel:+91${PHONE_PRIMARY}`}
            className="inline-flex items-center gap-2.5 bg-[#b8972e] text-white px-6 py-3 rounded-[6px] text-sm font-bold no-underline hover:opacity-90 transition-opacity"
          >
            <span className="material-symbols-outlined text-[16px]">call</span>
            <span>Call Now</span>
            <span className="arrow-circle flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.2)', width: 24, height: 24 }}>
              <span className="material-symbols-outlined text-[12px]">arrow_forward</span>
            </span>
          </a>
          <a
            href={`https://wa.me/91${PHONE_PRIMARY}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 border border-border text-text-primary bg-card-bg px-6 py-3 rounded-[6px] text-sm font-bold no-underline hover:border-[#b8972e] transition-colors"
          >
            <FaWhatsapp size={16} />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};
