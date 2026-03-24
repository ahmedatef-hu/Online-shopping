import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/Cart.css';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, getTotalPrice, getTotalItems } = useCart();

  /**
   * Handle quantity change
   */
  const handleQuantityChange = (productId, newQuantity) => {
    console.log('Updating quantity:', productId, 'New quantity:', newQuantity);
    
    // Validate quantity
    if (newQuantity < 1) {
      return;
    }
    
    if (newQuantity > 10) {
      alert('Maximum quantity is 10');
      return;
    }

    updateQuantity(productId, newQuantity);
  };

  /**
   * Increment quantity
   */
  const incrementQuantity = (productId, currentQuantity) => {
    handleQuantityChange(productId, currentQuantity + 1);
  };

  /**
   * Decrement quantity
   */
  const decrementQuantity = (productId, currentQuantity) => {
    if (currentQuantity > 1) {
      handleQuantityChange(productId, currentQuantity - 1);
    }
  };

  /**
   * Remove item from cart
   */
  const handleRemove = (productId, productName) => {
    console.log('Removing item:', productId);
    if (window.confirm(`Remove "${productName}" from cart?`)) {
      removeFromCart(productId);
    }
  };

  /**
   * Proceed to payment
   */
  const handleCheckout = () => {
    console.log('Proceeding to checkout');
    navigate('/payment');
  };

  /**
   * Continue shopping
   */
  const handleContinueShopping = () => {
    navigate('/');
  };

  // Empty cart state
  if (cart.length === 0) {
    return (
      <div className="cart-container">
        <h1>Shopping Cart</h1>
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Add some products to get started!</p>
          <button className="btn btn-primary" onClick={handleContinueShopping}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1>Shopping Cart</h1>
      <p className="cart-subtitle">
        {getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'} in your cart
      </p>

      <div className="cart-content">
        {/* Cart Items */}
        <div className="cart-items">
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              {/* Product Image */}
              <div className="cart-item-image">
                <img src={item.image} alt={item.name} />
              </div>

              {/* Product Info */}
              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p className="cart-item-price">${item.price.toFixed(2)} each</p>
              </div>

              {/* Quantity Controls */}
              <div className="cart-item-quantity">
                <label>Quantity:</label>
                <div className="quantity-controls">
                  <button
                    className="quantity-btn"
                    onClick={() => decrementQuantity(item.id, item.quantity)}
                  >
                    -
                  </button>
                  
                  <span className="quantity-display">{item.quantity}</span>
                  
                  <button
                    className="quantity-btn"
                    onClick={() => incrementQuantity(item.id, item.quantity)}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Subtotal */}
              <div className="cart-item-subtotal">
                <p>Subtotal:</p>
                <p className="subtotal-price">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>

              {/* Remove Button */}
              <button
                className="remove-btn"
                onClick={() => handleRemove(item.id, item.name)}
                aria-label="Remove item"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* Cart Summary */}
        <div className="cart-summary">
          <h2>Order Summary</h2>
          
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>${getTotalPrice().toFixed(2)}</span>
          </div>
          
          <div className="summary-row">
            <span>Shipping:</span>
            <span>FREE</span>
          </div>
          
          <div className="summary-row">
            <span>Tax:</span>
            <span>$0.00</span>
          </div>
          
          <div className="summary-divider"></div>
          
          <div className="summary-row summary-total">
            <span>Total:</span>
            <span>${getTotalPrice().toFixed(2)}</span>
          </div>

          <button
            className="btn btn-primary btn-large"
            onClick={handleCheckout}
          >
            Proceed to Checkout
          </button>

          <button
            className="btn btn-secondary"
            onClick={handleContinueShopping}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
