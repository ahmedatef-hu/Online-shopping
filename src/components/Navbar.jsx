import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { getTotalItems } = useCart();

  // Check if user is logged in
  const currentUser = JSON.parse(
    localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser') || 'null'
  );

  /**
   * Handle logout
   */
  const handleLogout = () => {
    console.log('Logging out');
    localStorage.removeItem('currentUser');
    sessionStorage.removeItem('currentUser');
    navigate('/login');
  };

  /**
   * Check if route is active
   */
  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo" onClick={() => navigate('/')}>
          <span className="logo-icon">👔</span>
          <span className="logo-text">Online Shopping</span>
        </div>

        {/* Navigation Links */}
        <div className="navbar-links">
          {currentUser && (
            <span className="user-greeting">
              👋 Hi, {currentUser.firstName}
            </span>
          )}
          
          <button
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
            onClick={() => navigate('/')}
          >
            Home
          </button>

          <button
            className={`nav-link ${isActive('/cart') ? 'active' : ''}`}
            onClick={() => navigate('/cart')}
          >
            Cart
            {getTotalItems() > 0 && (
              <span className="cart-badge">{getTotalItems()}</span>
            )}
          </button>

          {currentUser && (
            <button className="nav-link logout-btn" onClick={handleLogout}>
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
