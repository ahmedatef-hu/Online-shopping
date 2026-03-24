import { useNavigate } from 'react-router-dom';
import '../styles/PaymentSuccess.css';

const PaymentSuccess = () => {
  const navigate = useNavigate();

  const handleContinueShopping = () => {
    navigate('/');
  };

  return (
    <div className="success-container">
      <div className="success-card">
        <div className="success-icon">✓</div>
        <h1>Order Confirmed!</h1>
        <p className="success-message">
          Your order has been successfully placed.
        </p>
        <p className="success-details">
          You will receive a confirmation email shortly with your order details.
        </p>
        <div className="success-info">
          <p>📦 Your order will be delivered soon</p>
          <p>💵 Payment method: Cash on Delivery</p>
        </div>
        <button
          className="btn btn-primary btn-large"
          onClick={handleContinueShopping}
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default PaymentSuccess;
