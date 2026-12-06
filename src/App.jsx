import "./App.css";
import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";
import { products } from "./data/products";

function App() {
  return (
    <>
      <Header cartCount={0} />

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
            <span className="count">{products.length} products</span>
          </div>
          <ProductGrid products={products} />
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;