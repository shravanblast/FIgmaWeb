import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-links">
            <a href="#legal" className="footer-link">Legal</a>
            <a href="#privacy" className="footer-link">Privacy</a>
            <a href="#producer-compensation" className="footer-link">Producer Compensation Disclosure</a>
            <a href="#underwriting-companies" className="footer-link">Underwriting Companies</a>
          </div>
          <div className="footer-divider"></div>
          <div className="footer-text">
            <p>© 2024 Intact Insurance Group USA LLC</p>
            <p>
              Intact Insurance Specialty Solutions is the marketing brand for the insurance company subsidiaries of Intact Insurance Group USA LLC. 
              Coverages are underwritten by Atlantic Specialty Insurance Company. 
              This material is intended as a general description of certain types of insurance coverages and services. Coverages and availability vary by state; exclusions and deductibles may apply. 
              Please refer to the actual policies or consult with your independent insurance advisor for descriptions of coverages, terms and conditions.
            </p>
            <p>
              *Intact Insurance Surety is backed by the financial strength of Atlantic Specialty Insurance Company, a subsidiary of Intact Financial Corporation (TSX:IFC), rated A+ by A.M. Best.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
