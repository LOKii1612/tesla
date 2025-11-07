import React from 'react';
import { FiZap, FiCircle } from 'react-icons/fi'; // Icons for Superchargers (Zap) and Destination Chargers (Circle)
import './FindChargeBanner.css';

const FindChargeBanner = () => {
  return (
    <section className="find-charge-banner">
      <div className="charge-banner__left">
        <h2 className="charge-banner__title">Find Your Charge</h2>
        <p className="charge-banner__subtitle">
          View the network of Tesla Superchargers and Destination Chargers available near you.
        </p>
        <div className="charge-banner__buttons">
          <a href="/#" className="btn btn--dark">View Network</a>
          <a href="/#" className="btn btn--light">Learn More</a>
        </div>
      </div>

      <div className="charge-banner__right">
        <div className="stats-item">
          <div className="stats-item__numbers">
            {/* The main number */}
            33,543 
            {/* Red icon for Superchargers */}
            <FiZap size={24} className="stats-item__icon stats-item__icon--red" />
          </div>
          <div className="stats-item__label">Superchargers</div>
        </div>

        <div className="stats-item">
          <div className="stats-item__numbers">
            {/* The main number */}
            10,439 
            {/* Grey icon for Destination Chargers */}
            <FiCircle size={24} className="stats-item__icon stats-item__icon--grey" />
          </div>
          <div className="stats-item__label">Destination Chargers</div>
        </div>
      </div>
    </section>
  );
};

export default FindChargeBanner;