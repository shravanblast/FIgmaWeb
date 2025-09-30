import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navigation.css';

const Navigation = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-left">
          <Link to="/" className="logo-link">
            <div className="logo">
              <img 
                src="/images/logo.png" 
                alt="Logo" 
                className="logo-image"
              />
            </div>
            <span className="nav-title">Commercial Trucking Insurance</span>
          </Link>
        </div>
        <div className="nav-right">
          <div 
            className="login-dropdown"
            onMouseEnter={() => setIsDropdownOpen(true)}
            onMouseLeave={() => setIsDropdownOpen(false)}
          >
            <button className="login-btn">
              Login
              <img 
                src="/images/arrow.svg" 
                alt="Dropdown Arrow" 
                className="dropdown-arrow"
              />
            </button>
            {isDropdownOpen && (
              <div className="dropdown-menu">
                <Link to="/brokers" className="dropdown-item">Brokers</Link>
                <Link to="/motor-carriers" className="dropdown-item">Motor Carriers</Link>
                <Link to="/drivers" className="dropdown-item">Drivers</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
