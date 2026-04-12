import React from 'react';
import './Footer.css';

const FOOTER_LINKS = [
  {
    heading: "Quick Links",
    links: [
      { label: "Home", href: "#home" },
      { label: "About Us", href: "#about" },
      { label: "Products", href: "#products" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    heading: "Products",
    links: [
      { label: "Hospital Beds" },
      { label: "Wheelchairs" },
      { label: "Oxygen Concentrators" },
      { label: "Mobility Aids" },
      { label: "Daily Care Products" },
      { label: "Monitoring Devices" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "Equipment Rental" },
      { label: "Equipment Purchase" },
      { label: "Home Delivery" },
      { label: "Setup & Support" },
    ],
  },
];

export default function Footer() {
  const scrollTo = (href) => {
    if (!href) return;
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="container footer__top-inner">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <svg width="36" height="36" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="15" stroke="var(--accent)" strokeWidth="1.5"/>
                <path d="M16 8v16M8 16h16" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round"/>
              </svg>
              <div>
                <strong>Newlife</strong> <span>Healthcare</span>
                <span>Equipment, Accessories & More</span>
              </div>
            </div>
            <p className="footer__brand-desc">
              Newlife With New Solutions — serving families across Pune with quality medical equipment for patient care and elderly support since over a decade.
            </p>
            <div className="footer__gstin">GSTIN: 27BSLPJ4896F1Z7</div>
            <div className="footer__socials">
              <a href="tel:9665124471" aria-label="Phone" className="footer__social">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
                </svg>
              </a>
              <a href="mailto:jaynik2611@gmail.com" aria-label="Email" className="footer__social">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="https://wa.me/919665124471" aria-label="WhatsApp" className="footer__social" target="_blank" rel="noreferrer">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.108.549 4.086 1.508 5.807L0 24l6.337-1.48A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.8 9.8 0 01-5.003-1.369l-.36-.213-3.76.878.896-3.658-.234-.376A9.8 9.8 0 012.182 12C2.182 6.573 6.573 2.182 12 2.182S21.818 6.573 21.818 12 17.427 21.818 12 21.818z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Links */}
          {FOOTER_LINKS.map((col) => (
            <div className="footer__col" key={col.heading}>
              <h4 className="footer__col-heading">{col.heading}</h4>
              <ul className="footer__col-links">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.href ? (
                      <button onClick={() => scrollTo(link.href)} className="footer__link">
                        {link.label}
                      </button>
                    ) : (
                      <span className="footer__link footer__link--static">{link.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {new Date().getFullYear()} Newlife Healthcare. All rights reserved.</p>
          <p>Shop No.34, Amar Samruddhi, Opp. Mulchand Mill, Ravi Darshan Chowk, Hadapsar, Pune – 411028</p>
        </div>
      </div>
    </footer>
  );
}
