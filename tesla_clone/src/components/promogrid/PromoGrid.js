import React from 'react';
import './PromoGrid.css';

// Import the images for the promo cards
import currentOffersImage from '../../images/Homepage-Grid-Current-Offers.avif';
import shareholderMeetingImage from '../../images/ASM-2025-Homepage-Grid-US.avif';

const PromoGrid = () => {
  return (
    <section className="promo-section">
      <div className="promo-container">
        {/* Card 1: Current Offers */}
        <div className="promo-card">
          <div className="promo-card__text">
            <h2>Current Offers</h2>
            <p>Limited inventory. Take delivery today.</p>
            <a href="/#" className="promo-card__button">Learn More</a>
          </div>
          <div className="promo-card__image">
            <img src={currentOffersImage} alt="Tesla vehicle lineup" />
          </div>
        </div>

        {/* Card 2: Annual Shareholder Meeting */}
        <div className="promo-card">
          <div className="promo-card__text">
            <h2>Annual Shareholder Meeting</h2>
            <p>The future of Tesla is in your hands. Learn why your vote matters.</p>
            <a href="/#" className="promo-card__button">Learn More</a>
          </div>
          <div className="promo-card__image">
            <img src={shareholderMeetingImage} alt="Tesla Semi truck at sunset" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoGrid;