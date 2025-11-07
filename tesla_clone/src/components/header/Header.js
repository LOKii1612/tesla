import React, { useState, useRef } from 'react';
import './Header.css';
import { FiHelpCircle, FiGlobe, FiUser } from 'react-icons/fi';
import MegaMenu from './MegaMenu';
import SimpleMenu from './SimpleMenu';
import MenuBackdrop from './MenuBackdrop';

// --- Image Imports ---
// Vehicle Images - UPDATED TO MATCH YOUR FILE NAMES
import modelSImage from '../../images/Mega-Menu-Vehicles-Model-S-New.avif'; // Corrected
import model3Image from '../../images/Mega-Menu-Vehicles-Model-3-Performance-LHD.avif'; // Corrected
import modelYImage from '../../images/Mega-Menu-Vehicles-Model-Y-2-v2.avif'; // Corrected
import modelXImage from '../../images/Mega-Menu-Vehicles-Model-X-New.avif'; // Corrected
import cybertruckImage from '../../images/Mega-Menu-Vehicles-Cybertruck-1x.avif'; // Corrected
import inventoryImage from '../../images/Mega-Menu-Vehicles-Inventory.avif'; // Corrected
// Energy Images
import solarPanelsImage from '../../images/Mega-Menu-Energy-Solar-Panels.avif';
import solarRoofImage from '../../images/Mega-Menu-Energy-Solar-Roof.avif';
import powerwallImage from '../../images/Mega-Menu-Energy-Powerwall-US.avif';
import megapackImage from '../../images/Mega-Menu-Energy-Megapack.avif';
// Charging Images
import chargingImage from '../../images/Mega-Menu-Charging-Charging.avif';
import homeChargingImage from '../../images/Mega-Menu-Charging-Home-Charging.avif';
import superchargingImage from '../../images/Mega-Menu-Charging-Supercharging-NA.avif';
import wallConnectorImage from '../../images/Mega-Menu-Charging-Charging-for-Business.avif';
import superchargerForBusImage from '../../images/Mega-Menu-Charging-Supercharger-For-Business.avif';
// Shop Images
import shopChargingImage from '../../images/Mega-Menu-Shop-Charging.avif';
import shopAccessoriesImage from '../../images/Mega-Menu-Shop-Vehicle-Accessories.avif';
import shopApparelImage from '../../images/Mega-Menu-Shop-Apparel.avif';
import shopLifestyleImage from '../../images/Mega-Menu-Shop-Lifestyle.avif';

// --- Data for Menus ---
const menuData = {
  vehicles: {
    type: 'mega',
    layout: 'vehicles',
    items: [
      { name: 'Model S', image: modelSImage, links: [{ text: 'Learn' }, { text: 'Order' }] },
      { name: 'Model 3', image: model3Image, links: [{ text: 'Learn' }, { text: 'Order' }] },
      { name: 'Model Y', image: modelYImage, links: [{ text: 'Learn' }, { text: 'Order' }] },
      { name: 'Model X', image: modelXImage, links: [{ text: 'Learn' }, { text: 'Order' }] },
      { name: 'Cybertruck', image: cybertruckImage, links: [{ text: 'Learn' }, { text: 'Order' }] },
      { name: 'Inventory', image: inventoryImage, links: [{ text: 'New' }, { text: 'Pre-Owned' }] },
    ],
    sidebarLinks: [
      { text: 'Current Offers' }, { text: 'Demo Drive' }, { text: 'Trade-in' },
      { text: 'Pre-Owned' }, { text: 'Features' }, { text: 'Help Me Choose' },
      { text: 'Compare' }, { text: 'Workshops' }, { text: 'Help Me Charge' },
      { text: 'Fleet' }, { text: 'Semi' }, { text: 'Roadster' },
    ],
  },
  energy: {
    type: 'mega',
    layout: 'energy',
    items: [
      { name: 'Solar Panels', image: solarPanelsImage, links: [{ text: 'Learn' }, { text: 'Order' }] },
      { name: 'Solar Roof', image: solarRoofImage, links: [{ text: 'Learn' }, { text: 'Order' }] },
      { name: 'Powerwall', image: powerwallImage, links: [{ text: 'Learn' }, { text: 'Order' }] },
      { name: 'Megapack', image: megapackImage, links: [{ text: 'Learn' }] },
    ],
    sidebarLinks: [
      { text: 'Schedule a Consultation' }, { text: 'Why Solar' }, { text: 'Incentives' },
      { text: 'Support' }, { text: 'Partner with Tesla' }, { text: 'Commercial' }, { text: 'Utilities' },
    ],
  },
  charging: {
    type: 'mega',
    layout: 'vehicles',
    items: [
      { name: 'Charging', image: chargingImage, links: [{ text: 'Learn' }] },
      { name: 'Home Charging', image: homeChargingImage, links: [{ text: 'Learn' }, { text: 'Shop' }] },
      { name: 'Supercharging', image: superchargingImage, links: [{ text: 'Learn' }, { text: 'Find' }] },
      { name: 'Wall Connector for Business', image: wallConnectorImage, links: [{ text: 'Learn' }, { text: 'Order' }] },
      { name: 'Supercharger for Business', image: superchargerForBusImage, links: [{ text: 'Learn' }, { text: 'Order' }] },
    ],
    sidebarLinks: [
      { text: 'Help Me Charge' }, { text: 'Charging Calculator' }, { text: 'Charging With NACS' },
      { text: 'Supercharger Voting' }, { text: 'Host a Supercharger' },
    ],
  },
  discover: {
    type: 'simple',
    columns: [
      {
        title: 'Resources',
        links: [
          { text: 'Demo Drive' }, { text: 'Insurance' }, { text: 'Current Offers' },
          { text: 'Learn' }, { text: 'Video Guides' }, { text: 'Customer Stories' },
          { text: 'Events' }, { text: 'Workshops' },
        ],
      },
      {
        title: 'Location Services',
        links: [
          { text: 'Find Us' }, { text: 'Find a Collision Center' }, { text: 'Find a Certified Installer' },
        ],
      },
      {
        title: 'Company',
        links: [
          { text: 'About' }, { text: 'Careers' }, { text: 'Investor Relations' },
        ],
      },
    ],
  },
  shop: {
    type: 'mega',
    layout: 'shop',
    items: [
      { name: 'Charging', image: shopChargingImage, links: [] },
      { name: 'Vehicle Accessories', image: shopAccessoriesImage, links: [] },
      { name: 'Apparel', image: shopApparelImage, links: [] },
      { name: 'Lifestyle', image: shopLifestyleImage, links: [] },
    ],
    sidebarLinks: [],
  },
};

