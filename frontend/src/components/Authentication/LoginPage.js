import React, { useState } from 'react';
import './LoginPage.css';
import usersData from '../../data/users.json';

const LoginPage = ({ onSwitchToSignup, onLogin, onBackToLanding }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const authenticateUser = (email, password) => {
    const user = usersData.users.find(
      user => user.email.toLowerCase() === email.toLowerCase() && user.password === password
    );
    return user;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Authenticate user against JSON data
      const authenticatedUser = authenticateUser(formData.email, formData.password);
      
      if (authenticatedUser) {
        console.log('Login successful:', authenticatedUser);
        
        // Store user data in localStorage for persistence
        localStorage.setItem('currentUser', JSON.stringify(authenticatedUser));
        
        // Call the onLogin callback with user data
        if (onLogin) {
          onLogin(authenticatedUser);
        }
      } else {
        setErrors({ 
          general: 'Invalid email or password. Please check your credentials and try again.' 
        });
      }
      
    } catch (error) {
      console.error('Login error:', error);
      setErrors({ general: 'Login failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignupClick = (e) => {
    e.preventDefault();
    onSwitchToSignup();
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="back-navigation">
          <button 
            className="back-button"
            onClick={onBackToLanding}
            type="button"
          >
            ← Back to Home
          </button>
        </div>
        <div className="login-header">
          <h1>Welcome Back</h1>
          <p>Sign in to your CattleGuard account</p>
        </div>
        
        {/* Demo Credentials Helper */}
        <div className="demo-credentials">
          <h4>📋 Demo Credentials:</h4>
          <div className="demo-accounts">
            <div className="demo-account">
              <strong>👨‍🌾 Farmer Account:</strong>
              <br />
              <span>Email: john.farmer@email.com</span>
              <br />
              <span>Password: password123</span>
            </div>
            <div className="demo-account">
              <strong>👥 Junior Admin:</strong>
              <br />
              <span>Email: jr.admin@cattleguard.com</span>
              <br />
              <span>Password: jr123456</span>
            </div>
            <div className="demo-account">
              <strong>⚙️ Senior Admin:</strong>
              <br />
              <span>Email: sr.admin@cattleguard.com</span>
              <br />
              <span>Password: sr123456</span>
            </div>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="login-form">
          {errors.general && (
            <div className="error-message general-error">
              {errors.general}
            </div>
          )}
          
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'error' : ''}
              placeholder="Enter your email"
              disabled={isLoading}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={errors.password ? 'error' : ''}
              placeholder="Enter your password"
              disabled={isLoading}
            />
            {errors.password && <span className="error-text">{errors.password}</span>}
          </div>
          
          <div className="form-options">
            <label className="checkbox-container">
              <input type="checkbox" />
              <span className="checkmark"></span>
              Remember me
            </label>
            <button type="button" className="forgot-password">Forgot password?</button>
          </div>
          
          <button 
            type="submit" 
            className={`login-button ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="spinner"></span>
                Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </button>
        </form>
        
        <div className="login-footer">
          <p>
            Don't have an account? <button type="button" className="signup-link" onClick={handleSignupClick}>Sign up</button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage; 