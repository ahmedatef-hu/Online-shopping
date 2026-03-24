import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { validateEmail, simulateApiDelay, simulateRandomError } from '../utils/validation';
import '../styles/Auth.css';

const Login = () => {
  const navigate = useNavigate();
  
  // Check if user is already logged in
  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser');
    if (currentUser) {
      console.log('User already logged in, redirecting to home...');
      navigate('/', { replace: true });
    }
    
    // Add test user if not exists
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const testUserExists = users.some(user => user.email === 'test@example.com');
    if (!testUserExists) {
      users.push({
        firstName: 'Test',
        lastName: 'User',
        email: 'test@example.com',
        password: 'Test@1234'
      });
      localStorage.setItem('users', JSON.stringify(users));
      console.log('Test user created');
    }
  }, [navigate]);
  
  // Form state
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  // UI states
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  /**
   * Handle input change
   */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
    setApiError('');
  };

  /**
   * Validate form
   */
  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else {
      const emailError = validateEmail(formData.email);
      if (emailError) {
        newErrors.email = emailError;
      }
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Login form submitted:', { ...formData, password: '***' });
    
    setApiError('');

    // Validate form
    if (!validateForm()) {
      console.log('Form validation failed');
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API delay
      await simulateApiDelay(1000);
      
      // Simulate random error (10% chance)
      simulateRandomError();

      // Check credentials (mock authentication)
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find(
        u => u.email === formData.email && u.password === formData.password
      );

      if (!user) {
        setApiError('Invalid email or password. Please try again.');
        console.log('Login failed: Invalid credentials');
        setIsLoading(false);
        return;
      }

      // Save login state
      const loginData = {
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        loggedIn: true
      };

      if (formData.rememberMe) {
        localStorage.setItem('currentUser', JSON.stringify(loginData));
      } else {
        sessionStorage.setItem('currentUser', JSON.stringify(loginData));
      }

      console.log('Login successful');
      
      // Redirect to home
      navigate('/');

    } catch (error) {
      console.error('Login error:', error);
      setApiError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Toggle password visibility
   */
  const togglePasswordVisibility = () => {
    setShowPassword(prev => !prev);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-icon">🔐</div>
          <h1>Welcome Back</h1>
          <p className="auth-subtitle">Sign in to your account</p>
        </div>

        {/* Test Credentials */}
        <div className="test-credentials">
          <p className="test-title">🧪 Test Credentials:</p>
          <div className="test-info">
            <p><strong>Email:</strong> test@example.com</p>
            <p><strong>Password:</strong> Test@1234</p>
          </div>
        </div>

        {apiError && (
          <div className="error-message">{apiError}</div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          {/* Email */}
          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'error' : ''}
              placeholder="Enter your email"
            />
            {errors.email && (
              <span className="field-error">{errors.email}</span>
            )}
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="password">Password *</label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={errors.password ? 'error' : ''}
                placeholder="Enter your password"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={togglePasswordVisibility}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
            {errors.password && (
              <span className="field-error">{errors.password}</span>
            )}
          </div>


          {/* Submit Button */}
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isLoading}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>

          <p className="auth-link">
            Don't have an account?{' '}
            <span onClick={() => navigate('/signup')} className="link">
              Sign up
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
