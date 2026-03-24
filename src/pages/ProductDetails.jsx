import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import { validateQuantity, simulateApiDelay } from '../utils/validation';
import '../styles/ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  // State
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [quantityError, setQuantityError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  /**
   * Load product on mount
   */
  useEffect(() => {
    loadProduct();
  }, [id]);

  /**
   * Simulate loading product from API
   */
  const loadProduct = async () => {
    console.log('Loading product:', id);
    setIsLoading(true);
    
    try {
      // Simulate API delay
      await simulateApiDelay(500);
      
      const foundProduct = products.find(p => p.id === parseInt(id));
      
      if (!foundProduct) {
        console.log('Product not found');
        navigate('/');
        return;
      }
      
      setProduct(foundProduct);
      console.log('Product loaded:', foundProduct);
    } catch (error) {
      console.error('Error loading product:', error);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handle quantity change
   */
  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value) || 0;
    setQuantity(value);
    
    // Validate quantity
    const error = validateQuantity(value, product?.stock || 10);
    setQuantityError(error || '');
    setSuccessMessage('');
  };

  /**
   * Increment quantity
   */
  const incrementQuantity = () => {
    const newQuantity = quantity + 1;
    const error = validateQuantity(newQuantity, product?.stock || 10);
    
    if (!error) {
      setQuantity(newQuantity);
      setQuantityError('');
    } else {
      setQuantityError(error);
    }
    setSuccessMessage('');
  };

  /**
   * Decrement quantity
   */
  const decrementQuantity = () => {
    const newQuantity = quantity - 1;
    const error = validateQuantity(newQuantity, product?.stock || 10);
    
    if (!error) {
      setQuantity(newQuantity);
      setQuantityError('');
    } else {
      setQuantityError(error);
    }
    setSuccessMessage('');
  };

  /**
   * Add product to cart
   */
  const handleAddToCart = async () => {
    console.log('Adding to cart:', product.name, 'Quantity:', quantity);
    
    // Validate quantity before adding
    const error = validateQuantity(quantity, product.stock);
    if (error) {
      setQuantityError(error);
      return;
    }

    setAddingToCart(true);
    setSuccessMessage('');

    try {
      // Simulate API delay
      await simulateApiDelay(500);
      
      addToCart(product, quantity);
      setSuccessMessage(`Added ${quantity} ${quantity === 1 ? 'item' : 'items'} to cart!`);
      console.log('Successfully added to cart');
      
      // Reset quantity after adding
      setTimeout(() => {
        setQuantity(1);
        setSuccessMessage('');
      }, 2000);

    } catch (error) {
      console.error('Error adding to cart:', error);
    } finally {
      setAddingToCart(false);
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading product details...</p>
      </div>
    );
  }

  // Product not found
  if (!product) {
    return (
      <div className="empty-state">
        <h2>Product not found</h2>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="product-details-container">
      <button className="back-button" onClick={() => navigate('/')}>
        ← Back to Products
      </button>

      <div className="product-details-content">
        {/* Product Image */}
        <div className="product-details-image">
          <img src={product.image} alt={product.name} />
        </div>

        {/* Product Info */}
        <div className="product-details-info">
          <h1>{product.name}</h1>
          
          <p className="product-category">{product.category}</p>
          
          <p className="product-details-price">${product.price.toFixed(2)}</p>
          
          <p className="product-description">{product.description}</p>
          
          <div className="stock-info">
            <span className={product.stock > 0 ? 'in-stock' : 'out-of-stock'}>
              {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
            </span>
          </div>

          {/* Success Message */}
          {successMessage && (
            <div className="success-message">{successMessage}</div>
          )}

          {/* Quantity Selector */}
          <div className="quantity-section">
            <label htmlFor="quantity">Quantity:</label>
            <div className="quantity-controls">
              <button
                className="quantity-btn"
                onClick={decrementQuantity}
                disabled={addingToCart}
              >
                -
              </button>
              
              <input
                type="number"
                id="quantity"
                value={quantity}
                onChange={handleQuantityChange}
                min="1"
                max={product.stock}
                className={quantityError ? 'error' : ''}
                disabled={addingToCart}
              />
              
              <button
                className="quantity-btn"
                onClick={incrementQuantity}
                disabled={addingToCart}
              >
                +
              </button>
            </div>
            
            {quantityError && (
              <span className="field-error">{quantityError}</span>
            )}
          </div>

          {/* Add to Cart Button */}
          <button
            className="btn btn-primary btn-large"
            onClick={handleAddToCart}
            disabled={addingToCart || quantityError || product.stock === 0}
          >
            {addingToCart ? 'Adding to Cart...' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
