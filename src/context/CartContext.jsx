import { createContext, useContext, useState, useEffect } from 'react';

// Create Cart Context for global state management
const CartContext = createContext();

// Custom hook to use cart context
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

// Cart Provider Component
export const CartProvider = ({ children }) => {
  // Load cart from localStorage on mount (for persistence)
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
    console.log('Cart updated:', cart); // Debug log for testing
  }, [cart]);

  /**
   * Add item to cart
   * If item exists, update quantity
   * If new item, add to cart
   */
  const addToCart = (product, quantity) => {
    console.log('Adding to cart:', product, 'Quantity:', quantity);
    
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      
      if (existingItem) {
        // Update quantity if item exists
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // Add new item
        return [...prevCart, { ...product, quantity }];
      }
    });
  };

  /**
   * Remove item from cart
   */
  const removeFromCart = (productId) => {
    console.log('Removing from cart:', productId);
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  /**
   * Update item quantity
   */
  const updateQuantity = (productId, newQuantity) => {
    console.log('Updating quantity:', productId, 'New quantity:', newQuantity);
    
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  /**
   * Clear entire cart
   */
  const clearCart = () => {
    console.log('Clearing cart');
    setCart([]);
  };

  /**
   * Get total price of all items in cart
   */
  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  /**
   * Get total number of items in cart
   */
  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const value = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice,
    getTotalItems
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
