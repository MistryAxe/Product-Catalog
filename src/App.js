import React, { useState, useEffect } from "react";
import "./App.css"; // Import global styles

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Fetch function
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(false);

      const response = await fetch("https://fakestoreapi.com/products");

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setProducts(data);
      setFilteredProducts(data);
    } catch (err) {
      console.error("Error fetching products:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  // Fetch on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  // Search filter
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter((product) =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  }, [searchQuery, products]);

  return (
    <div className="catalog-container">
      <h1 className="catalog-title">Product Catalog</h1>

      {/* Search Box */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            className="clear-btn"
          >
            Clear
          </button>
        )}
      </div>

      {/* Loading */}
      {loading && <div className="loading">⏳ Loading products...</div>}

      {/* Error */}
      {error && (
        <div className="error">
          ❌ Failed to load products.
          <br />
          <button onClick={fetchProducts} className="retry-btn">
            Retry
          </button>
        </div>
      )}

      {/* No results */}
      {!loading && !error && filteredProducts.length === 0 && searchQuery && (
        <div className="no-results">🔍 No products match "{searchQuery}"</div>
      )}

      {/* Product List */}
      {!loading && !error && filteredProducts.length > 0 && (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img src={product.image} alt={product.title} />
              </div>
              <h3 className="product-title">{product.title}</h3>
              <strong className="product-price">${product.price}</strong>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
