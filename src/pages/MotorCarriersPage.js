import React from 'react';
import './MotorCarriersPage.css';

const MotorCarriersPage = () => {
  return (
    <div className="motor-carrier-dashboard">
      {/* Header */}
      <header className="intact-header">
        <div className="header-content">
          <div className="utility-nav">
            <div className="profile-section">
              <div className="login-icon">
                <svg width="17" height="20" viewBox="0 0 17 20" fill="none">
                  <path d="M8.5 10C10.9853 10 13 7.98528 13 5.5C13 3.01472 10.9853 1 8.5 1C6.01472 1 4 3.01472 4 5.5C4 7.98528 6.01472 10 8.5 10Z" stroke="#007B87" strokeWidth="1.5"/>
                  <path d="M1 19C1 15.134 4.134 12 8 12H9C12.866 12 16 15.134 16 19" stroke="#007B87" strokeWidth="1.5"/>
                </svg>
              </div>
              <span className="profile-text">My Profile</span>
              <div className="arrow-icon">
                <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
                  <path d="M13 1L7 7L1 1" stroke="#007B87" strokeWidth="1.5"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Navigation Tabs */}
      <nav className="main-navigation">
        <div className="nav-tabs">
          <div className="nav-tab active">
            <span>Dashboard</span>
            <div className="active-line"></div>
          </div>
          <div className="nav-tab">
            <span>My Coverage</span>
          </div>
          <div className="nav-tab">
            <span>Units</span>
          </div>
          <div className="nav-tab">
            <span>Drivers</span>
          </div>
          <div className="nav-tab">
            <span>Payments</span>
          </div>
        </div>
      </nav>

      {/* Breadcrumbs */}
      <div className="breadcrumbs">
        <div className="breadcrumb-content">
          <div className="breadcrumb-item">
            <div className="home-icon">
              <svg width="16" height="14" viewBox="0 0 16 14" fill="none">
                <path d="M8 0L16 7H13V14H10V9H6V14H3V7H0L8 0Z" fill="#007B87"/>
              </svg>
            </div>
          </div>
          <div className="breadcrumb-item current">
            <span>Dashboard</span>
          </div>
        </div>
      </div>

      {/* Dashboard Content */}
      <main className="dashboard-content">
        {/* Company Header */}
        <div className="company-header">
          <div className="company-info">
            <div className="dashboard-label">
              <div className="label-bg"></div>
              <span>Dashboard</span>
            </div>
            <div className="company-name">
              <div className="company-bg"></div>
              <span>Very Good Trucking, Inc.</span>
            </div>
          </div>
        </div>

        <div className="dashboard-layout">
          {/* Left Content */}
          <div className="left-content">
            {/* Broker Information */}
            <div className="broker-card">
              <div className="card-header">
                <h3>My Agent/Broker</h3>
              </div>
              <div className="broker-name">
                <h4>BCDE Agency</h4>
              </div>
              <div className="broker-details">
                <div className="broker-info">
                  <div className="address-info">
                    <div className="address-line">100 Street</div>
                    <div className="address-line">Suite 101</div>
                    <div className="address-line">(123) 456-7869</div>
                  </div>
                  <div className="broker-actions">
                    <div className="action-link">Send Broker A Message</div>
                    <div className="action-link">Call</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Current Offer */}
            <div className="current-offer">
              <div className="offer-header">
                <h3>Current Offer</h3>
              </div>
              <div className="offer-content">
                <div className="offer-details">
                  <div className="offer-date">January 13, 2025</div>
                  <div className="offer-status">
                    <span className="status-badge quote-created">Quote Created</span>
                  </div>
                </div>
                <div className="offer-expiry">Offer expires February 27, 2025</div>
                <div className="offer-cost">$123 Cost per Driver       Coverage: NTL</div>
                <div className="offer-action">
                  <button className="view-proposal-btn">View Proposal</button>
                </div>
              </div>
            </div>

            {/* Activity Feed */}
            <div className="activity-feed">
              <div className="activity-header">
                <h3>Activity</h3>
              </div>
              <div className="activity-content">
                <div className="activity-item">
                  <div className="activity-time">1 hour ago</div>
                  <div className="activity-text">✔ Russell Johnson enrolled.</div>
                  <div className="activity-subtext">You've covered a driver 🎉.</div>
                </div>
                <div className="activity-item">
                  <div className="activity-time">1 hour ago</div>
                  <div className="activity-text">✔ Russell Johnson enrolled.</div>
                  <div className="activity-subtext">You've covered a driver 🎉.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - View My Section */}
          <div className="right-content">
            <div className="view-my-section">
              <div className="section-header">
                <h3>View my...</h3>
              </div>
              <div className="view-my-grid">
                <div className="view-my-card">
                  <div className="card-icon">
                    <svg width="53" height="33" viewBox="0 0 53 33" fill="none">
                      <path d="M26.5 16.5C26.5 16.5 26.5 16.5 26.5 16.5Z" stroke="#007B87" strokeWidth="2"/>
                    </svg>
                  </div>
                  <div className="card-content">
                    <span className="card-title">Unit List</span>
                    <span className="card-count">0</span>
                  </div>
                </div>

                <div className="view-my-card">
                  <div className="card-icon">
                    <svg width="53" height="30" viewBox="0 0 53 30" fill="none">
                      <path d="M26.5 15C26.5 15 26.5 15 26.5 15Z" stroke="#007B87" strokeWidth="2"/>
                    </svg>
                  </div>
                  <div className="card-content">
                    <span className="card-title">Drivers</span>
                    <span className="card-count">0</span>
                  </div>
                </div>

                <div className="view-my-card">
                  <div className="card-icon">
                    <svg width="43" height="43" viewBox="0 0 43 43" fill="none">
                      <path d="M21.5 21.5C21.5 21.5 21.5 21.5 21.5 21.5Z" stroke="#007B87" strokeWidth="2"/>
                    </svg>
                  </div>
                  <div className="card-content">
                    <span className="card-title">Profile and Settings</span>
                  </div>
                </div>

                <div className="view-my-card">
                  <div className="card-icon">
                    <svg width="43" height="43" viewBox="0 0 43 43" fill="none">
                      <path d="M21.5 21.5C21.5 21.5 21.5 21.5 21.5 21.5Z" stroke="#007B87" strokeWidth="2"/>
                    </svg>
                  </div>
                  <div className="card-content">
                    <span className="card-title">Payments</span>
                  </div>
                </div>

                <div className="view-my-card">
                  <div className="card-icon">
                    <svg width="43" height="43" viewBox="0 0 43 43" fill="none">
                      <path d="M21.5 21.5C21.5 21.5 21.5 21.5 21.5 21.5Z" stroke="#007B87" strokeWidth="2"/>
                    </svg>
                  </div>
                  <div className="card-content">
                    <span className="card-title">Claims</span>
                    <span className="card-count">1</span>
                  </div>
                </div>

                <div className="view-my-card">
                  <div className="card-icon">
                    <svg width="43" height="43" viewBox="0 0 43 43" fill="none">
                      <path d="M21.5 21.5C21.5 21.5 21.5 21.5 21.5 21.5Z" stroke="#007B87" strokeWidth="2"/>
                    </svg>
                  </div>
                  <div className="card-content">
                    <span className="card-title">Policies</span>
                    <span className="card-count">1</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Make a Change Section */}
        <div className="make-change-section">
          <h3>Make a Change</h3>
          <div className="change-option">
            <div className="edit-icon">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M2 18L18 2M18 2L12 2M18 2L18 8" stroke="#333333" strokeWidth="1.5"/>
              </svg>
            </div>
            <span>My Address</span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MotorCarriersPage;