const Header = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const hideMenuTimer = useRef(null);

  const handleMouseEnter = (menu) => {
    clearTimeout(hideMenuTimer.current);
    setActiveMenu(menu);
  };

  const handleMouseLeave = () => {
    hideMenuTimer.current = setTimeout(() => {
      setActiveMenu(null);
    }, 200);
  };

  const currentMenuData = activeMenu ? menuData[activeMenu] : null;

  const renderMenu = () => {
    if (!currentMenuData) return null;

    if (currentMenuData.type === 'simple') {
      return <SimpleMenu isVisible={!!activeMenu} data={currentMenuData} />;
    }
    
    if (currentMenuData.type === 'mega') {
      return <MegaMenu isVisible={!!activeMenu} data={currentMenuData} />;
    }

    return null;
  };

  return (
    <div className="header-container">
      {/* New wrapper for the header and menus to handle interaction */}
      <div 
        className="header-interaction-area"
        onMouseLeave={handleMouseLeave}
      >
        <header className="header">
          <div className="header__logo">
            <a href="/#">
              <svg
            className="tds-icon tds-icon-logo-wordmark tds-site-logo-icon"
            viewBox="0 0 342 35"
            xmlns="http://www.w3.org/2000/svg"
            width="120"
            height="24"
            style={{ display: "block", color: "#000" }} // <-- set color to black
          >
            <path
              fill="currentColor"
              d="M0 .1a9.7 9.7 0 0 0 7 7h11l.5.1v27.6h6.8V7.3L26 7h11a9.8 9.8 0 0 0 7-7H0zm238.6 0h-6.8v34.8H263a9.7 9.7 0 0 0 6-6.8h-30.3V0zm-52.3 6.8c3.6-1 6.6-3.8 7.4-6.9l-38.1.1v20.6h31.1v7.2h-24.4a13.6 13.6 0 0 0-8.7 7h39.9v-21h-31.2v-7zm116.2 28h6.7v-14h24.6v14h6.7v-21h-38zM85.3 7h26a9.6 9.6 0 0 0 7.1-7H78.3a9.6 9.6 0 0 0 7 7m0 13.8h26a9.6 9.6 0 0 0 7.1-7H78.3a9.6 9.6 0 0 0 7 7m0 14.1h26a9.6 9.6 0 0 0 7.1-7H78.3a9.6 9.6 0 0 0 7 7M308.5 7h26a9.6 9.6 0 0 0 7-7h-40a9.6 9.6 0 0 0 7 7"
            />
          </svg>
            </a>
          </div>

          <nav className="header__center">
            <a href="/#" onMouseEnter={() => handleMouseEnter('vehicles')}>Vehicles</a>
            <a href="/#" onMouseEnter={() => handleMouseEnter('energy')}>Energy</a>
            <a href="/#" onMouseEnter={() => handleMouseEnter('charging')}>Charging</a>
            <a href="/#" onMouseEnter={() => handleMouseEnter('discover')}>Discover</a>
            <a href="/#" onMouseEnter={() => handleMouseEnter('shop')}>Shop</a>
          </nav>

          <div className="header__right">
            <a href="/#" aria-label="Support"><FiHelpCircle size={24} /></a>
            <a href="/#" aria-label="Language"><FiGlobe size={24} /></a>
            {/* <a href="/#" aria-label="Account"><FiUser size={24} /></a> */}
            <a href="/#" aria-label="Account">
              <svg
                className="tds-icon tds-icon-person"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
              >
                <path
                  fill="currentColor"
                  d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2M6.858 18.752c.605-1.868 2.722-3.24 5.142-3.24s4.537 1.372 5.142 3.24C15.712 19.844 13.933 20.5 12 20.5s-3.712-.656-5.142-1.748m11.469-1.095c-1.02-2.165-3.483-3.645-6.327-3.645s-5.307 1.48-6.327 3.645A8.46 8.46 0 0 1 3.5 12c0-4.687 3.813-8.5 8.5-8.5s8.5 3.813 8.5 8.5a8.46 8.46 0 0 1-2.173 5.657M12 6a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7m0 5.5c-1.103 0-2-.897-2-2s.897-2 2-2 2 .897 2 2-.897 2-2 2"
                ></path>
              </svg>
            </a>
          </div>
        </header>
        
        {renderMenu()}
        
      </div>
      <MenuBackdrop isVisible={!!activeMenu} />
    </div>
  );
};
export default Header;