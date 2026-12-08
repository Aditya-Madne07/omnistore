import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";
import { products } from "./data/products";
import Cart from "./components/Cart";

function App() {
  // Each cart item looks like { id, title, price, image, qty }
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [search, setSearch] = useState("");

  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);

      if (existing) {
        // Already in the bag: make a new array with qty + 1 for that item
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }

      // New item: make a new array with the item added at the end
      return [
        ...prevCart,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          qty: 1,
        },
      ];
    });
  };

  const handleIncrease = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const handleDecrease = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty > 0) // qty 0 removes the item
    );
  };

  const handleRemove = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const handleClearCart = () => setCart([]);

  // Derived values: calculated on every render, never stored in state
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  // Derived value: recalculated on every render, never stored in state
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <>
      <Header cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />

      <main>
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-text">
              <span className="eyebrow">Desk setup essentials</span>
              <h2 className="hero-title">
                Better desk.
                <br />
                <span className="hero-title-accent">Better days.</span>
              </h2>
              <p className="hero-copy">
                Lamps, organisers, mats and more. Considered gear that keeps
                your workspace calm, tidy and ready for focus.
              </p>
              <a href="#products" className="btn">
                Shop the collection
              </a>
            </div>
            <div className="hero-media">
              <img src="/images/desk-organiser.jpg" alt="A tidy wooden desk setup" />
            </div>
          </div>
        </section>

        <section className="trust">
          <div className="trust-inner">
            <span>Fast dispatch</span>
            <span>Secure checkout</span>
            <span>Easy 7-day returns</span>
            <span>Made for daily use</span>
          </div>
        </section>

        <section className="container" id="products">
          <div className="section-head">
            <div>
              <span className="eyebrow">The collection</span>
              <h2 className="section-title">The desk edit</h2>
            </div>
            <span className="count">
              {filteredProducts.length} of {products.length} products
            </span>
          </div>

          <div className="toolbar">
            <div className="search">
              <input
                type="text"
                placeholder="Search products, e.g. lamp"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search products"
              />
              {search && (
                <button
                  className="search-clear"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="no-results">
              <p className="no-results-title">No products found</p>
              <p>Nothing matches "{search}". Try a different word.</p>
              <button className="btn no-results-btn" onClick={() => setSearch("")}>
                Clear search
              </button>
            </div>
          ) : (
            <ProductGrid
              products={filteredProducts}
              onAddToCart={handleAddToCart}
              cart={cart}
            />
          )}
        </section>
      </main>
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        total={cartTotal}
        onIncrease={handleIncrease}
        onDecrease={handleDecrease}
        onRemove={handleRemove}
        onClear={handleClearCart}
      />
      <Footer />
    </>
  );
}

export default App;