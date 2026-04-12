import { useState, useEffect } from 'react';
import './Hero.css';

const slides = [
  {
    title: "Caring for\nYour Loved\nOnes",
    subtitle: "Premium medical equipment for home care, patient support, and elderly assistance.",
    highlight: "Rent or Buy",
    bg: "slide-1",
  },
  {
    title: "Modern\nMobility\nSolutions",
    subtitle: "Wheelchairs, walkers, and assistive devices designed for comfort and independence.",
    highlight: "Wide Range",
    bg: "slide-2",
  },
  {
    title: "Oxygen &\nRespiratory\nCare",
    subtitle: "Medical-grade oxygen concentrators and respiratory equipment, available for rent.",
    highlight: "Available Now",
    bg: "slide-3",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => goTo((current + 1) % slides.length), 15000);
    return () => clearInterval(interval);
  }, [current]);

  const goTo = (idx) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent(idx);
      setAnimating(false);
    }, 400);
  };

  const slide = slides[current];

  return (
    <section className="hero" id="home">
      {/* Background layers */}
      <div className={`hero__bg hero__bg--${slide.bg} ${animating ? 'hero__bg--out' : 'hero__bg--in'}`} />
      <div className="hero__overlay" />

      {/* Floating shapes */}
      <div className="hero__shapes">
        <div className="hero__shape hero__shape--1" />
        <div className="hero__shape hero__shape--2" />
        <div className="hero__shape hero__shape--3" />
      </div>

      {/* Medical cross decoration */}
      <div className="hero__cross-deco">
        <svg viewBox="0 0 60 60" fill="none">
          <rect x="22" y="4" width="16" height="52" rx="8" fill="currentColor" opacity="0.15"/>
          <rect x="4" y="22" width="52" height="16" rx="8" fill="currentColor" opacity="0.15"/>
        </svg>
      </div>

      <div className="container hero__content">
        <div className={`hero__text ${animating ? 'hero__text--out' : 'hero__text--in'}`}>
          <span className="hero__badge">
            <span className="hero__badge-dot" />
            {slide.highlight}
          </span>
          <h1 className="hero__title">
            {slide.title.split('\n').map((line, i) => (
              <span key={i} className="hero__title-line" style={{ animationDelay: `${i * 0.1 + 0.1}s` }}>
                {line}
              </span>
            ))}
          </h1>
          <p className="hero__subtitle">{slide.subtitle}</p>

          <div className="hero__actions">
            <button className="hero__btn hero__btn--primary" onClick={() => {
              document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              View Products
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
            <button className="hero__btn hero__btn--secondary" onClick={() => {
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              Get in Touch
            </button>
          </div>

          {/* Stats */}
          <div className="hero__stats">
            {[['500+', 'Products'], ['10+', 'Years Exp.'], ['24/7', 'Support']].map(([num, label]) => (
              <div key={label} className="hero__stat">
                <span className="hero__stat-num">{num}</span>
                <span className="hero__stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Slide card visual */}
        <div className="hero__visual">
          <div className="hero__card">
            <div className="hero__card-icon">
              {current === 0 && <BedIcon />}
              {current === 1 && <WheelchairIcon />}
              {current === 2 && <OxygenIcon />}
            </div>
            <p className="hero__card-label">{['Hospital Beds', 'Mobility Aids', 'Oxygen Therapy'][current]}</p>
          </div>
          <div className="hero__gst">
            <span>GST: 27BSLPJ4896F1Z7</span>
          </div>
        </div>
      </div>

      {/* Slide Dots */}
      <div className="hero__dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`hero__dot ${i === current ? 'hero__dot--active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll hint */}
      <div className="hero__scroll-hint">
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
}

const BedIcon = () => (
  <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M2 20v-8a2 2 0 012-2h16a2 2 0 012 2v8"/>
    <path d="M2 20h20"/>
    <path d="M2 10V6a2 2 0 012-2h4"/>
    <rect x="10" y="4" width="10" height="6" rx="1"/>
  </svg>
);

const WheelchairIcon = () => (
  <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="5" r="1.5"/>
    <path d="M12 7v6l4 4"/>
    <path d="M8 11h8"/>
    <circle cx="9" cy="19" r="2"/>
    <circle cx="17" cy="19" r="2"/>
    <path d="M9 17v-4l3-2"/>
  </svg>
);

const OxygenIcon = () => (
  <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="7" y="3" width="10" height="18" rx="3"/>
    <path d="M10 3V2M14 3V2"/>
    <path d="M10 8h4M10 12h4M10 16h4"/>
    <path d="M5 8h2M17 8h2"/>
  </svg>
);
