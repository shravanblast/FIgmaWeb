import React from 'react';
import './SelfServiceSection.css';

const SelfServiceSection = () => {
  return (
    <section className="self-service-section">
      <div className="container">
        <div className="content-wrapper">
          <div className="text-content">
            <div className="section-label">SELF SERVICE</div>
            <div className="section-heading">Policies at your <b>speed.</b></div>
            <p className="section-description">
              Use our online platform to secure Occupational -Accident, Non-Trucking Liability, 
              and Vehicle Physical Damage coverage for motor carriers with 50 units and under.
            </p>
          </div>
          <div className="features-content">
            <div className="feature-item">
              <div className="feature-icon">
                <img 
                  src="/images/desktop.png" 
                  alt="Desktop"
                />
              </div>
              <span className="feature-text">Minimal data entry</span>
            </div>
            <div className="feature-divider"></div>
            <div className="feature-item">
              <div className="feature-icon">
                <img 
                  src="/images/loop.png" 
                  alt="Loop"
                />
              </div>
              <span className="feature-text">Instant issue</span>
            </div>
            <div className="feature-divider"></div>
            <div className="feature-item">
              <div className="feature-icon">
                <img 
                  src="/images/card.png" 
                  alt="Card"
                />
              </div>
              <span className="feature-text">Credit card payment support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SelfServiceSection;
