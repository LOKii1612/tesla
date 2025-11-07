import React, { useState, useEffect } from 'react';
import './Carousel.css';

// Import your 5 carousel images
import slide1 from '../../images/caro1.jpg';
import slide2 from '../../images/caro2.jpg';
import slide3 from '../../images/caro3.jpg';
import slide4 from '../../images/caro4.jpg';
import slide5 from '../../images/caro5.jpg';

const slides = [
    {
      image: slide1,
      tag: 'Sports Sedan',
      title: 'Model 3',
      subtitle: '2.99% APR Available',
      primaryBtn: { text: 'Order Now', href: '#' },
      secondaryBtn: { text: 'Learn More', href: '#' },
    },
    {
      image: slide2,
      tag: 'Electric SUV',
      title: 'Model Y',
      subtitle: 'Lease Starting at $399/mo',
      primaryBtn: { text: 'Order Now', href: '#' },
      secondaryBtn: { text: 'Learn More', href: '#' },
    },
    {
      image: slide3,
      tag: 'Luxury SUV',
      title: 'Model X',
      subtitle: 'Plaid Performance',
      primaryBtn: { text: 'Order Now', href: '#' },
      secondaryBtn: { text: 'Learn More', href: '#' },
    },
    {
      image: slide4,
      tag: 'Luxury Sedan',
      title: 'Model S',
      subtitle: '0-60 mph in 1.99s',
      primaryBtn: { text: 'Order Now', href: '#' },
      secondaryBtn: { text: 'Learn More', href: '#' },
    },
    {
      image: slide5,
      tag: 'Revolutionary Pickup',
      title: 'Cybertruck',
      subtitle: 'Available Now',
      primaryBtn: { text: 'Order Now', href: '#' },
      secondaryBtn: { text: 'Learn More', href: '#' },
    },
  ];
  
  const Carousel = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const itemsToShow = 3; // Show 3 slides at once
  
    useEffect(() => {
      const timer = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % slides.length);
      }, 7000);
      return () => clearInterval(timer);
    }, []);
  
    const goNext = () => setCurrentIndex((prev) => (prev + 1) % slides.length);
    const goPrev = () => setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
    const goToSlide = (i) => setCurrentIndex(i);
  
    return (
      <div className="carousel">
        <div
          className="carousel__track"
          style={{ transform: `translateX(-${currentIndex * (100 / itemsToShow)}%)` }}
        >
          {slides.map((slide, idx) => (
            <div key={idx} className="carousel__slide">
              <img src={slide.image} alt={slide.title} />
              <div className="carousel__overlay">
                <p className="carousel__tag">{slide.tag}</p>
                <h2 className="carousel__title">{slide.title}</h2>
                <p className="carousel__subtitle">{slide.subtitle}</p>
                <div className="carousel__buttons">
                  <a href={slide.primaryBtn.href} className="carousel__btn primary">{slide.primaryBtn.text}</a>
                  <a href={slide.secondaryBtn.href} className="carousel__btn secondary">{slide.secondaryBtn.text}</a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Arrows */}
        <button className="carousel__arrow carousel__arrow--left" onClick={goPrev}>
          &#10094;
        </button>
        <button className="carousel__arrow carousel__arrow--right" onClick={goNext}>
          &#10095;
        </button>

        {/* Dots */}
        <div className="carousel__dots">
          {slides.map((_, idx) => (
            <span
              key={idx}
              className={`carousel__dot ${idx === currentIndex ? 'active' : ''}`}
              onClick={() => goToSlide(idx)}
            />
          ))}
        </div>
      </div>
    );
  };

export default Carousel;