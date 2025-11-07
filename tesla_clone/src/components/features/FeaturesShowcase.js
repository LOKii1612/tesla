import React, { useRef, useState, useEffect } from 'react';
import './FeaturesShowcase.css';

// Import the video and image files you provided
import fsdVideo from '../../videos/Homepage-FSD-Desktop.webm'; // Your video file
import featuresImage from '../../images/Homepage-Features-Desktop.avif'; // Your image file

const FeaturesShowcase = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true); // Start playing by default, or false for paused
  const [isMuted, setIsMuted] = useState(true); // Start muted by default

  // This effect will ensure the video tries to play and is muted on load
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true; // Ensure it's muted
      videoRef.current.play().catch(error => {
        // Autoplay was prevented. Show a play button.
        console.log("Autoplay was prevented:", error);
        setIsPlaying(false);
      });
    }
  }, []); // Run once on mount

  const togglePlay = () => {
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section className="features-showcase-section">
      <div className="features-showcase-container">
        {/* Card 1: Full Self-Driving (Video) */}
        <div className="features-card video-card">
          <video
            ref={videoRef}
            className="features-card__video"
            src={fsdVideo}
            loop
            autoPlay
            muted={isMuted} // Dynamically set muted
            playsInline // Important for mobile autoplay
          ></video>

          <div className="features-card__video-overlay">
            <button className="video-control-button" onClick={togglePlay}>
              {isPlaying ? '❚❚' : '▶'}
            </button>
            {/* You can add a mute button here if desired */}
            {/* <button className="video-control-button mute-button" onClick={() => setIsMuted(!isMuted)}>
              {isMuted ? '🔇' : '🔊'}
            </button> */}
          </div>

          <div className="features-card__content">
            <h2 className="features-card__title">Full Self-Driving (Supervised)</h2>
            <div className="features-card__buttons">
              <a href="/#" className="features-card__button features-card__button--primary">Demo Drive</a>
              <a href="/#" className="features-card__button features-card__button--secondary">Learn More</a>
            </div>
          </div>
        </div>

        {/* Card 2: Features That Come Standard (Image) */}
        <div className="features-card image-card">
          <img src={featuresImage} alt="Tesla Model X with hood open" className="features-card__image" />
          <div className="features-card__content features-card__content--overlay">
            <h2 className="features-card__title">Features That Come Standard</h2>
            <div className="features-card__buttons">
              <a href="/#" className="features-card__button features-card__button--primary">Discover</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesShowcase;