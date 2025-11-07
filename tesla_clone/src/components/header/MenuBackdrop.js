import React from 'react';
import './MenuBackdrop.css';

const MenuBackdrop = ({ isVisible }) => {
  return (
    <div className={`menu-backdrop ${isVisible ? 'is-visible' : ''}`} />
  );
};

export default MenuBackdrop;