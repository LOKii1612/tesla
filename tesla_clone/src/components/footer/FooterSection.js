import React from 'react';
import './FooterSection.css';

const FooterSection = () => {
  return (
    <div className="footer-wrapper">
      {/* First Div: Terms Caption */}
      <div className="terms-caption-container">
        <p className="tds-text-caption">
          ¹Terms subject to change. <a href="/#" className="tds-link">Learn more.</a>
        </p>
      </div>

      {/* Second Div: Footer Navigation */}
      <nav className="tds-footer-nav">
        <ul>
          <li><a href="/#">Tesla © 2025</a></li>
          <li><a href="/#">Privacy & Legal</a></li>
          <li><a href="/#">Vehicle Recalls</a></li>
          <li><a href="/#">Contact</a></li>
          <li><a href="/#">News</a></li>
          <li><a href="/#">Get Updates</a></li>
          <li><a href="/#">Locations</a></li>
          <li><a href="/#">Learn</a></li>
        </ul>
      </nav>
    </div>
  );
};

export default FooterSection;