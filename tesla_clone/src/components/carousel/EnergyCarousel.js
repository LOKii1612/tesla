// import React, { useState } from 'react';
// import './Carousel.css';
// import slide1 from '../images/caro1.jpg';
// import slide2 from '../images/caro2.jpg';
// import slide3 from '../images/caro3.jpg';
// import slide4 from '../images/caro4.jpg';
// import slide5 from '../images/caro5.jpg';

// const slides = [
//   {
//     image: slide1,
//     tag: 'Sports Sedan',
//     title: 'Model 3',
//     subtitle: '2.99% APR Available',
//     primaryBtn: { text: 'Order Now', href: '#' },
//     secondaryBtn: { text: 'Learn More', href: '#' },
//   },
//   {
//     image: slide2,
//     tag: 'Midsize SUV',
//     title: 'Model Y',
//     subtitle: '3.99% APR Available',
//     primaryBtn: { text: 'Order Now', href: '#' },
//     secondaryBtn: { text: 'Learn More', href: '#' },
//   },
//   {
//     image: slide3,
//     tag: 'Luxury SUV',
//     title: 'Model X',
//     subtitle: 'Plaid Performance',
//     primaryBtn: { text: 'Order Now', href: '#' },
//     secondaryBtn: { text: 'Learn More', href: '#' },
//   },
//   {
//     image: slide4,
//     tag: 'Luxury Sedan',
//     title: 'Model S',
//     subtitle: '0-60 mph in 1.99s',
//     primaryBtn: { text: 'Order Now', href: '#' },
//     secondaryBtn: { text: 'Learn More', href: '#' },
//   },
//   {
//     image: slide5,
//     tag: 'Utility Truck',
//     title: 'Cybertruck',
//     subtitle: '2.49% APR Available',
//     primaryBtn: { text: 'Order Now', href: '#' },
//     secondaryBtn: { text: 'Learn More', href: '#' },
//   },
// ];

// const VISIBLE_COUNT = 3;

// const Carousel = () => {
//   const [startIdx, setStartIdx] = useState(0);

//   const goToSlide = (idx) => {
//     // Ensure the selected slide is always the first visible slide
//     // If idx > slides.length - VISIBLE_COUNT, clamp to max start index
//     const maxStart = slides.length - VISIBLE_COUNT;
//     setStartIdx(idx > maxStart ? maxStart : idx);
//   };

//   // Get visible slides
//   const visibleSlides = [];
//   for (let i = 0; i < VISIBLE_COUNT; i++) {
//     visibleSlides.push(slides[(startIdx + i) % slides.length]);
//   }

//   return (
//     <div className="multi-carousel">
//       <div className="carousel__track">
//         {visibleSlides.map((slide, idx) => (
//           <div className="carousel__slide multi" key={idx}>
//             <img src={slide.image} alt={slide.title} />
//             <div className="carousel__overlay">
//               <p className="carousel__tag">{slide.tag}</p>
//               <h2 className="carousel__title">{slide.title}</h2>
//               <p className="carousel__subtitle">{slide.subtitle}</p>
//               <div className="carousel__buttons">
//                 <a href={slide.primaryBtn.href} className="carousel__btn primary">{slide.primaryBtn.text}</a>
//                 <a href={slide.secondaryBtn.href} className="carousel__btn secondary">{slide.secondaryBtn.text}</a>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//       <div className="carousel__dots">
//         {slides.map((_, idx) => (
//           <button
//             key={idx}
//             className={`carousel__dot${idx === startIdx ? ' active' : ''}`}
//             onClick={() => goToSlide(idx)}
//             aria-label={`Go to slide ${idx + 1}`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Carousel;



import React, { useState, useEffect } from 'react';
import './Carousel.css';

// Import your 5 carousel images
import slide1 from '../../images/solar.avif';
import slide2 from '../../images/powerwall.avif';
import slide3 from '../../images/soloroof.avif';
import slide4 from '../../images/megapack.avif';
//import slide5 from '../images/caro5.jpg';

const slides = [
    {
      image: slide1,
      //tag: 'Solar Panels',
      title: 'Solar Panels',
      subtitle: 'Use Solar Energy to Power Your Home and Charge Your Tesla',
      primaryBtn: { text: 'Order Now', href: '#' },
      secondaryBtn: { text: 'Learn More', href: '#' },
    },
    {
      image: slide2,
      //tag: 'Electric SUV',
      title: 'Powerwall',
      subtitle: 'Keep Your Lights On During Outages',
      primaryBtn: { text: 'Order Now', href: '#' },
      secondaryBtn: { text: 'Learn More', href: '#' },
    },
    {
      image: slide3,
      //tag: 'Luxury SUV',
      title: 'Solor Roof',
      subtitle: 'Generate Clean Energy With Your Roof',
      primaryBtn: { text: 'Order Now', href: '#' },
      secondaryBtn: { text: 'Learn More', href: '#' },
    },
    {
      image: slide4,
      ////tag: 'Luxury Sedan',
      title: 'Megapack',
      subtitle: 'Massive Batteries for Massive Energy Support',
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
      }, 5000);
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