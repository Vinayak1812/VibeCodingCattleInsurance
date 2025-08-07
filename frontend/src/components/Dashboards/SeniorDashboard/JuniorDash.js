import React, { useState } from 'react';
import './JuniorDash.css';

const SeniorAdminDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedFarmer, setSelectedFarmer] = useState(null);
  const [showFarmerModal, setShowFarmerModal] = useState(false);
  const [showClaimModal, setShowClaimModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'farmers', label: 'Farmers', icon: '👨‍🌾' },
    { id: 'claims', label: 'Claims', icon: '📝' },
    { id: 'policies', label: 'Policies', icon: '📋' },
    { id: 'reports', label: 'Reports', icon: '📈' },
    { id: 'admin', label: 'Admin', icon: '⚙️' },
    { id: 'notifications', label: 'Notifications', icon: '🔔' }
  ];

  // Mock data for farmers
  const farmers = [
    {
      id: 1,
      firstName: 'John',
      lastName: 'Miller',
      email: 'john.miller@email.com',
      phone: '+1-555-0123',
      address: '123 Farm Road, Texas, TX 75001',
      farmName: 'Miller Dairy Farm',
      registrationDate: '2024-01-15',
      status: 'active',
      cattleCount: 45,
      activePolicies: 12,
      totalClaims: 3,
      pendingClaims: 1,
      totalPremium: 8500,
      riskScore: 'Low'
    },
    {
      id: 2,
      firstName: 'Sarah',
      lastName: 'Johnson',
      email: 'sarah.johnson@email.com',
      phone: '+1-555-0124',
      address: '456 Ranch Lane, Montana, MT 59001',
      farmName: 'Johnson Ranch',
      registrationDate: '2024-02-20',
      status: 'active',
      cattleCount: 78,
      activePolicies: 18,
      totalClaims: 5,
      pendingClaims: 2,
      totalPremium: 12500,
      riskScore: 'Medium'
    },
    {
      id: 3,
      firstName: 'Mike',
      lastName: 'Rodriguez',
      email: 'mike.rodriguez@email.com',
      phone: '+1-555-0125',
      address: '789 Cattle Drive, Kansas, KS 66001',
      farmName: 'Rodriguez Beef Farm',
      registrationDate: '2024-03-10',
      status: 'pending',
      cattleCount: 32,
      activePolicies: 8,
      totalClaims: 1,
      pendingClaims: 0,
      totalPremium: 5200,
      riskScore: 'Low'
    }
  ];

  // Mock data for claims
  const claims = [
    {
      id: 1,
      farmerId: 1,
      farmerName: 'John Miller',
      claimType: 'Disease Treatment',
      claimAmount: 2500,
      status: 'pending',
      dateReported: '2024-03-15',
      description: 'Cattle showing signs of respiratory infection',
      assignedTo: 'Junior Admin 1',
      priority: 'High'
    },
    {
      id: 2,
      farmerId: 2,
      farmerName: 'Sarah Johnson',
      claimType: 'Accident',
      claimAmount: 1800,
      status: 'approved',
      dateReported: '2024-03-10',
      description: 'Cattle injured in fencing accident',
      assignedTo: 'Junior Admin 2',
      priority: 'Medium'
    },
    {
      id: 3,
      farmerId: 1,
      farmerName: 'John Miller',
      claimType: 'Theft',
      claimAmount: 5000,
      status: 'under_review',
      dateReported: '2024-03-12',
      description: 'Two cattle reported missing',
      assignedTo: 'Senior Admin',
      priority: 'High'
    }
  ];

  // Mock data for junior admins
  const juniorAdmins = [
    {
      id: 1,
      firstName: 'Alex',
      lastName: 'Smith',
      email: 'alex.smith@cattleguard.com',
      status: 'active',
      assignedClaims: 8,
      completedClaims: 45,
      performance: 'Excellent'
    },
    {
      id: 2,
      firstName: 'Maria',
      lastName: 'Garcia',
      email: 'maria.garcia@cattleguard.com',
      status: 'active',
      assignedClaims: 5,
      completedClaims: 32,
      performance: 'Good'
    }
  ];

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'active':
      case 'approved':
      case 'excellent':
        return '#22c55e';
      case 'pending':
      case 'good':
        return '#f59e0b';
      case 'under_review':
        return '#3b82f6';
      case 'rejected':
      case 'poor':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const getRiskColor = (risk) => {
    switch (risk.toLowerCase()) {
      case 'low':
        return '#22c55e';
      case 'medium':
        return '#f59e0b';
      case 'high':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const DashboardOverview = () => (
    <div className="dashboard-overview">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👨‍🌾</div>
          <div className="stat-content">
            <h3>{farmers.length}</h3>
            <p>Total Farmers</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📝</div>
          <div className="stat-content">
            <h3>{claims.filter(c => c.status === 'pending').length}</h3>
            <p>Pending Claims</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <h3>{farmers.reduce((sum, f) => sum + f.activePolicies, 0)}</h3>
            <p>Active Policies</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>${farmers.reduce((sum, f) => sum + f.totalPremium, 0).toLocaleString()}</h3>
            <p>Total Premiums</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>{juniorAdmins.length}</h3>
            <p>Junior Admins</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>85%</h3>
            <p>System Uptime</p>
          </div>
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="recent-claims">
          <h3>High Priority Claims</h3>
          <div className="claims-list">
            {claims.filter(c => c.priority === 'High').map(claim => (
              <div key={claim.id} className="claim-item high-priority">
                <div className="claim-info">
                  <span className="claim-farmer">{claim.farmerName}</span>
                  <span className="claim-type">{claim.claimType}</span>
                  <span className="claim-assigned">Assigned: {claim.assignedTo}</span>
                </div>
                <div className="claim-details">
                  <span className="claim-amount">${claim.claimAmount.toLocaleString()}</span>
                  <span 
                    className="claim-status"
                    style={{ backgroundColor: getStatusColor(claim.status) }}
                  >
                    {claim.status.replace('_', ' ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="admin-performance">
          <h3>Junior Admin Performance</h3>
          <div className="admin-list">
            {juniorAdmins.map(admin => (
              <div key={admin.id} className="admin-item">
                <div className="admin-info">
                  <span className="admin-name">{admin.firstName} {admin.lastName}</span>
                  <span className="admin-email">{admin.email}</span>
                </div>
                <div className="admin-stats">
                  <span className="assigned-claims">{admin.assignedClaims} active</span>
                  <span className="completed-claims">{admin.completedClaims} completed</span>
                  <span 
                    className="admin-performance"
                    style={{ backgroundColor: getStatusColor(admin.performance) }}
                  >
                    {admin.performance}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const FarmersManagement = () => (
    <div className="farmers-management">
      <div className="section-header">
        <h3>Farmers Management</h3>
        <div className="header-actions">
          <input
            type="text"
            placeholder="Search farmers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="inactive">Inactive</option>
          </select>
          <button className="btn btn-primary">+ Add Farmer</button>
        </div>
      </div>
      
      <div className="farmers-grid">
        {farmers
          .filter(farmer => 
            (filterStatus === 'all' || farmer.status === filterStatus) &&
            (farmer.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
             farmer.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
             farmer.farmName.toLowerCase().includes(searchTerm.toLowerCase()))
          )
          .map(farmer => (
            <div key={farmer.id} className="farmer-card">
              <div className="farmer-header">
                <h4>{farmer.firstName} {farmer.lastName}</h4>
                <div className="farmer-badges">
                  <span 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(farmer.status) }}
                  >
                    {farmer.status}
                  </span>
                  <span 
                    className="risk-badge"
                    style={{ backgroundColor: getRiskColor(farmer.riskScore) }}
                  >
                    {farmer.riskScore} Risk
                  </span>
                </div>
              </div>
              
              <div className="farmer-details">
                <div className="detail-row">
                  <span>Farm:</span>
                  <span>{farmer.farmName}</span>
                </div>
                <div className="detail-row">
                  <span>Email:</span>
                  <span>{farmer.email}</span>
                </div>
                <div className="detail-row">
                  <span>Phone:</span>
                  <span>{farmer.phone}</span>
                </div>
                <div className="detail-row">
                  <span>Address:</span>
                  <span>{farmer.address}</span>
                </div>
                <div className="detail-row">
                  <span>Registered:</span>
                  <span>{farmer.registrationDate}</span>
                </div>
              </div>
              
              <div className="farmer-stats">
                <div className="stat-item">
                  <span className="stat-label">Cattle</span>
                  <span className="stat-value">{farmer.cattleCount}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Policies</span>
                  <span className="stat-value">{farmer.activePolicies}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Claims</span>
                  <span className="stat-value">{farmer.totalClaims}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Premium</span>
                  <span className="stat-value">${farmer.totalPremium.toLocaleString()}</span>
                </div>
              </div>
              
              <div className="farmer-actions">
                <button 
                  className="btn btn-outline btn-sm"
                  onClick={() => {
                    setSelectedFarmer(farmer);
                    setShowFarmerModal(true);
                  }}
                >
                  View Details
                </button>
                <button className="btn btn-primary btn-sm">Edit</button>
                <button className="btn btn-warning btn-sm">Review</button>
                <button className="btn btn-danger btn-sm">Deactivate</button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );

  const ClaimsManagement = () => (
    <div className="claims-management">
      <div className="section-header">
        <h3>Claims Management</h3>
        <div className="header-actions">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="under_review">Under Review</option>
          </select>
          <button className="btn btn-primary">Assign Claims</button>
        </div>
      </div>
      
      <div className="claims-list">
        {claims
          .filter(claim => filterStatus === 'all' || claim.status === filterStatus)
          .map(claim => (
            <div key={claim.id} className={`claim-card ${claim.priority.toLowerCase()}-priority`}>
              <div className="claim-header">
                <div>
                  <h4>Claim #{claim.id}</h4>
                  <p>{claim.farmerName} - {claim.claimType}</p>
                  <small>Assigned to: {claim.assignedTo}</small>
                </div>
                <div className="claim-badges">
                  <span 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(claim.status) }}
                  >
                    {claim.status.replace('_', ' ')}
                  </span>
                  <span 
                    className="priority-badge"
                    style={{ backgroundColor: getRiskColor(claim.priority) }}
                  >
                    {claim.priority}
                  </span>
                </div>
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
                  <div className="detail-item">
                    <span>Farmer ID:</span>
                    <span>{claim.farmerId}</span>
                  </div>
                  <div className="detail-item">
                    <span>Assigned To:</span>
                    <span>{claim.assignedTo}</span>
                  </div>
                </div>
                
                <div className="claim-description">
                  <h5>Description:</h5>
                  <p>{claim.description}</p>
                </div>
              </div>
              
              <div className="claim-actions">
                <button className="btn btn-outline btn-sm">View Details</button>
                <button className="btn btn-success btn-sm">Approve</button>
                <button className="btn btn-warning btn-sm">Reassign</button>
                <button className="btn btn-danger btn-sm">Reject</button>
                <button className="btn btn-info btn-sm">Escalate</button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );

  const PoliciesManagement = () => (
    <div className="policies-management">
      <div className="section-header">
        <h3>Policies Management</h3>
        <div className="header-actions">
          <button className="btn btn-primary">+ Create Policy</button>
          <button className="btn btn-outline">Bulk Operations</button>
        </div>
      </div>
      
      <div className="policies-overview">
        <div className="policies-stats">
          <div className="stat-card">
            <h4>Total Policies</h4>
            <span className="stat-number">{farmers.reduce((sum, f) => sum + f.activePolicies, 0)}</span>
          </div>
          <div className="stat-card">
            <h4>Active Policies</h4>
            <span className="stat-number">{farmers.reduce((sum, f) => sum + f.activePolicies, 0)}</span>
          </div>
          <div className="stat-card">
            <h4>Expiring Soon</h4>
            <span className="stat-number">5</span>
          </div>
          <div className="stat-card">
            <h4>Total Coverage</h4>
            <span className="stat-number">$2.5M</span>
          </div>
          <div className="stat-card">
            <h4>Risk Assessment</h4>
            <span className="stat-number">85% Low Risk</span>
          </div>
        </div>
        
        <div className="policies-list">
          <h4>Policy Risk Analysis</h4>
          <div className="risk-analysis">
            <div className="risk-item">
              <span className="risk-label">Low Risk Policies</span>
              <span className="risk-count">85%</span>
            </div>
            <div className="risk-item">
              <span className="risk-label">Medium Risk Policies</span>
              <span className="risk-count">12%</span>
            </div>
            <div className="risk-item">
              <span className="risk-label">High Risk Policies</span>
              <span className="risk-count">3%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ReportsSection = () => (
    <div className="reports-section">
      <div className="section-header">
        <h3>Advanced Reports & Analytics</h3>
        <div className="header-actions">
          <button className="btn btn-primary">Generate Report</button>
          <button className="btn btn-outline">Export Data</button>
          <button className="btn btn-outline">Schedule Reports</button>
        </div>
      </div>
      
      <div className="reports-grid">
        <div className="report-card">
          <h4>Claims Analysis</h4>
          <div className="chart-placeholder">
            <span>📊</span>
            <p>Claims by month, type, and region</p>
          </div>
        </div>
        
        <div className="report-card">
          <h4>Farmer Distribution</h4>
          <div className="chart-placeholder">
            <span>🗺️</span>
            <p>Geographic distribution and risk mapping</p>
          </div>
        </div>
        
        <div className="report-card">
          <h4>Policy Performance</h4>
          <div className="chart-placeholder">
            <span>📈</span>
            <p>Policy success rates and profitability analysis</p>
          </div>
        </div>
        
        <div className="report-card">
          <h4>Revenue Overview</h4>
          <div className="chart-placeholder">
            <span>💰</span>
            <p>Premium collection, payouts, and profit margins</p>
          </div>
        </div>
        
        <div className="report-card">
          <h4>Admin Performance</h4>
          <div className="chart-placeholder">
            <span>👥</span>
            <p>Junior admin efficiency and workload distribution</p>
          </div>
        </div>
        
        <div className="report-card">
          <h4>Risk Assessment</h4>
          <div className="chart-placeholder">
            <span>⚠️</span>
            <p>Risk scoring and predictive analytics</p>
          </div>
        </div>
      </div>
    </div>
  );

  const AdminManagement = () => (
    <div className="admin-management">
      <div className="section-header">
        <h3>System Administration</h3>
        <div className="header-actions">
          <button className="btn btn-primary">+ Add Junior Admin</button>
          <button className="btn btn-outline">System Settings</button>
        </div>
      </div>
      
      <div className="admin-sections">
        <div className="junior-admins-section">
          <h4>Junior Admin Management</h4>
          <div className="admins-grid">
            {juniorAdmins.map(admin => (
              <div key={admin.id} className="admin-card">
                <div className="admin-header">
                  <h5>{admin.firstName} {admin.lastName}</h5>
                  <span 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(admin.status) }}
                  >
                    {admin.status}
                  </span>
                </div>
                
                <div className="admin-details">
                  <div className="detail-row">
                    <span>Email:</span>
                    <span>{admin.email}</span>
                  </div>
                  <div className="detail-row">
                    <span>Assigned Claims:</span>
                    <span>{admin.assignedClaims}</span>
                  </div>
                  <div className="detail-row">
                    <span>Completed Claims:</span>
                    <span>{admin.completedClaims}</span>
                  </div>
                  <div className="detail-row">
                    <span>Performance:</span>
                    <span 
                      className="performance-badge"
                      style={{ backgroundColor: getStatusColor(admin.performance) }}
                    >
                      {admin.performance}
                    </span>
                  </div>
                </div>
                
                <div className="admin-actions">
                  <button className="btn btn-outline btn-sm">View Details</button>
                  <button className="btn btn-primary btn-sm">Edit</button>
                  <button className="btn btn-warning btn-sm">Suspend</button>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="system-stats-section">
          <h4>System Statistics</h4>
          <div className="system-stats">
            <div className="stat-item">
              <span className="stat-label">System Uptime</span>
              <span className="stat-value">99.8%</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Active Users</span>
              <span className="stat-value">156</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Database Size</span>
              <span className="stat-value">2.4 GB</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Backup Status</span>
              <span className="stat-value">Last: 2 hours ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const NotificationsPanel = () => (
    <div className="notifications-panel">
      <div className="section-header">
        <h3>System Notifications</h3>
        <button className="btn btn-outline btn-sm">Mark All Read</button>
      </div>
      
      <div className="notifications-list">
        <div className="notification-item unread high-priority">
          <div className="notification-content">
            <div className="notification-header">
              <h4>System Alert: High Priority Claim</h4>
              <span className="priority-badge priority-high">Critical</span>
            </div>
            <p>Large claim filed by John Miller requires immediate senior review</p>
            <span className="notification-date">30 minutes ago</span>
          </div>
          <div className="notification-actions">
            <button className="btn btn-outline btn-sm">Review</button>
          </div>
        </div>
        
        <div className="notification-item unread">
          <div className="notification-content">
            <div className="notification-header">
              <h4>Junior Admin Performance Alert</h4>
              <span className="priority-badge priority-medium">Medium</span>
            </div>
            <p>Alex Smith's performance has dropped below threshold</p>
            <span className="notification-date">2 hours ago</span>
          </div>
          <div className="notification-actions">
            <button className="btn btn-outline btn-sm">Review</button>
          </div>
        </div>
        
        <div className="notification-item">
          <div className="notification-content">
            <div className="notification-header">
              <h4>System Maintenance</h4>
              <span className="priority-badge priority-low">Low</span>
            </div>
            <p>Scheduled maintenance completed successfully</p>
            <span className="notification-date">1 day ago</span>
          </div>
          <div className="notification-actions">
            <button className="btn btn-outline btn-sm">View Logs</button>
          </div>
        </div>
        
        <div className="notification-item">
          <div className="notification-content">
            <div className="notification-header">
              <h4>Risk Assessment Update</h4>
              <span className="priority-badge priority-medium">Medium</span>
            </div>
            <p>Risk scores updated for 15 farmers</p>
            <span className="notification-date">3 days ago</span>
          </div>
          <div className="notification-actions">
            <button className="btn btn-outline btn-sm">Review</button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'farmers':
        return <FarmersManagement />;
      case 'claims':
        return <ClaimsManagement />;
      case 'policies':
        return <PoliciesManagement />;
      case 'reports':
        return <ReportsSection />;
      case 'admin':
        return <AdminManagement />;
      case 'notifications':
        return <NotificationsPanel />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="senior-admin-dashboard">
      <header className="dashboard-header">
        <div className="header-left">
          <div className="admin-info">
            <h1>Senior Admin Dashboard</h1>
            <p>Welcome back, {user.profile?.firstName}!</p>
          </div>
        </div>
        <div className="header-right">
          <div className="profile-section">
            <div className="profile-info">
              <span>{user.profile?.firstName} {user.profile?.lastName}</span>
              <small>Senior Admin</small>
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
              {tab.id === 'notifications' && (
                <span className="notification-count">4</span>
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

export default SeniorAdminDashboard;
