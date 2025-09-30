import React from 'react';
import './ProductsSection.css';

const ProductsSection = () => {
  return (
    <section className="products-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-heading3">Accident & Health <b>products available online</b></h2>
          <p className="section-subtitle">
            Learn more about Accident & Health and their full suite of products.
          </p>
          <p className="section-disclaimer">
            Underwritten by [Underwriting Company]. [Product] not available to motor carriers located in [state], [state], and [state]
          </p>
        </div>
        <div className="products-grid">
          <div className="product-card">
            <div className="product-icon">
              <img 
              src="/images/medical.png" 
              alt="Medical"
              />
            </div>
            <h3 className="product-title">Occupational Accident</h3>
            <p className="product-description">
              Essential coverage for independent contractors who are not eligible for workers' compensation. Protects drivers by covering medical expenses, disability benefits, and accidental death in the event if a work related injury.
            </p>
          </div>
          
          <div className="product-card">
            <div className="product-icon">
              <img 
              src="/images/offroad.png" 
              alt="Offroad"
              />
            </div>
            <h3 className="product-title">Non-Trucking Liability</h3>
            <p className="product-description">
              Covers drivers for drivers when they are using the truck for non-business purposes, such as personal errands or commuting. This protection fills the gap when a driver is off dispatch, shielding them from potential liability claims that could otherwise be costly.
            </p>
          </div>
          
          <div className="product-card">
            <div className="product-icon">
              <img 
              src="/images/roadside.png" 
              alt="Roadside"
              />
            </div>
            <h3 className="product-title">Vehicle Physical Damage</h3>
            <p className="product-description">
              Pays for repairs or replacement of the truck in case of damage from accident, fire, theft, or natural disasters. This coverage helps protect a motor carrier's investment in equipment, ensuring the vehicle stays on the road with minimal financial setbacks.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
