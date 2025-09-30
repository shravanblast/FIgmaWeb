import React from 'react';
import './WhyIntactSection.css';

const WhyIntactSection = () => {
  return (
    <section className="why-intact-section">
      <div className="container">
        <div className="content-wrapper">
          <div className="text-content">
            <h2 className="section-title">Why Intact?</h2>
            <div className="benefits-list">
              <div className="benefit-item">
                <div className="arrow-bullet">
                  <img 
                    src="/images/arrow.svg" 
                    alt="Arrow"
                    className="arrow-icon"
                  />
                  <img 
                    src="/images/arrow.svg" 
                    alt="Arrow"
                    className="arrow-icon"
                  />
                </div>
                <span>One of the largest surety providers in the U.S. and Canada</span>
              </div>
              <div className="benefit-item">
                <div className="arrow-bullet">
                  <img 
                    src="/images/arrow.svg" 
                    alt="Arrow"
                    className="arrow-icon"
                  />
                  <img 
                    src="/images/arrow.svg" 
                    alt="Arrow"
                    className="arrow-icon"
                  />
                </div>
                <span>Dedicated local teams</span>
              </div>
              <div className="benefit-item">
                <div className="arrow-bullet">
                  <img 
                    src="/images/arrow.svg" 
                    alt="Arrow"
                    className="arrow-icon"
                  />
                  <img 
                    src="/images/arrow.svg" 
                    alt="Arrow"
                    className="arrow-icon"
                  />
                </div>
                <span>Customized solutions for all bond needs</span>
              </div>
            </div>
            <div className="medal-container">
              <img 
                src="/images/medal.svg" 
                alt="Medal"
                className="medal-icon"
              />
            </div>
          </div>
          <div className="image-content">
            <div className="intact-image">
              <img 
                    src="/images/client.png" 
                    alt="Client"
                  />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyIntactSection;
