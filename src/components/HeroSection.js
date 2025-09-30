import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-text">
          <h2 className="hero-title">GET STARTED</h2>
          <div className="hero-info">
            <p className="hero-subtitle">Trucking Insurance</p>
            <p className="hero-description">
              Intact Insurance A&H producers can secure a policy online with minimal data entry 
              and accelerated processing times, backed by an <b>A+ rating*</b>.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary">LOGIN</button>
              <button className="btn btn-secondary">Request Access</button>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-background">
        <img 
          src="/images/hero-background.png" 
          alt="Hero Background" 
          className="hero-background-image"
        />
        <div className="hero-overlay"></div>
      </div>
    </section>
  );
};

export default HeroSection;
