import React from 'react';
import './HowItWorksSection.css';

const HowItWorksSection = () => {
  return (
    <section className="how-it-works-section">
      <div className="container">
        <h2 className="section-heading2">How it works</h2>
        <div className="steps-container">
          <div className="step">
            <div className="step-icon">
              <img 
                src="/images/quote.png" 
                alt="Quote" 
              />
            </div>
            <h3 className="step-title">Qualify & Quote</h3>
            <div className="step-divider"></div>
            <p className="step-description">Enter business information to get a quote online</p>
          </div>

          <div className="step">
            <div className="step-icon">
              <img 
                src="/images/share.png" 
                alt="Share"
              />
            </div>
            <h3 className="step-title">Share & Apply</h3>
            <div className="step-divider"></div>
            <p className="step-description">Seamlessly pass documents between agency and motor carrier</p>
          </div>

          <div className="step">
            <div className="step-icon">
              <img 
              src="/images/enroll.png" 
              alt="Enroll"
            />
            </div>
            <h3 className="step-title">Issue & Enroll</h3>
            <div className="step-divider"></div>
            <p className="step-description">Motor carriers sign and send invites to enroll</p>
          </div>
        </div>
      </div>
      <div className="hero-banner">
        <div className="banner-content">
          <p>Manage fleet and individual driver level coverages all in one, easy access place</p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
