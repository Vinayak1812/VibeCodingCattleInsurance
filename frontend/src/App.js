import React, { useState, useEffect } from 'react';
import './App.css';
import LoginPage from './components/Authentication/LoginPage';
import SignupPage from './components/Authentication/SignupPage';
import FarmerDashboard from './components/Dashboards/FarmerDashboard/FarmerDash';
import JuniorAdminDashboard from './components/Dashboards/JuniorAdminDashboard/JuniorDash';
import SeniorAdminDashboard from './components/Dashboards/SeniorDashboard/JuniorDash';

const App = () => {
  const [currentPage, setCurrentPage] = useState('landing'); // 'landing', 'login', 'signup', 'dashboard'
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Check for stored user session on app load
  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        setCurrentUser(user);
        setIsAuthenticated(true);
        setCurrentPage('dashboard');
        // Update browser history state
        window.history.replaceState({ page: 'dashboard' }, '', '');
      } catch (error) {
        console.error('Error parsing stored user data:', error);
        localStorage.removeItem('currentUser');
      }
    } else {
      // Set initial browser history state
      window.history.replaceState({ page: 'landing' }, '', '');
    }
  }, []);

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = (event) => {
      if (event.state && event.state.page) {
        const targetPage = event.state.page;
        
        // Only allow navigation to certain pages based on authentication state
        if (targetPage === 'landing') {
          setCurrentPage('landing');
        } else if (targetPage === 'login' && !isAuthenticated) {
          setCurrentPage('login');
        } else if (targetPage === 'signup' && !isAuthenticated) {
          setCurrentPage('signup');
        } else if (targetPage === 'dashboard' && isAuthenticated) {
          setCurrentPage('dashboard');
        } else {
          // If trying to access invalid page, redirect appropriately
          if (isAuthenticated) {
            setCurrentPage('dashboard');
            window.history.replaceState({ page: 'dashboard' }, '', '');
          } else {
            setCurrentPage('landing');
            window.history.replaceState({ page: 'landing' }, '', '');
          }
        }
      }
    };

    window.addEventListener('popstate', handlePopState);
    
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [isAuthenticated]);

  const handleLogin = (userData) => {
    // Use the user data directly from the JSON file
    // The userType is already set correctly in the JSON file
    const user = userData;
    
    // Store user data in localStorage
    localStorage.setItem('currentUser', JSON.stringify(user));
    
    setCurrentUser(user);
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
    window.history.pushState({ page: 'dashboard' }, '', '');
  };

  const handleSignup = (userData) => {
    // Create user object with role information
    const user = {
      ...userData,
      userType: userData.role, // Map role from signup form to userType
      profile: {
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        phone: userData.phoneNumber,
        address: userData.address,
        farmName: `${userData.firstName}'s Farm`, // Default farm name
        location: userData.address.split(',')[0] // Extract location from address
      }
    };
    
    // Store user data in localStorage
    localStorage.setItem('currentUser', JSON.stringify(user));
    
    setCurrentUser(user);
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
    window.history.pushState({ page: 'dashboard' }, '', '');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    setCurrentPage('landing');
    localStorage.removeItem('currentUser');
    window.history.pushState({ page: 'landing' }, '', '');
  };

  const handleBackToLanding = () => {
    setCurrentPage('landing');
    window.history.pushState({ page: 'landing' }, '', '');
  };

  const LandingPage = () => (
    <div className="landing-container">
      <header className="landing-header">
        <div className="container">
          <div className="nav-brand">
            <div className="logo">
              <span className="logo-icon">🐄</span>
              <h2>CattleInsaurance</h2>
              <span className="logo-tagline">Livestock Protection</span>
            </div>
          </div>
          <nav className="nav-menu">
            <a href="#features" className="nav-link">Features</a>
            <a href="#benefits" className="nav-link">Benefits</a>
            {/*<a href="#testimonials" className="nav-link">Stories</a>*/}
            <a href="#contact" className="nav-link">Contact</a>
          </nav>
          <div className="nav-buttons">
            <button 
              className="btn btn-outline"
              onClick={() => {
                setCurrentPage('login');
                window.history.pushState({ page: 'login' }, '', '');
              }}
            >
              Login
            </button>
            <button 
              className="btn btn-primary"
              onClick={() => {
                setCurrentPage('signup');
                window.history.pushState({ page: 'signup' }, '', '');
              }}
            >
              Register Now
            </button>
          </div>
        </div>
      </header>

      <main className="landing-main">
        {/* Hero Section with Background */}
        <section className="hero-section">
          <div className="hero-background"></div>
          <div className="hero-overlay"></div>
          <div className="container">
            <div className="hero-content">
              <div className="hero-badge">
                
              </div>
              <h1 className="hero-title">
                Cattle Insurance
              </h1>
              <p className="hero-tagline">
                <em>"Insurance That Cares for Your Cattle"</em>
              </p>
              <p className="hero-description">
              Your cattle are more than livestock—they’re your livelihood. Get the protection they deserve with fast, flexible, and farmer-friendly insurance.
              </p>
              <div className="hero-buttons">
                <button 
                  className="btn btn-primary btn-large"
                  onClick={() => {
                    setCurrentPage('signup');
                    window.history.pushState({ page: 'signup' }, '', '');
                  }}
                >
                  <span>Claim Now</span>
                  <span className="btn-arrow">→</span>
                </button>
                <button 
                  className="btn btn-outline-white btn-large"
                  onClick={() => {
                    setCurrentPage('login');
                    window.history.pushState({ page: 'login' }, '', '');
                  }}
                >
                  <span className="play-icon">▶</span>
                  Watch Demo
                </button>
              </div>
              
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="why-choose-section" id="benefits">
          <div className="container">
            <div className="section-header">
              <span className="section-subtitle">Why Choose Us?</span>
              <h2 className="section-title">The Smart Choice for Livestock Protection</h2>
              <p className="section-description">
             
              </p>
             
            </div>
            
            <div className="benefits-grid">
              <div className="benefit-card primary">
                <div className="benefit-image">🚀</div>
                <h3>Quick & Easy Claims</h3>
                <p>Speed matters when it comes to protecting your herd. Our smart claim system is designed to act fast. Submit a claim in just a few clicks and watch it move, no red tape involved. We respond quickly, so you can focus on your farm, not forms.</p>
                <ul>
                  <li>✓ 5-minute application process</li>
                  <li>✓ Instant policy activation</li>
                  <li>✓ No waiting periods</li>
                </ul>
              </div>
              
              <div className="benefit-card">
                <div className="benefit-image">💰</div>
                <h3> Affordable Premiums</h3>
                <p>Our insurance plans are designed to be cost-effective without compromising on coverage. Whether you have one cow or a large herd, we offer flexible pricing options tailored to your needs and budget.</p>
                <ul>
                  <li>✓ Plans starting at low monthly rates</li>
                  <li>✓ No hidden fees</li>
                  <li>✓ Discounts for long-term and group policies</li>
                </ul>
              </div>
              
              <div className="benefit-card">
                <div className="benefit-image">🛡️</div>
                <h3> Trusted Coverage</h3>
                <p>We offer reliable insurance that protects your cattle against life’s uncertainties. From unexpected illness to natural events, our coverage gives you the confidence to focus on what matters most—your farm and your future.</p>
                <ul>
                  <li>✓ Accidents and injuries</li>
                  <li>✓ Common cattle diseases</li>
                  <li>✓ Optional add-ons for extended protection</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="features-section" id="features">
          <div className="container">
            <div className="section-header">
              <span className="section-subtitle">Our Features</span>
              <h2 className="section-title">Everything You Need for Cattle Insurance</h2>
            </div>
            <div className="features-flex">
              <div className="feature-item">
                <div className="feature-icon">📤</div>
                <h3>Bulk Cattle Upload</h3>
              </div>
              <div className="feature-item">
                <div className="feature-icon">⚡</div>
                <h3>Instant Policy Generation</h3>
              </div>
              <div className="feature-item">
                <div className="feature-icon">🔄</div>
                <h3>24/7 Support Access</h3>
              </div>
              <div className="feature-item">
                <div className="feature-icon">💳</div>
                <h3>Digital Payment & Renewals</h3>
              </div>
              <div className="feature-item">
                <div className="feature-icon">🎯</div>
                <h3>Flexible Plan Options</h3>
              </div>
              <div className="feature-item">
                <div className="feature-icon">📝</div>
                <h3>Instant Claim Filing</h3>
              </div>
              <div className="feature-item">
                <div className="feature-icon">📱</div>
                <h3>Digital Policy Management</h3>
              </div>
            </div>
          </div>
        </section>

        {/* Old Features Section */}
        {/*<section className="features-section" id="features">
          <div className="container">
            <h2 className="section-title">Comprehensive Protection & Management</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-header">
                  <div className="feature-icon">🛡️</div>
                  <h3>Complete Coverage</h3>
                </div>
                <p>Protect against diseases, accidents, theft, natural disasters, and market fluctuations. Comprehensive coverage tailored for modern farming.</p>
                <div className="feature-details">
                  <span className="detail">Disease Protection</span>
                  <span className="detail">Accident Coverage</span>
                  <span className="detail">Theft Protection</span>
                  <span className="detail">Weather Damage</span>
                </div>
              </div>
              
              <div className="feature-card">
                <div className="feature-header">
                  <div className="feature-icon">📱</div>
                  <h3>Smart Dashboard</h3>
                </div>
                <p>Manage everything from one intuitive dashboard. Track health, monitor policies, file claims, and get insights - all in real-time.</p>
                <div className="feature-details">
                  <span className="detail">Policy Management</span>
                  <span className="detail">Health Tracking</span>
                  <span className="detail">Claims Processing</span>
                  <span className="detail">Analytics & Reports</span>
                </div>
              </div>
              
              <div className="feature-card">
                <div className="feature-header">
                  <div className="feature-icon">⚡</div>
                  <h3>Lightning Fast Claims</h3>
                </div>
                <p>Average claim processing time: 24 hours. Our AI-powered system automates verification, ensuring you get paid when you need it most.</p>
                <div className="feature-details">
                  <span className="detail">24-hour Processing</span>
                  <span className="detail">AI Verification</span>
                  <span className="detail">Direct Bank Transfer</span>
                  <span className="detail">Minimal Paperwork</span>
                </div>
              </div>
              
              <div className="feature-card">
                <div className="feature-header">
                  <div className="feature-icon">📊</div>
                  <h3>Predictive Analytics</h3>
                </div>
                <p>Advanced AI analyzes market trends, weather patterns, and health data to help you make informed decisions about your livestock.</p>
                <div className="feature-details">
                  <span className="detail">Market Predictions</span>
                  <span className="detail">Weather Forecasts</span>
                  <span className="detail">Health Insights</span>
                  <span className="detail">Risk Assessment</span>
                </div>
              </div>
            </div>
          </div>
        </section>*/}

        {/* Testimonials Section */}
        {/* <section className="testimonials-section" id="testimonials">
          <div className="container">
            <h2 className="section-title">What Farmers Say About Us</h2>
            <div className="testimonials-grid">
              <div className="testimonial-card">
                <div className="testimonial-content">
                  <div className="stars">⭐⭐⭐⭐⭐</div>
                  <p>"CattleGuard saved my farm. When disease hit my herd, they processed my claim in just 18 hours. The payout covered my losses and helped me rebuild stronger."</p>
                </div>
                <div className="testimonial-author">
                  <div className="author-avatar">👨‍🌾</div>
                  <div className="author-info">
                    <strong>John Miller</strong>
                    <span>Dairy Farmer, Texas</span>
                    <small>500+ cattle insured</small>
                  </div>
                </div>
              </div>
              
              <div className="testimonial-card">
                <div className="testimonial-content">
                  <div className="stars">⭐⭐⭐⭐⭐</div>
                  <p>"The health monitoring system is incredible. It detected early signs of illness in my cattle before I even noticed. Prevented major losses and saved thousands in vet bills."</p>
                </div>
                <div className="testimonial-author">
                  <div className="author-avatar">👩‍🌾</div>
                  <div className="author-info">
                    <strong>Sarah Johnson</strong>
                    <span>Ranch Owner, Montana</span>
                    <small>1200+ cattle insured</small>
                  </div>
                </div>
              </div>
              
              <div className="testimonial-card">
                <div className="testimonial-content">
                  <div className="stars">⭐⭐⭐⭐⭐</div>
                  <p>"Switching to CattleGuard cut my insurance costs by 35% while giving me better coverage. The dashboard makes managing my policies so much easier."</p>
                </div>
                <div className="testimonial-author">
                  <div className="author-avatar">👨‍🌾</div>
                  <div className="author-info">
                    <strong>Mike Rodriguez</strong>
                    <span>Beef Producer, Kansas</span>
                    <small>800+ cattle insured</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>*/}

        {/* CTA Section */}
        <section className="cta-section">
          <div className="container">
            <div className="cta-content">
              <h2>Ready to Protect Your Livestock Investment?</h2>
              <p>"Because your cattle deserve more than just care—they deserve coverage."</p>
              <div className="cta-benefits">
                <div className="cta-benefit">
                  <span className="check">✓</span>
                  <span>Free consultation & quote</span>
                </div>
                <div className="cta-benefit">
                  <span className="check">✓</span>
                  <span>No commitment required</span>
                </div>
                <div className="cta-benefit">
                  <span className="check">✓</span>
                  <span>Expert support team</span>
                </div>
              </div>
              <button 
                className="btn btn-primary btn-extra-large"
                onClick={() => {
                  setCurrentPage('signup');
                  window.history.pushState({ page: 'signup' }, '', '');
                }}
              >
                Get Your Free Quote Now
                <span className="btn-arrow">→</span>
              </button>
              {/*<p className="cta-note">* Takes less than 5 minutes. No credit card required.</p>*/}
            </div>
          </div>
        </section>
      </main>

      <footer className="landing-footer" id="contact">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="footer-logo">
                <span className="logo-icon"></span>
                <h3>CattleInsaurance</h3>
              </div>
              <p>Protecting farmers and their livestock investments with innovative insurance solutions.</p>
              <div className="social-links">
                <span className="social-link">📧 support@cattleguard.com</span>
                <span className="social-link">📞 9999999999</span>
              </div>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <a href="#features">Features</a>
              <a href="#benefits">Benefits</a>
              {/*<a href="#testimonials">Testimonials</a>*/}
              <a href="#contact">Contact</a>
            </div>
            <div className="footer-section">
              <h4>Support</h4>
              <a href="/help">Help Center</a>
              <a href="/claims">Claims Support</a>
              <a href="/emergency">Emergency Line</a>
              <a href="/docs">Documentation</a>
            </div>
            <div className="footer-section">
              <h4>Legal</h4>
              <a href="/privacy">Privacy Policy</a>
              <a href="/terms">Terms of Service</a>
              <a href="/insurance-terms">Insurance Terms</a>
              {/*<a href="/compliance">Compliance</a>*/}
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 CattleGuard. All rights reserved.</p>
            <div className="footer-badges">
              {/*<span className="badge">🔒 SSL Secured</span>
              <span className="badge">🏛️ USDA Approved</span>
              <span className="badge">⭐ A+ Rated</span>*/}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );

  // Render different pages based on current state
  if (currentPage === 'login') {
    return (
      <LoginPage 
        onSwitchToSignup={() => {
          setCurrentPage('signup');
          window.history.pushState({ page: 'signup' }, '', '');
        }}
        onLogin={handleLogin}
        onBackToLanding={handleBackToLanding}
      />
    );
  }

  if (currentPage === 'signup') {
    return (
      <SignupPage 
        onSwitchToLogin={() => {
          setCurrentPage('login');
          window.history.pushState({ page: 'login' }, '', '');
        }}
        onSignup={handleSignup}
        onBackToLanding={handleBackToLanding}
      />
    );
  }

  if (currentPage === 'dashboard' && isAuthenticated && currentUser) {
    // Route to appropriate dashboard based on user type
    if (currentUser.userType === 'farmer') {
      return (
        <FarmerDashboard 
          user={currentUser}
          onLogout={handleLogout}
        />
      );
    } else if (currentUser.userType === 'jrAdmin') {
      return (
        <JuniorAdminDashboard 
          user={currentUser}
          onLogout={handleLogout}
        />
      );
    } else if (currentUser.userType === 'srAdmin') {
      return (
        <SeniorAdminDashboard 
          user={currentUser}
          onLogout={handleLogout}
        />
      );
    } else {
      // Fallback for unknown user types
      return (
        <div className="dashboard-placeholder">
          <div className="container">
            <header className="dashboard-header">
              <h1>Welcome, {currentUser.profile?.firstName}!</h1>
              <button className="btn btn-outline" onClick={handleLogout}>
                Logout
              </button>
            </header>
            <div className="dashboard-content">
              <p>Dashboard for {currentUser.userType} users is coming soon!</p>
            </div>
          </div>
        </div>
      );
    }
  }

  // Default to landing page
  return <LandingPage />;
};

export default App;