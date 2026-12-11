import { useState, useEffect } from "react";
import { Routes, Route, useLocation, useSearchParams } from "react-router-dom"; import "./App.css";
import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import ProductSkeleton from "./components/ProductSkeleton";
import Cart from "./components/Cart";
import Footer from "./components/Footer";
import ProductDetail from "./pages/ProductDetail";
import NotFound from "./pages/NotFound";
import { fetchDeskProducts } from "./utils/api";

function App() {
  // ---------- State ----------
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [toast, setToast] = useState(null);

  const { pathname, hash, search: queryString } = useLocation();
  const [searchParams] = useSearchParams();

  // ---------- Scroll to the top (or to #products) on every page change ----------
  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash, queryString]);

  // ---------- Apply ?category=... from header links ----------
  useEffect(() => {
    setActiveCategory(searchParams.get("category") || "All");
  }, [searchParams]);

  // ---------- Load products from the API ----------
  useEffect(() => {
    let ignore = false;

    setLoading(true);
    setError("");

    fetchDeskProducts()
      .then((data) => {
        if (!ignore) setProducts(data);
      })
      .catch((err) => {
        if (!ignore) setError(err.message || "Something went wrong");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  // ---------- Cart handlers (always return a new array) ----------
  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);

      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }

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

    setToast({ id: Date.now(), text: `${product.title} added to your bag` });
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
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemove = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const handleClearCart = () => setCart([]);

  // ---------- Derived values ----------
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const visibleProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "name") return a.title.localeCompare(b.title);
    return 0;
  });

  const handleResetFilters = () => {
    setSearch("");
    setActiveCategory("All");
    setSortBy("featured");
  };

  // ---------- The home page ----------
  const homePage = (
    <div className="page">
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
          {!loading && !error && (
            <span className="count">
              {visibleProducts.length} of {products.length} products
            </span>
          )}
        </div>

        {loading ? (
          <>
            <p className="loading-text">Loading products…</p>
            <ProductSkeleton count={8} />
          </>
        ) : error ? (
          <div className="error-box" role="alert">
            <p className="no-results-title">Couldn't load products</p>
            <p>We couldn't reach the store right now ({error}).</p>
            <button
              className="btn no-results-btn"
              onClick={() => setReloadKey((key) => key + 1)}
            >
              Try again
            </button>
          </div>
        ) : (
          <>
            <div className="chips">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`chip ${activeCategory === category ? "active" : ""}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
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

              <select
                className="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to high</option>
                <option value="price-desc">Price: High to low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>

            {visibleProducts.length === 0 ? (
              <div className="no-results">
                <p className="no-results-title">No products found</p>
                <p>Nothing matches your search or filter. Try something else.</p>
                <button className="btn no-results-btn" onClick={handleResetFilters}>
                  Reset filters
                </button>
              </div>
            ) : (
              <ProductGrid
                products={visibleProducts}
                onAddToCart={handleAddToCart}
                cart={cart}
              />
            )}
          </>
        )}
      </section>
    </div>
  );

  return (
    <>
      <Header cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />

      <main>
        <Routes>
          <Route path="/" element={homePage} />
          <Route
            path="/product/:id"
            element={<ProductDetail onAddToCart={handleAddToCart} />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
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

      {toast && (
        <div key={toast.id} className="toast" role="status">
          <span className="toast-tick">✓</span>
          {toast.text}
        </div>
      )}

      <Footer />
    </>
  );
}

export default App;