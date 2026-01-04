import { useState, useEffect, useCallback } from 'react';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import SearchAndFilter from './components/SearchAndFilter';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('ecommerce-cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    sort: 'none'
  });

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://dummyjson.com/products?limit=50');
        const data = await response.json();
        setProducts(data.products);
        setError(null);
      } catch (err) {
        setError('Failed to load products. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('ecommerce-cart', JSON.stringify(cart));
  }, [cart]);

  // Filter and sort products
  const filteredProducts = useCallback(() => {
    let result = [...products];

    // Search by name
    if (filters.search) {
      result = result.filter(product =>
        product.title.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    // Filter by category
    if (filters.category) {
      result = result.filter(product => product.category === filters.category);
    }

    // Sort by price
    if (filters.sort === 'low-to-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (filters.sort === 'high-to-low') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, filters]);

  const displayedProducts = filteredProducts();

  // Get unique categories
  const categories = [...new Set(products.map(p => p.category))];

  const handleAddToCart = (product) => {
    const stock = Math.floor(product.stock || product.quantity || 100);
    const cartItem = cart.find(item => item.id === product.id);

    if (cartItem) {
      if (cartItem.quantity < stock) {
        setCart(cart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ));
      }
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const handleRemoveFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const handleUpdateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId);
    } else {
      const product = products.find(p => p.id === productId);
      const stock = Math.floor(product.stock || product.quantity || 100);

      if (quantity > stock) return;

      setCart(cart.map(item =>
        item.id === productId
          ? { ...item, quantity }
          : item
      ));
    }
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      category: '',
      sort: 'none'
    });
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>E-Commerce Store</h1>
      </header>

      <div className="app-container">
        <main className="main-content">
          <SearchAndFilter
            filters={filters}
            setFilters={setFilters}
            categories={categories}
            onClearFilters={handleClearFilters}
          />

          {loading && <div className="loading">Loading products...</div>}
          {error && <div className="error">{error}</div>}

          {!loading && !error && displayedProducts.length === 0 && (
            <div className="empty-state">
              <p>No products found. Try adjusting your filters.</p>
            </div>
          )}

          {!loading && !error && displayedProducts.length > 0 && (
            <ProductList
              products={displayedProducts}
              cart={cart}
              onAddToCart={handleAddToCart}
            />
          )}
        </main>

        <aside className="sidebar">
          <Cart
            cart={cart}
            onRemoveFromCart={handleRemoveFromCart}
            onUpdateQuantity={handleUpdateQuantity}
          />
        </aside>
      </div>
    </div>
  );
}

export default App;
