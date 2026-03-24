// Validation utility functions for testing purposes
// Each function returns an error message if validation fails, or null if valid

/**
 * Validates First Name
 * Rules:
 * - Required
 * - First letter MUST be uppercase
 * - Minimum 3 characters
 * - No numbers allowed
 */
export const validateFirstName = (name) => {
  if (!name || name.trim() === '') {
    return 'First name is required';
  }
  
  if (name.length < 3) {
    return 'First name must be at least 3 characters';
  }
  
  if (name[0] !== name[0].toUpperCase()) {
    return 'First name must start with an uppercase letter';
  }
  
  if (/\d/.test(name)) {
    return 'First name cannot contain numbers';
  }
  
  return null;
};

/**
 * Validates Last Name
 * Rules:
 * - Required
 * - Minimum 3 characters
 */
export const validateLastName = (name) => {
  if (!name || name.trim() === '') {
    return 'Last name is required';
  }
  
  if (name.length < 3) {
    return 'Last name must be at least 3 characters';
  }
  
  return null;
};

/**
 * Validates Email
 * Rules:
 * - Must be valid format
 * - Must contain "@"
 */
export const validateEmail = (email) => {
  if (!email || email.trim() === '') {
    return 'Email is required';
  }
  
  if (!email.includes('@')) {
    return 'Email must contain "@" symbol';
  }
  
  // Basic email regex pattern
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return 'Please enter a valid email address';
  }
  
  return null;
};

/**
 * Validates Password
 * Rules:
 * - Minimum 8 characters
 * - Must contain uppercase letter
 * - Must contain lowercase letter
 * - Must contain number
 * - Must contain special character
 */
export const validatePassword = (password) => {
  if (!password) {
    return 'Password is required';
  }
  
  if (password.length < 8) {
    return 'Password must be at least 8 characters';
  }
  
  if (!/[A-Z]/.test(password)) {
    return 'Password must contain at least one uppercase letter';
  }
  
  if (!/[a-z]/.test(password)) {
    return 'Password must contain at least one lowercase letter';
  }
  
  if (!/\d/.test(password)) {
    return 'Password must contain at least one number';
  }
  
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    return 'Password must contain at least one special character';
  }
  
  return null;
};

/**
 * Validates Confirm Password
 * Rules:
 * - Must match password
 */
export const validateConfirmPassword = (password, confirmPassword) => {
  if (!confirmPassword) {
    return 'Please confirm your password';
  }
  
  if (password !== confirmPassword) {
    return 'Passwords do not match';
  }
  
  return null;
};

/**
 * Validates Quantity
 * Rules:
 * - Cannot be 0 or negative
 * - Cannot exceed max limit
 */
export const validateQuantity = (quantity, max = 10) => {
  if (quantity <= 0) {
    return 'Quantity must be greater than 0';
  }
  
  if (quantity > max) {
    return `Quantity cannot exceed ${max}`;
  }
  
  return null;
};

/**
 * Simulates API delay for testing
 */
export const simulateApiDelay = (ms = 1000) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

/**
 * Simulates random API errors (10% failure rate)
 */
export const simulateRandomError = () => {
  const shouldFail = Math.random() < 0.1; // 10% chance
  if (shouldFail) {
    throw new Error('Random API error occurred. Please try again.');
  }
};
