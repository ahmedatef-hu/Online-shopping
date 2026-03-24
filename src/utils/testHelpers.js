// Test Helper Functions
// Utilities to help with testing and debugging

/**
 * Log form data for debugging
 */
export const logFormData = (formName, data) => {
  console.group(`📝 ${formName} Form Data`);
  Object.entries(data).forEach(([key, value]) => {
    if (key.toLowerCase().includes('password')) {
      console.log(`${key}:`, '***');
    } else {
      console.log(`${key}:`, value);
    }
  });
  console.groupEnd();
};

/**
 * Log validation errors
 */
export const logValidationErrors = (errors) => {
  const errorCount = Object.values(errors).filter(e => e !== null).length;
  
  if (errorCount > 0) {
    console.group(`❌ Validation Errors (${errorCount})`);
    Object.entries(errors).forEach(([field, error]) => {
      if (error) {
        console.error(`${field}:`, error);
      }
    });
    console.groupEnd();
  } else {
    console.log('✅ No validation errors');
  }
};

/**
 * Log cart operations
 */
export const logCartOperation = (operation, data) => {
  const operations = {
    add: '➕',
    remove: '➖',
    update: '🔄',
    clear: '🗑️'
  };
  
  const icon = operations[operation] || '📦';
  console.log(`${icon} Cart ${operation}:`, data);
};

/**
 * Generate random test data
 */
export const generateTestData = () => {
  const firstNames = ['Ahmed', 'Sara', 'Mohamed', 'Fatima', 'Ali', 'Nour', 'Omar', 'Layla'];
  const lastNames = ['Hassan', 'Ibrahim', 'Khalil', 'Mansour', 'Salem', 'Youssef'];
  
  const randomFirst = firstNames[Math.floor(Math.random() * firstNames.length)];
  const randomLast = lastNames[Math.floor(Math.random() * lastNames.length)];
  const randomNum = Math.floor(Math.random() * 1000);
  
  return {
    firstName: randomFirst,
    lastName: randomLast,
    email: `${randomFirst.toLowerCase()}${randomNum}@test.com`,
    password: 'Test@1234',
    confirmPassword: 'Test@1234'
  };
};

/**
 * Measure performance
 */
export const measurePerformance = (label, callback) => {
  const start = performance.now();
  const result = callback();
  const end = performance.now();
  
  console.log(`⏱️ ${label}: ${(end - start).toFixed(2)}ms`);
  return result;
};

/**
 * Test API delay
 */
export const testApiDelay = async (label) => {
  console.time(`⏳ ${label}`);
  await new Promise(resolve => setTimeout(resolve, 1000));
  console.timeEnd(`⏳ ${label}`);
};

/**
 * Get localStorage size
 */
export const getStorageSize = () => {
  let total = 0;
  for (let key in localStorage) {
    if (localStorage.hasOwnProperty(key)) {
      total += localStorage[key].length + key.length;
    }
  }
  return (total / 1024).toFixed(2) + ' KB';
};

/**
 * Print storage info
 */
export const printStorageInfo = () => {
  console.group('💾 Storage Information');
  console.log('Size:', getStorageSize());
  console.log('Users:', JSON.parse(localStorage.getItem('users') || '[]').length);
  console.log('Cart Items:', JSON.parse(localStorage.getItem('cart') || '[]').length);
  console.log('Current User:', localStorage.getItem('currentUser') ? 'Logged in' : 'Not logged in');
  console.groupEnd();
};

/**
 * Clear all test data
 */
export const clearTestData = () => {
  localStorage.clear();
  sessionStorage.clear();
  console.log('🗑️ All test data cleared');
};

/**
 * Export test report
 */
export const exportTestReport = () => {
  const report = {
    timestamp: new Date().toISOString(),
    users: JSON.parse(localStorage.getItem('users') || '[]').length,
    cart: JSON.parse(localStorage.getItem('cart') || '[]'),
    currentUser: JSON.parse(localStorage.getItem('currentUser') || 'null'),
    storageSize: getStorageSize()
  };
  
  console.log('📊 Test Report:', report);
  return report;
};
