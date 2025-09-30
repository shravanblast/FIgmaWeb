import React from 'react';
import './BrokersPage.css';

const BrokersPage = () => {
  return (
    <div className="broker-dashboard">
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
            <span>Submissions</span>
          </div>
          <div className="nav-tab">
            <span>Accounts</span>
          </div>
          <div className="nav-tab">
            <span>Reporting</span>
          </div>
          <div className="nav-tab">
            <span>Claims</span>
          </div>
          <div className="nav-tab">
            <span>Billing</span>
          </div>
          <div className="nav-tab">
            <span>Support</span>
          </div>
        </div>
      </nav>

      {/* Dashboard Content */}
      <main className="dashboard-content">
        {/* Policy Lifecycle Stats */}
        <section className="policy-stats">
          <div className="stat-bar">
            <div className="stat-box selected">
              <div className="stat-number">0</div>
              <div className="stat-label">Drafted</div>
            </div>
            <div className="stat-box">
              <div className="stat-number">0</div>
              <div className="stat-label">Quote Created</div>
            </div>
            <div className="stat-box">
              <div className="stat-number">0</div>
              <div className="stat-label">Proposal Sent</div>
            </div>
            <div className="stat-box warning">
              <div className="stat-number">0</div>
              <div className="stat-label">Quote Expiring</div>
            </div>
            <div className="stat-box">
              <div className="stat-number">0</div>
              <div className="stat-label">Bound</div>
            </div>
          </div>
        </section>

        <div className="dashboard-layout">
          {/* Left Content - Action Cards */}
          <div className="left-content">
            <div className="action-cards">
              <div className="action-card">
                <div className="card-icon">
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                    <path d="M20 5V35M5 20H35" stroke="#007B87" strokeWidth="2"/>
                  </svg>
                </div>
                <span className="card-text">Start Submission</span>
              </div>
              <div className="action-card">
                <div className="card-icon">
                  <svg width="53" height="49" viewBox="0 0 53 49" fill="none">
                    <path d="M26.5 24.5C26.5 24.5 26.5 24.5 26.5 24.5Z" stroke="#007B87" strokeWidth="2"/>
                  </svg>
                </div>
                <span className="card-text">Submit a Claim</span>
              </div>
              <div className="action-card">
                <div className="card-icon">
                  <svg width="53" height="49" viewBox="0 0 53 49" fill="none">
                    <path d="M26.5 24.5C26.5 24.5 26.5 24.5 26.5 24.5Z" stroke="#007B87" strokeWidth="2"/>
                  </svg>
                </div>
                <span className="card-text">Create a Report</span>
              </div>
            </div>
          </div>

          {/* Right Content - Tasks and Activity */}
          <div className="right-content">
            {/* Tasks Section */}
            <div className="tasks-section">
              <div className="section-header">
                <h3>Tasks</h3>
              </div>
              <div className="section-content">
                <div className="task-inbox">
                  <div className="no-tasks">
                    <span>No tasks!</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Activity Feed */}
            <div className="activity-feed">
              <div className="activity-content">
                <div className="activity-item">
                  <div className="activity-text">
                    If something exciting happens, we'll let you know here!
                  </div>
                  <div className="activity-date">03/01/25</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Truck Illustrations */}
        <div className="truck-illustrations">
          <div className="delivery-truck">
            {/* Delivery truck SVG vectors */}
          </div>
          <div className="truck-2">
            {/* Second truck SVG vectors */}
          </div>
        </div>
      </main>
    </div>
  );
};

export default BrokersPage;
