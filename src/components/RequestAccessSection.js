import React, { useState } from 'react';
import './RequestAccessSection.css';

const RequestAccessSection = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    agency: '',
    state: '',
    email: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission logic here
  };

  return (
    <section className="request-access-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-heading4">Request access</h2>
          <p className="section-description2">
            Access is available to all brokers established through Agency Licensing.
            Complete the form below to request access or contact an underwriter.
          </p>
        </div>
        
        <form className="access-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <input
                type="text"
                name="fullName"
                placeholder="Full name"
                value={formData.fullName}
                onChange={handleInputChange}
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInputChange}
                className="form-input"
                required
              />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <input
                type="text"
                name="agency"
                placeholder="Agency"
                value={formData.agency}
                onChange={handleInputChange}
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <div className="select-wrapper">
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  className="form-select"
                  required
                >
                  <option value="">State</option>
                  <option value="AL">Alabama</option>
                  <option value="AK">Alaska</option>
                  <option value="AZ">Arizona</option>
                  <option value="AR">Arkansas</option>
                  <option value="CA">California</option>
                  <option value="CO">Colorado</option>
                  <option value="CT">Connecticut</option>
                  <option value="DE">Delaware</option>
                  <option value="FL">Florida</option>
                  <option value="GA">Georgia</option>
                  {/* Add more states as needed */}
                </select>
                <div className="select-arrow">
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                    <path d="M3 6L7.5 10.5L12 6" stroke="#D9D9D9" strokeWidth="2"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
          
          <div className="form-submit">
            <button type="submit" className="submit-btn">
              SUBMIT REQUEST
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default RequestAccessSection;
