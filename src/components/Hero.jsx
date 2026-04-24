import React, { useState, useEffect, useCallback } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    src: '/images/hero.png',
    alt: 'Nissan Almera – Stylish Sedan',
    label: 'Nissan Almera',
    tag: 'Sedan · Reliable · Fuel-Efficient',
  },
  {
    src: '/images/car1.png',
    alt: 'Suzuki Wagon R – Compact Hatchback',
    label: 'Suzuki Wagon R',
    tag: 'Hatchback · Spacious · Economical',
  },
  {
    src: '/images/car2.png',
    alt: 'Kia Seltos – Premium SUV',
    label: 'Kia Seltos',
    tag: 'SUV · Bold · Feature-Packed',
  },
];

const AUTOPLAY_INTERVAL = 4000;

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState('next');

  const goTo = useCallback(
    (index, dir = 'next') => {
      if (animating) return;
      setDirection(dir);
      setAnimating(true);
      setTimeout(() => {
        setCurrent(index);
        setAnimating(false);
      }, 500);
    },
    [animating]
  );

  const next = useCallback(() => {
    goTo((current + 1) % slides.length, 'next');
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + slides.length) % slides.length, 'prev');
  }, [current, goTo]);

  useEffect(() => {
    const timer = setInterval(next, AUTOPLAY_INTERVAL);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="hero">
      {/* Background decorative blobs */}
      <div className="hero-blob hero-blob-1" />
      <div className="hero-blob hero-blob-2" />

      <div className="container">
        <div className="hero-layout">

          {/* ── Left: text column ── */}
          <div className="hero-text-col">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Premium Auto Dealership
            </div>

            <h1 className="hero-title">
              Experience the Joy of Driving{' '}
              <span className="hero-title-accent">Exceptional</span> Cars.
            </h1>

            <p className="hero-subtitle">
              Welcome to Dinuka Traders, where trust meets performance. Discover
              our curated collection of luxury and premium vehicles tailored for
              your journey.
            </p>

            <div className="hero-cta-group">
              <a href="#listings" className="btn btn-primary">
                View Inventory <ArrowRight size={18} />
              </a>
              <a href="#contact" className="btn btn-outline">
                Contact Us
              </a>
            </div>

            {/* Stats strip */}
            <div className="hero-stats">
              <div className="hero-stat">
                <span className="hero-stat-number">200+</span>
                <span className="hero-stat-label">Vehicles Sold</span>
              </div>
              <div className="hero-stat-divider" />
              <div className="hero-stat">
                <span className="hero-stat-number">5★</span>
                <span className="hero-stat-label">Customer Rating</span>
              </div>
              <div className="hero-stat-divider" />
              <div className="hero-stat">
                <span className="hero-stat-number">10+</span>
                <span className="hero-stat-label">Years of Trust</span>
              </div>
            </div>
          </div>

          {/* ── Right: carousel column ── */}
          <div className="hero-carousel-col">
            <div className="hero-carousel">

              {/* Slides */}
              <div className="carousel-track">
                {slides.map((slide, i) => (
                  <div
                    key={i}
                    className={`carousel-slide ${
                      i === current
                        ? animating
                          ? `slide-exit-${direction}`
                          : 'slide-active'
                        : 'slide-hidden'
                    }`}
                  >
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      className="carousel-img"
                    />
                    {/* Slide label */}
                    <div className="carousel-label">
                      <span className="carousel-label-name">{slide.label}</span>
                      <span className="carousel-label-tag">{slide.tag}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Arrow controls */}
              <button
                className="carousel-arrow carousel-arrow-left"
                onClick={prev}
                aria-label="Previous car"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                className="carousel-arrow carousel-arrow-right"
                onClick={next}
                aria-label="Next car"
              >
                <ChevronRight size={20} />
              </button>

              {/* Dots */}
              <div className="carousel-dots">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    className={`carousel-dot ${i === current ? 'dot-active' : ''}`}
                    onClick={() => goTo(i, i > current ? 'next' : 'prev')}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>

              {/* Progress bar */}
              <div className="carousel-progress">
                <div
                  className="carousel-progress-bar"
                  key={current}
                  style={{ animationDuration: `${AUTOPLAY_INTERVAL}ms` }}
                />
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
