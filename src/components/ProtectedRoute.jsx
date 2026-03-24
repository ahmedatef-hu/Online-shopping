import { Navigate } from 'react-router-dom';

/**
 * Protected Route Component
 * Redirects to login if user is not authenticated
 */
const ProtectedRoute = ({ children }) => {
  // Check if user is logged in
  const currentUser = localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser');
  
  if (!currentUser) {
    console.log('🚫 Access denied - User not authenticated. Redirecting to login...');
    return <Navigate to="/login" replace />;
  }

  console.log('✅ Access granted - User authenticated');
  return children;
};

export default ProtectedRoute;
