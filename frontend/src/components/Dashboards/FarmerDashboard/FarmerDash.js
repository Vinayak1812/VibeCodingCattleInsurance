import React, { useState } from 'react';
import './FarmerDash.css';

const FarmerDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showAddCattleModal, setShowAddCattleModal] = useState(false);
  const [showClaimModal, setShowClaimModal] = useState(false);
  const [selectedCattle, setSelectedCattle] = useState(null);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'cattle', label: 'My Cattle', icon: '🐄' },
    { id: 'policies', label: 'Insurance Policies', icon: '📋' },
    { id: 'claims', label: 'Claims', icon: '📝' },
    { id: 'notifications', label: 'Notifications', icon: '🔔' }
  ];

  const getHealthStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'healthy': return '#22c55e';
      case 'under treatment': return '#f59e0b';
      case 'sick': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getInsuranceStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'insured': return '#22c55e';
      case 'pending': return '#f59e0b';
      case 'expired': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getPolicyStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'active': return '#22c55e';
      case 'pending': return '#f59e0b';
      case 'expired': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getClaimStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'approved': return '#22c55e';
      case 'pending': return '#f59e0b';
      case 'rejected': return '#ef4444';
      case 'under review': return '#3b82f6';
      default: return '#6b7280';
    }
  };

  const DashboardOverview = () => (
    <div className="dashboard-overview">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">🐄</div>
          <div className="stat-content">
            <h3>{user.cattle?.length || 0}</h3>
            <p>Total Cattle</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <h3>{user.insurancePolicies?.filter(p => p.status === 'Active').length || 0}</h3>
            <p>Active Policies</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>${user.insurancePolicies?.reduce((sum, p) => sum + p.coverage, 0).toLocaleString() || 0}</h3>
            <p>Total Coverage</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">₹</div>
          <div className="stat-content">
            <h3>{user.notifications?.filter(n => !n.read).length || 0}</h3>
            <p>Total Premium </p>
          </div>
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="recent-cattle">
          <h3>Recent Cattle Health Status</h3>
          <div className="cattle-health-list">
            {user.cattle?.slice(0, 3).map(cattle => (
              <div key={cattle.id} className="health-item">
                <div className="cattle-info">
                  <span className="cattle-name">{cattle.name} ({cattle.tagNumber})</span>
                  <span className="cattle-breed">{cattle.breed}</span>
                </div>
                <div 
                  className="health-status"
                  style={{ backgroundColor: getHealthStatusColor(cattle.healthStatus) }}
                >
                  {cattle.healthStatus}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="upcoming-reminders">
          <h3>Important Reminders</h3>
          <div className="reminders-list">
            {user.notifications?.filter(n => n.type === 'reminder' && n.priority === 'high').slice(0, 3).map(notification => (
              <div key={notification.id} className="reminder-item">
                <div className="reminder-content">
                  <span className="reminder-title">{notification.title}</span>
                  <span className="reminder-message">{notification.message}</span>
                </div>
                <span className="reminder-date">{notification.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const CattleManagement = () => (
    <div className="cattle-management">
      <div className="section-header">
        <h3>My Cattle</h3>
        <button 
          className="btn btn-primary"
          onClick={() => setShowAddCattleModal(true)}
        >
          + Add New Cattle
        </button>
      </div>
      
      <div className="cattle-grid">
        {user.cattle?.map(cattle => (
          <div key={cattle.id} className="cattle-card">
            <div className="cattle-header">
              <h4>{cattle.name}</h4>
              <span className="tag-number">{cattle.tagNumber}</span>
            </div>
            
            <div className="cattle-details">
              <div className="detail-row">
                <span>Breed:</span>
                <span>{cattle.breed}</span>
              </div>
              <div className="detail-row">
                <span>Age:</span>
                <span>{cattle.age} years</span>
              </div>
              <div className="detail-row">
                <span>Weight:</span>
                <span>{cattle.weight} lbs</span>
              </div>
              <div className="detail-row">
                <span>Health:</span>
                <span 
                  className="status-badge"
                  style={{ backgroundColor: getHealthStatusColor(cattle.healthStatus) }}
                >
                  {cattle.healthStatus}
                </span>
              </div>
              <div className="detail-row">
                <span>Insurance:</span>
                <span 
                  className="status-badge"
                  style={{ backgroundColor: getInsuranceStatusColor(cattle.insuranceStatus) }}
                >
                  {cattle.insuranceStatus}
                </span>
              </div>
              <div className="detail-row">
                <span>Value:</span>
                <span>${cattle.value.toLocaleString()}</span>
              </div>
            </div>
            
            <div className="cattle-actions">
              <button className="btn btn-outline btn-sm">View Details</button>
              <button className="btn btn-primary btn-sm">Update Info</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const InsurancePolicies = () => (
    <div className="insurance-policies">
      <div className="section-header">
        <h3>Insurance Policies</h3>
        <button className="btn btn-primary">+ New Policy</button>
      </div>
      
      <div className="policies-list">
        {user.insurancePolicies?.map(policy => {
          const cattle = user.cattle?.find(c => c.id === policy.cattleId);
          return (
            <div key={policy.policyNumber} className="policy-card">
              <div className="policy-header">
                <div>
                  <h4>Policy #{policy.policyNumber}</h4>
                  <p>{cattle?.name} ({cattle?.tagNumber})</p>
                </div>
                <span 
                  className="status-badge"
                  style={{ backgroundColor: getPolicyStatusColor(policy.status) }}
                >
                  {policy.status}
                </span>
              </div>
              
              <div className="policy-details">
                <div className="detail-grid">
                  <div className="detail-item">
                    <span>Policy Type:</span>
                    <span>{policy.policyType}</span>
                  </div>
                  <div className="detail-item">
                    <span>Coverage:</span>
                    <span>${policy.coverage.toLocaleString()}</span>
                  </div>
                  <div className="detail-item">
                    <span>Premium:</span>
                    <span>${policy.premium}/year</span>
                  </div>
                  <div className="detail-item">
                    <span>Valid Until:</span>
                    <span>{policy.endDate}</span>
                  </div>
                </div>
                
                <div className="benefits">
                  <h5>Benefits Covered:</h5>
                  <div className="benefits-list">
                    {policy.benefits?.map((benefit, index) => (
                      <span key={index} className="benefit-tag">{benefit}</span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="policy-actions">
                <button className="btn btn-outline btn-sm">View Details</button>
                <button className="btn btn-primary btn-sm">Renew Policy</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const ClaimsManagement = () => (
    <div className="claims-management">
      <div className="section-header">
        <h3>Claims</h3>
        <button 
          className="btn btn-primary"
          onClick={() => setShowClaimModal(true)}
        >
          + File New Claim
        </button>
      </div>
      
      {user.claims && user.claims.length > 0 ? (
        <div className="claims-list">
          {user.claims.map(claim => (
            <div key={claim.claimId} className="claim-card">
              <div className="claim-header">
                <div>
                  <h4>Claim #{claim.claimId}</h4>
                  <p>{claim.claimType}</p>
                </div>
                <span 
                  className="status-badge"
                  style={{ backgroundColor: getClaimStatusColor(claim.status) }}
                >
                  {claim.status}
                </span>
              </div>
              
              <div className="claim-details">
                <div className="detail-grid">
                  <div className="detail-item">
                    <span>Date Reported:</span>
                    <span>{claim.dateReported}</span>
                  </div>
                  <div className="detail-item">
                    <span>Claim Amount:</span>
                    <span>${claim.claimAmount.toLocaleString()}</span>
                  </div>
                  {claim.settlementAmount && (
                    <div className="detail-item">
                      <span>Settlement:</span>
                      <span>${claim.settlementAmount.toLocaleString()}</span>
                    </div>
                  )}
                  {claim.settlementDate && (
                    <div className="detail-item">
                      <span>Settlement Date:</span>
                      <span>{claim.settlementDate}</span>
                    </div>
                  )}
                </div>
                
                <div className="claim-description">
                  <h5>Description:</h5>
                  <p>{claim.description}</p>
                </div>
              </div>
              
              <div className="claim-actions">
                <button className="btn btn-outline btn-sm">View Details</button>
                <button className="btn btn-primary btn-sm">Upload Documents</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <h3>No Claims Filed</h3>
          <p>You haven't filed any insurance claims yet. Click "File New Claim" to get started.</p>
        </div>
      )}
    </div>
  );

  const NotificationsPanel = () => (
    <div className="notifications-panel">
      <div className="section-header">
        <h3>Notifications</h3>
        <button className="btn btn-outline btn-sm">Mark All Read</button>
      </div>
      
      <div className="notifications-list">
        {user.notifications?.map(notification => (
          <div 
            key={notification.id} 
            className={`notification-item ${!notification.read ? 'unread' : ''}`}
          >
            <div className="notification-content">
              <div className="notification-header">
                <h4>{notification.title}</h4>
                <span className={`priority-badge priority-${notification.priority}`}>
                  {notification.priority}
                </span>
              </div>
              <p>{notification.message}</p>
              <span className="notification-date">{notification.date}</span>
            </div>
            <div className="notification-actions">
              <button className="btn btn-outline btn-sm">Mark Read</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'cattle':
        return <CattleManagement />;
      case 'policies':
        return <InsurancePolicies />;
      case 'claims':
        return <ClaimsManagement />;
      case 'notifications':
        return <NotificationsPanel />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="farmer-dashboard">
      <header className="dashboard-header">
        <div className="header-left">
          <div className="farm-info">
            <h1>Welcome back, {user.profile?.firstName}!</h1>
            <p>{user.profile?.farmName} - {user.profile?.location}</p>
          </div>
        </div>
        <div className="header-right">
          <div className="profile-section">
            <div className="profile-info">
              <span>{user.profile?.firstName} {user.profile?.lastName}</span>
              <small>Farmer</small>
            </div>
            <button className="btn btn-outline" onClick={onLogout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="dashboard-content">
        <nav className="dashboard-nav">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="tab-icon">{tab.icon}</span>
              <span className="tab-label">{tab.label}</span>
              {tab.id === 'notifications' && user.notifications?.filter(n => !n.read).length > 0 && (
                <span className="notification-count">
                  {user.notifications.filter(n => !n.read).length}
                </span>
              )}
            </button>
          ))}
        </nav>

        <main className="dashboard-main">
          {renderActiveTab()}
        </main>
      </div>
    </div>
  );
};

export default FarmerDashboard;
