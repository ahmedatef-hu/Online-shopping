import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { simulateApiDelay, simulateRandomError } from '../utils/validation';
import '../styles/Payment.css';

const Payment = () => {
  const navigate = useNavigate();
  const { cart, getTotalPrice, clearCart } = useCart();
  
  // State
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  /**
   * Handle payment confirmation
   */
  const handleConfirmPayment = async () => {
    console.log('Processing payment...');
    
    // Check if cart is empty
    if (cart.length === 0) {
      setError('Your cart is empty. Please add items before proceeding to payment.');
      return;
    }

    setIsProcessing(true);
    setError('');

    try {
      // Simulate payment processing delay
      await simulateApiDelay(2000);
      
      // Simulate random error (10% chance)
      simulateRandomError();

      console.log('Payment successful');
      
      // Clear cart after successful payment
      clearCart();
      
      // Navigate to success page
      navigate('/payment-success');

    } catch (error) {
      console.error('Payment error:', error);
      setError(error.message);
      setIsProcessing(false);
    }
  };

  /**
   * Go back to cart
   */
  const handleBackToCart = () => {
    navigate('/cart');
  };

  // Redirect if cart is empty
  if (cart.length === 0 && !isProcessing) {
    return (
      <div className="payment-container">
        <div className="empty-state">
          <div className="empty-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Please add items to your cart before proceeding to payment.</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-container">
      <h1>Payment</h1>
      <p className="payment-subtitle">Review your order and complete payment</p>

      {error && (
        <div className="error-message">{error}</div>
      )}

      <div className="payment-content">
        {/* Order Summary */}
        <div className="order-summary">
          <h2>Order Summary</h2>
          
          <div className="order-items">
            {cart.map(item => (
              <div key={item.id} className="order-item">
                <div className="order-item-info">
                  <span className="order-item-name">{item.name}</span>
                  <span className="order-item-quantity">x{item.quantity}</span>
                </div>
                <span className="order-item-price">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="order-divider"></div>

          <div className="order-total">
            <span>Total Amount:</span>
            <span className="total-price">${getTotalPrice().toFixed(2)}</span>
          </div>
        </div>

        {/* Payment Method */}
        <div className="payment-method">
          <h2>Payment Method</h2>
          
          <div className="payment-option">
            <div className="payment-option-header">
              <input
                type="radio"
                id="cash"
                name="payment"
                checked
                readOnly
              />
              <label htmlFor="cash">
                <span className="payment-icon">💵</span>
                <span>Cash on Delivery</span>
              </label>
            </div>
            <p className="payment-description">
              Pay with cash when your order is delivered. This is the only payment method available.
            </p>
          </div>

          <div className="payment-info">
            <p>ℹ️ You will pay <strong>${getTotalPrice().toFixed(2)}</strong> in cash upon delivery.</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="payment-actions">
          <button
            className="btn btn-primary btn-large"
            onClick={handleConfirmPayment}
            disabled={isProcessing}
          >
            {isProcessing ? 'Processing...' : 'Confirm Order'}
          </button>

          <button
            className="btn btn-secondary"
            onClick={handleBackToCart}
            disabled={isProcessing}
          >
            Back to Cart
          </button>
        </div>

        {/* Processing Overlay */}
        {isProcessing && (
          <div className="processing-overlay">
            <div className="processing-content">
              <div className="spinner"></div>
              <p>Processing your order...</p>
              <p className="processing-note">Please do not close this page</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Payment;
