// Mock Authentication Utilities
// For testing purposes only - NOT for production use

/**
 * Get current logged-in user
 */
export const getCurrentUser = () => {
  const userFromLocal = localStorage.getItem('currentUser');
  const userFromSession = sessionStorage.getItem('currentUser');
  
  const userData = userFromLocal || userFromSession;
  return userData ? JSON.parse(userData) : null;
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = () => {
  return getCurrentUser() !== null;
};

/**
 * Logout user
 */
export const logout = () => {
  localStorage.removeItem('currentUser');
  sessionStorage.removeItem('currentUser');
  console.log('User logged out');
};

/**
 * Get all registered users (for testing)
 */
export const getAllUsers = () => {
  const users = localStorage.getItem('users');
  return users ? JSON.parse(users) : [];
};

/**
 * Clear all user data (for testing)
 */
export const clearAllUserData = () => {
  localStorage.removeItem('users');
  localStorage.removeItem('currentUser');
  sessionStorage.removeItem('currentUser');
  console.log('All user data cleared');
};

/**
 * Seed test users (for quick testing)
 */
export const seedTestUsers = () => {
  const testUsers = [
    {
      firstName: 'Ahmed',
      lastName: 'Ali',
      email: 'ahmed@test.com',
      password: 'Test@1234'
    },
    {
      firstName: 'Sara',
      lastName: 'Mohamed',
      email: 'sara@test.com',
      password: 'Test@1234'
    },
    {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@test.com',
      password: 'Test@1234'
    }
  ];

  localStorage.setItem('users', JSON.stringify(testUsers));
  console.log('Test users seeded:', testUsers.length);
  return testUsers;
};
