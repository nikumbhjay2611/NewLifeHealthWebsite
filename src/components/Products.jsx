import React, { useState, useEffect, useRef } from 'react';
import { products, categories } from '../data/products';
import './Products.css';

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const filtered = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <section id="products" className={`products ${visible ? 'products--visible' : ''}`} ref={ref}>
      <div className="container">
        {/* Header */}
        <div className="products__header">
          <span className="products__eyebrow">What We Offer</span>
          <h2 className="products__title">Our <em>Equipment Range</em></h2>
          <p className="products__sub">
            All equipment is available for purchase or rent. Contact us for pricing and availability.
          </p>
        </div>

        {/* Filter */}
        <div className="products__filters">
          <button
            className={`products__filter-btn ${activeCategory === 'All' ? 'products__filter-btn--active' : ''}`}
            onClick={() => setActiveCategory('All')}
          >
            All ({products.length})
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              className={`products__filter-btn ${activeCategory === cat ? 'products__filter-btn--active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="products__grid">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} delay={i} visible={visible} />
          ))}
        </div>

        {/* CTA */}
        <div className="products__cta">
          <div className="products__cta-text">
            <h3>Don't see what you need?</h3>
            <p>We stock a wide range. Call us or visit our shop in Hadapsar.</p>
          </div>
          <a
            href="#contact"
            className="products__cta-btn"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Get in Touch
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, delay, visible }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="product-card"
      style={{ animationDelay: `${(delay % 4) * 80}ms` }}
    >
      <div className="product-card__img-wrap">
        {imgError ? (
          <div className="product-card__img-placeholder">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="18" height="18" rx="3" stroke="var(--teal)" strokeWidth="1.5" />
              <circle cx="8.5" cy="8.5" r="1.5" fill="var(--teal)" />
              <path d="M21 15l-5-5L5 21" stroke="var(--teal)" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span>{product.name}</span>
          </div>
        ) : (
          <img
            src={product.imageSrc}
            alt={product.name}
            className="product-card__img"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        )}
        <span className="product-card__category">{product.category}</span>
        <div className="product-card__hover-overlay">
          <button
            className="product-card__enquire"
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
          >
            Enquire Now
          </button>
        </div>
      </div>
      <div className="product-card__body">
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__desc">{product.description}</p>
        <div className="product-card__actions">
          <span className="product-card__badge product-card__badge--buy">Buy</span>
          <span className="product-card__badge product-card__badge--rent">Rent</span>
          <button
            className="product-card__link"
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
          >
            Ask for Price →
          </button>
        </div>
      </div>
    </div>
  );
}
