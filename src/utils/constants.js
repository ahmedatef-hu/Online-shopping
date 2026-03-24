// Application Constants
// Centralized configuration for testing and validation

/**
 * Validation Rules
 */
export const VALIDATION_RULES = {
  FIRST_NAME: {
    MIN_LENGTH: 3,
    REQUIRED: true,
    NO_NUMBERS: true,
    UPPERCASE_FIRST: true
  },
  LAST_NAME: {
    MIN_LENGTH: 3,
    REQUIRED: true
  },
  EMAIL: {
    REQUIRED: true,
    MUST_HAVE_AT: true,
    PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  },
  PASSWORD: {
    MIN_LENGTH: 8,
    REQUIRED: true,
    MUST_HAVE_UPPERCASE: true,
    MUST_HAVE_LOWERCASE: true,
    MUST_HAVE_NUMBER: true,
    MUST_HAVE_SPECIAL: true,
    SPECIAL_CHARS: /[!@#$%^&*(),.?":{}|<>]/
  },
  QUANTITY: {
    MIN: 1,
    MAX: 10
  }
};

/**
 * API Configuration (Simulated)
 */
export const API_CONFIG = {
  DELAY: {
    SHORT: 500,
    MEDIUM: 1000,
    LONG: 2000
  },
  ERROR_RATE: 0.1, // 10% chance of random error
  TIMEOUT: 5000
};

/**
 * Routes
 */
export const ROUTES = {
  HOME: '/',
  SIGNUP: '/signup',
  LOGIN: '/login',
  PRODUCT_DETAILS: '/product/:id',
  CART: '/cart',
  PAYMENT: '/payment',
  PAYMENT_SUCCESS: '/payment-success'
};

/**
 * Storage Keys
 */
export const STORAGE_KEYS = {
  USERS: 'users',
  CURRENT_USER: 'currentUser',
  CART: 'cart'
};

/**
 * UI Messages
 */
export const MESSAGES = {
  SUCCESS: {
    SIGNUP: 'Account created successfully! Redirecting to login...',
    LOGIN: 'Login successful!',
    ADD_TO_CART: 'Added to cart successfully!',
    PAYMENT: 'Order confirmed! Your order will be delivered soon.',
    CART_CLEARED: 'Cart cleared successfully!'
  },
  ERROR: {
    GENERIC: 'Something went wrong. Please try again.',
    NETWORK: 'Network error. Please check your connection.',
    DUPLICATE_EMAIL: 'Email already registered. Please use a different email.',
    INVALID_CREDENTIALS: 'Invalid email or password. Please try again.',
    EMPTY_CART: 'Your cart is empty. Please add items before proceeding.',
    RANDOM_API: 'Random API error occurred. Please try again.'
  },
  INFO: {
    LOADING: 'Loading...',
    PROCESSING: 'Processing...',
    NO_PRODUCTS: 'No products found',
    EMPTY_CART: 'Your cart is empty'
  }
};

/**
 * Product Categories
 */
export const CATEGORIES = [
  'T-Shirts',
  'Jeans',
  'Jackets',
  'Hoodies',
  'Pants',
  'Shirts',
  'Blazers',
  'Shoes',
  'Dresses',
  'Accessories'
];

/**
 * Payment Methods
 */
export const PAYMENT_METHODS = {
  CASH: {
    id: 'cash',
    name: 'Cash on Delivery',
    icon: '💵',
    description: 'Pay with cash when your order is delivered.'
  }
};

/**
 * Test Data
 */
export const TEST_DATA = {
  VALID_USER: {
    firstName: 'Ahmed',
    lastName: 'Ali',
    email: 'ahmed@test.com',
    password: 'Test@1234'
  },
  INVALID_INPUTS: {
    FIRST_NAME_LOWERCASE: 'ahmed',
    FIRST_NAME_SHORT: 'Ah',
    FIRST_NAME_WITH_NUMBERS: 'Ahmed123',
    EMAIL_NO_AT: 'ahmedtest.com',
    EMAIL_INVALID: 'ahmed@',
    PASSWORD_SHORT: 'Test@1',
    PASSWORD_NO_UPPERCASE: 'test@1234',
    PASSWORD_NO_LOWERCASE: 'TEST@1234',
    PASSWORD_NO_NUMBER: 'Test@test',
    PASSWORD_NO_SPECIAL: 'Test1234'
  }
};

/**
 * UI Configuration
 */
export const UI_CONFIG = {
  PRODUCTS_PER_PAGE: 12,
  SEARCH_DEBOUNCE: 300,
  TOAST_DURATION: 3000,
  REDIRECT_DELAY: 2000,
  ANIMATION_DURATION: 300
};

/**
 * Responsive Breakpoints
 */
export const BREAKPOINTS = {
  MOBILE: 480,
  TABLET: 768,
  DESKTOP: 1024,
  WIDE: 1200
};
