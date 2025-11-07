import React from 'react';
import './MegaMenu.css';

const MegaMenu = ({ isVisible, data }) => {
  if (!data) return null;

  // Handle Discover three-column layout
  if (data.layout === 'columns') {
    return (
      <div className={`mega-menu ${isVisible ? 'is-visible' : ''}`}>
        <div className="mega-menu__columns">
          {data.columns.map((col, index) => (
            <div key={index} className="mega-menu__column">
              <h4>{col.title}</h4>
              {col.links.map((link, i) => (
                <a key={i} href={link.href || '#'}>{link.text}</a>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Handle Shop 4-image layout (no sidebar)
  if (data.layout === 'shop') {
    return (
      <div className={`mega-menu ${isVisible ? 'is-visible' : ''}`}>
        <div className="mega-menu__vehicles mega-menu__shop">
          {data.items.map((item, idx) => (
            <div key={idx} className="vehicle-item">
              <img src={item.image} alt={item.name} className="vehicle-item__image" />
              <h3 className="vehicle-item__name">{item.name}</h3>
              <div className="vehicle-item__links">
                {item.links.map((link, i) => (
                  <a key={i} href={link.href || '#'}>{link.text}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Default Vehicles/Energy/Charging
  return (
    <div className={`mega-menu ${isVisible ? 'is-visible' : ''}`}>
      <div className="mega-menu__inner">
        {data.items?.length > 0 && (
          <div className="mega-menu__vehicles">
            {data.items.map((item, idx) => (
              <div key={idx} className="vehicle-item">
                <img src={item.image} alt={item.name} className="vehicle-item__image" />
                <h3 className="vehicle-item__name">{item.name}</h3>
                <div className="vehicle-item__links">
                  {item.links.map((link, i) => (
                    <a key={i} href={link.href || '#'}>{link.text}</a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
        {data.sidebarLinks?.length > 0 && (
          <div className="mega-menu__sidebar">
            {data.sidebarLinks.map((link, i) => (
              <a key={i} href={link.href || '#'}>{link.text}</a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MegaMenu;
