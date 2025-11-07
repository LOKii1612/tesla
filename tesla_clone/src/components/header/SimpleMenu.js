import React from 'react';
import './SimpleMenu.css';

const SimpleMenu = ({ isVisible, data }) => {
  if (!data || !data.columns) {
    return null;
  }

  return (
    <div className={`simple-menu ${isVisible ? 'is-visible' : ''}`}>
      <div className="simple-menu__inner">
        {data.columns.map((column) => (
          <div key={column.title} className="simple-menu__column">
            <h3 className="simple-menu__title">{column.title}</h3>
            <ul className="simple-menu__list">
              {column.links.map((link) => (
                <li key={link.text}>
                  <a href="/#">{link.text}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SimpleMenu;