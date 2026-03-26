import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { simulateApiDelay } from '../utils/validation';
import '../styles/Home.css';

const Home = () => {
  const navigate = useNavigate();
  
  // State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPriceRange, setSelectedPriceRange] = useState('All');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Get unique categories
  const categories = ['All', ...new Set(products.map(p => p.category))];
  
  // Price ranges
  const priceRanges = [
    { label: 'All Prices', value: 'All' },
    { label: 'Under $30', value: '0-30' },
    { label: '$30 - $50', value: '30-50' },
    { label: '$50 - $100', value: '50-100' },
    { label: 'Over $100', value: '100+' }
  ];

  /**
   * Load products on mount
   */
  useEffect(() => {
    loadProducts();
  }, []);

  /**
   * Filter products when search query or filters change
   */
  useEffect(() => {
    filterProducts();
  }, [searchQuery, selectedCategory, selectedPriceRange]);

  /**
   * Simulate loading products from API
   */
  const loadProducts = async () => {
    console.log('Loading products...');
    setIsLoading(true);
    
    try {
      // Simulate API delay
      await simulateApiDelay(800);
      setFilteredProducts(products);
      console.log('Products loaded:', products.length);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Filter products by search query
   */
  const filterProducts = () => {
    let filtered = products;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filter by price range
    if (selectedPriceRange !== 'All') {
      filtered = filtered.filter(product => {
        const price = product.price;
        if (selectedPriceRange === '0-30') return price < 30;
        if (selectedPriceRange === '30-50') return price >= 30 && price < 50;
        if (selectedPriceRange === '50-100') return price >= 50 && price < 100;
        if (selectedPriceRange === '100+') return price >= 100;
        return true;
      });
    }

    // Filter by search query (supports both English and Arabic)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      // Normalize Arabic text: replace ة with ه for flexible matching
      const normalizedQuery = searchQuery.trim().replace(/ة/g, 'ه');
      
      filtered = filtered.filter(product => {
        // Normalize Arabic fields for comparison
        const normalizedNameAr = product.nameAr ? product.nameAr.replace(/ة/g, 'ه') : '';
        const normalizedCategoryAr = product.categoryAr ? product.categoryAr.replace(/ة/g, 'ه') : '';
        const normalizedSearchTerms = product.searchTermsAr ? product.searchTermsAr.replace(/ة/g, 'ه') : '';
        
        return product.name.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query) ||
          normalizedNameAr.includes(normalizedQuery) ||
          normalizedCategoryAr.includes(normalizedQuery) ||
          normalizedSearchTerms.includes(normalizedQuery);
      });
    }

    console.log('Filters:', { category: selectedCategory, price: selectedPriceRange, search: searchQuery, results: filtered.length });
    setFilteredProducts(filtered);
  };

  /**
   * Handle search input
   */
  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  /**
   * Handle category change
   */
  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
    console.log('Category changed to:', e.target.value);
  };

  /**
   * Handle price range change
   */
  const handlePriceChange = (e) => {
    setSelectedPriceRange(e.target.value);
    console.log('Price range changed to:', e.target.value);
  };

  /**
   * Navigate to product details
   */
  const handleViewDetails = (productId) => {
    console.log('Viewing product:', productId);
    navigate(`/product/${productId}`);
  };

  return (
    <div className="home-container">
      <div className="home-header">
        <h1>Our Collection</h1>
        <p>Discover the latest trends in fashion</p>
      </div>

      {/* Search Bar */}
      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder="ابحث عن المنتجات... | Search products..."
          value={searchQuery}
          onChange={handleSearch}
        />
        <span className="search-icon">🔍</span>
      </div>

      {/* Filters */}
      <div className="filters-container">
        <div className="filter-group">
          <label htmlFor="category">Category:</label>
          <select
            id="category"
            value={selectedCategory}
            onChange={handleCategoryChange}
            className="filter-select"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="price">Price Range:</label>
          <select
            id="price"
            value={selectedPriceRange}
            onChange={handlePriceChange}
            className="filter-select"
          >
            {priceRanges.map(range => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading products...</p>
        </div>
      )}

      {/* No Products Found */}
      {!isLoading && filteredProducts.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">📦</div>
          <h2>No products found</h2>
          <p>Try adjusting your search query</p>
          {searchQuery && (
            <button
              className="btn btn-primary"
              onClick={() => setSearchQuery('')}
            >
              Clear Search
            </button>
          )}
        </div>
      )}

      {/* Product Grid */}
      {!isLoading && filteredProducts.length > 0 && (
        <div className="products-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image-container">
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                />
              </div>
              
              <div className="product-info">
                <h3 className="product-name" title={product.name}>
                  {product.name}
                </h3>
                
                <p className="product-price">${product.price.toFixed(2)}</p>
                
                <button
                  className="btn btn-primary"
                  onClick={() => handleViewDetails(product.id)}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Results Count */}
      {!isLoading && filteredProducts.length > 0 && (
        <div className="results-count">
          Showing {filteredProducts.length} of {products.length} products
        </div>
      )}
    </div>
  );
};

export default Home;
