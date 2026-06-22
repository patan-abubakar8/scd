import { FiInstagram } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const PHONE_PRIMARY = '9248897902';
const PHONE_SECONDARY = '9110714796';
const EMAIL = 'patan.abubakar.2002@gmail.com';
const ADDRESS_LINE1 = '5, 14-4-28, 14-4-32/1, Islampeta';
const ADDRESS_LINE2 = 'Maddiboinavaripalem, Bapatla, AP 522101';
const MAPS_URL = 'https://maps.google.com/?q=Super+Ceiling+Decorations+Bapatla';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Contact', href: '#contact' },
];

const serviceLinks = ['POP Ceilings', 'Gypsum Ceilings', 'PVC Ceilings', 'Ceiling Repairs'];

export const Footer = () => {
  return (
    <footer style={{ background: '#111', color: '#fff', fontFamily: 'var(--font-sans), sans-serif' }}>
      {/* Main footer body */}
      <div
        style={{
          maxWidth: 1440,
          margin: '0 auto',
          padding: 'clamp(48px, 6vw, 80px) clamp(20px, 5vw, 96px) clamp(40px, 5vw, 64px)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 'clamp(32px, 4vw, 56px)',
        }}
      >
        {/* Brand column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 280 }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <img src="/scd-logo-white.png" alt="Super Ceiling Decorations" style={{ height: 34, width: 'auto', objectFit: 'contain' }} />
          </div>
          <p style={{ fontSize: 13, color: '#9ca3af', lineHeight: 1.7, margin: 0 }}>
            Bapatla's trusted ceiling solutions provider - POP, Gypsum, PVC, and expert repairs
            for homes and commercial spaces since 2004.
          </p>

          {/* Social */}
          <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
            <a
              href="https://instagram.com/super.ceiling.decorations"
              target="_blank"
              rel="noopener noreferrer"
              title="Instagram"
              style={{
                width: 36, height: 36, borderRadius: 6,
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#d1d5db', textDecoration: 'none',
                transition: 'background 0.2s, color 0.2s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.background = '#b8972e';
                (e.currentTarget as HTMLAnchorElement).style.color = '#fff';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.07)';
                (e.currentTarget as HTMLAnchorElement).style.color = '#d1d5db';
              }}
            >
              <FiInstagram size={15} />
            </a>
            <a
              href={`https://wa.me/91${PHONE_PRIMARY}`}
              target="_blank"
              rel="noopener noreferrer"
              title="WhatsApp"
              style={{
                width: 36, height: 36, borderRadius: 6,
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#d1d5db', textDecoration: 'none',
                transition: 'background 0.2s, color 0.2s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.background = '#25D366';
                (e.currentTarget as HTMLAnchorElement).style.color = '#fff';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.07)';
                (e.currentTarget as HTMLAnchorElement).style.color = '#d1d5db';
              }}
            >
              <FaWhatsapp size={15} />
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#b8972e', margin: '0 0 4px' }}>
            Navigation
          </p>
          {navLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              style={{ fontSize: 14, color: '#9ca3af', textDecoration: 'none', fontWeight: 500, transition: 'color 0.15s' }}
              onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#fff')}
              onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#9ca3af')}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Services */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#b8972e', margin: '0 0 4px' }}>
            Services
          </p>
          {serviceLinks.map(s => (
            <a
              key={s}
              href="#services"
              style={{ fontSize: 14, color: '#9ca3af', textDecoration: 'none', fontWeight: 500, transition: 'color 0.15s' }}
              onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#fff')}
              onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#9ca3af')}
            >
              {s}
            </a>
          ))}
        </div>

        {/* Contact */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#b8972e', margin: '0 0 4px' }}>
            Contact
          </p>

          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'flex', gap: 10, textDecoration: 'none', color: '#9ca3af', transition: 'color 0.15s' }}
            onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#fff')}
            onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#9ca3af')}
          >
            <span className="material-symbols-outlined text-[18px]" style={{ color: '#b8972e', flexShrink: 0, marginTop: 1 }}>location_on</span>
            <span style={{ fontSize: 13, lineHeight: 1.6 }}>
              {ADDRESS_LINE1}<br />{ADDRESS_LINE2}
            </span>
          </a>

          <a
            href={`tel:+91${PHONE_PRIMARY}`}
            style={{ display: 'flex', gap: 10, textDecoration: 'none', color: '#9ca3af', alignItems: 'center', transition: 'color 0.15s' }}
            onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#fff')}
            onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#9ca3af')}
          >
            <span className="material-symbols-outlined text-[16px]" style={{ color: '#b8972e', flexShrink: 0 }}>call</span>
            <span style={{ fontSize: 13 }}>{PHONE_PRIMARY}</span>
          </a>

          <a
            href={`tel:+91${PHONE_SECONDARY}`}
            style={{ display: 'flex', gap: 10, textDecoration: 'none', color: '#9ca3af', alignItems: 'center', transition: 'color 0.15s' }}
            onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#fff')}
            onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#9ca3af')}
          >
            <span className="material-symbols-outlined text-[16px]" style={{ color: '#b8972e', flexShrink: 0 }}>call</span>
            <span style={{ fontSize: 13 }}>{PHONE_SECONDARY}</span>
          </a>

          <a
            href={`mailto:${EMAIL}`}
            style={{ display: 'flex', gap: 10, textDecoration: 'none', color: '#9ca3af', alignItems: 'center', transition: 'color 0.15s' }}
            onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#fff')}
            onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#9ca3af')}
          >
            <span className="material-symbols-outlined text-[16px]" style={{ color: '#b8972e', flexShrink: 0 }}>mail</span>
            <span style={{ fontSize: 13, wordBreak: 'break-all' }}>{EMAIL}</span>
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          borderTop: '1px solid rgba(255,255,255,0.08)',
          maxWidth: 1440,
          margin: '0 auto',
          padding: '18px clamp(20px, 5vw, 96px)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <p style={{ fontSize: 12, color: '#6b7280', margin: 0 }}>
          © {new Date().getFullYear()} Super Ceiling Decorations · Bapatla, Andhra Pradesh
        </p>
        <p style={{ fontSize: 12, color: '#6b7280', margin: 0 }}>
          All rights reserved
        </p>
      </div>
    </footer>
  );
};
