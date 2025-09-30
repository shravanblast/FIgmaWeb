import React from 'react';
import Footer from '../components/Footer';
import './DriversPage.css';

const DriversPage = () => {
  return (
    <div className="drivers-page">
      <main className="drivers-main">
        <section className="drivers-hero">
          <div className="container">
            <div className="hero-content">
              <h1>Drivers Portal</h1>
              <p>Insurance solutions designed specifically for professional truck drivers.</p>
            </div>
          </div>
        </section>
        
        <section className="drivers-content">
          <div className="container">
            <div className="content-grid">
              <div className="content-item">
                <h2>Occupational Accident</h2>
                <p>Essential coverage for independent contractors not eligible for workers' compensation.</p>
              </div>
              <div className="content-item">
                <h2>Non-Trucking Liability</h2>
                <p>Protection when using your truck for personal use or off-duty activities.</p>
              </div>
              <div className="content-item">
                <h2>Physical Damage</h2>
                <p>Protect your investment with comprehensive vehicle physical damage coverage.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default DriversPage;
