import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { API, USD_TO_INR, prettify, normalizeProduct } from "../utils/api";
import NotFound from "./NotFound";
import ProductCard from "../components/ProductCard";

const inr = (value) =>
    value.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    });

function Stars({ rating }) {
    const filled = Math.round(rating);
    return (
        <span className="stars" aria-label={`${rating} out of 5`}>
            {"★".repeat(filled)}
            {"☆".repeat(5 - filled)}
        </span>
    );
}

function ProductDetail({ onAddToCart }) {
    const { id } = useParams(); // reads :id from the URL

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [notFound, setNotFound] = useState(false);
    const [reloadKey, setReloadKey] = useState(0);
    const [activeImage, setActiveImage] = useState(0);
    const [qty, setQty] = useState(1);
    const [related, setRelated] = useState([]);

    useEffect(() => {
        let ignore = false;

        setLoading(true);
        setError("");
        setNotFound(false);
        setActiveImage(0);
        setQty(1);

        fetch(`${API}/products/${id}`)
            .then((res) => {
                if (res.status === 404) throw new Error("NOT_FOUND");
                if (!res.ok) throw new Error(`Server replied with ${res.status}`);
                return res.json();
            })
            .then((data) => {
                if (!ignore) setProduct(data);
            })
            .catch((err) => {
                if (ignore) return;
                if (err.message === "NOT_FOUND") setNotFound(true);
                else setError(err.message || "Something went wrong");
            })
            .finally(() => {
                if (!ignore) setLoading(false);
            });

        return () => {
            ignore = true;
        };
    }, [id, reloadKey]);
    // Load "You may also like" once the main product is known
    useEffect(() => {
        if (!product) return;
        let ignore = false;

        fetch(`${API}/products/category/${product.category}?limit=5`)
            .then((res) => (res.ok ? res.json() : { products: [] }))
            .then((data) => {
                if (ignore) return;
                const others = data.products
                    .filter((p) => p.id !== product.id)
                    .slice(0, 4)
                    .map(normalizeProduct);
                setRelated(others);
            })
            .catch(() => {
                if (!ignore) setRelated([]);
            });

        return () => {
            ignore = true;
        };
    }, [product]);

    if (loading) {
        return (
            <section className="detail page" aria-busy="true">
                <div className="detail-grid">
                    <div className="skeleton detail-skel-media" />
                    <div>
                        <div className="skeleton skeleton-line short" />
                        <div className="skeleton skeleton-line" style={{ height: 40 }} />
                        <div className="skeleton skeleton-line medium" />
                        <div className="skeleton skeleton-line" style={{ height: 90 }} />
                    </div>
                </div>
                <p className="loading-text">Loading product…</p>
            </section>
        );
    }

    if (notFound) {
        return <NotFound message="We couldn't find that product." />;
    }

    if (error) {
        return (
            <section className="detail page">
                <div className="error-box" role="alert">
                    <p className="no-results-title">Couldn't load this product</p>
                    <p>Something went wrong ({error}).</p>
                    <button
                        className="btn no-results-btn"
                        onClick={() => setReloadKey((key) => key + 1)}
                    >
                        Try again
                    </button>
                </div>
            </section>
        );
    }

    // ---------- Derived values ----------
    const price = Math.round(product.price * USD_TO_INR);
    const discount = Math.round(product.discountPercentage || 0);
    const originalPrice = Math.round(price / (1 - discount / 100));
    const images = product.images?.length ? product.images : [product.thumbnail];
    const outOfStock = product.stock === 0;
    const lowStock = product.stock > 0 && product.stock <= 10;

    const handleAdd = () => {
        const item = normalizeProduct(product);
        for (let i = 0; i < qty; i++) onAddToCart(item);
    };

    return (
        <section className="detail page">
            <nav className="crumbs" aria-label="Breadcrumb">
                <Link to="/">Home</Link>
                <span>/</span>
                <span>{prettify(product.category)}</span>
                <span>/</span>
                <strong>{product.title}</strong>
            </nav>

            <div className="detail-grid">
                <div className="gallery">
                    <div className="gallery-main">
                        <img src={images[activeImage]} alt={product.title} />
                    </div>
                    {images.length > 1 && (
                        <div className="thumbs">
                            {images.map((src, index) => (
                                <button
                                    key={src}
                                    className={`thumb ${index === activeImage ? "active" : ""}`}
                                    onClick={() => setActiveImage(index)}
                                    aria-label={`Show image ${index + 1}`}
                                >
                                    <img src={src} alt="" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <div className="detail-info">
                    <span className="eyebrow">
                        {prettify(product.category)}
                        {product.brand ? ` · ${product.brand}` : ""}
                    </span>
                    <h1 className="detail-title">{product.title}</h1>

                    <div className="rating-row">
                        <Stars rating={product.rating} />
                        <span>
                            {Number(product.rating).toFixed(1)} · {product.reviews?.length || 0} reviews
                        </span>
                    </div>

                    <div className="price-row">
                        <span className="price-now">{inr(price)}</span>
                        {discount > 0 && (
                            <>
                                <span className="price-was">{inr(originalPrice)}</span>
                                <span className="discount-pill">−{discount}%</span>
                            </>
                        )}
                    </div>

                    <p className="detail-desc">{product.description}</p>

                    <p className={`stock ${outOfStock ? "out" : lowStock ? "low" : ""}`}>
                        {outOfStock
                            ? "Out of stock"
                            : lowStock
                                ? `Only ${product.stock} left`
                                : `In stock · ${product.stock} available`}
                    </p>

                    <div className="buy-row">
                        <div className="qty">
                            <button
                                onClick={() => setQty((q) => Math.max(1, q - 1))}
                                aria-label="Decrease quantity"
                            >
                                −
                            </button>
                            <span>{qty}</span>
                            <button
                                onClick={() => setQty((q) => q + 1)}
                                aria-label="Increase quantity"
                            >
                                +
                            </button>
                        </div>
                        <button
                            className="btn buy-btn"
                            onClick={handleAdd}
                            disabled={outOfStock}
                        >
                            Add {qty} to bag · {inr(price * qty)}
                        </button>
                    </div>

                    <div className="info-list">
                        <div className="info-row">
                            <span>Shipping</span>
                            <strong>{product.shippingInformation}</strong>
                        </div>
                        <div className="info-row">
                            <span>Warranty</span>
                            <strong>{product.warrantyInformation}</strong>
                        </div>
                        <div className="info-row">
                            <span>Returns</span>
                            <strong>{product.returnPolicy}</strong>
                        </div>
                    </div>

                    {product.tags?.length > 0 && (
                        <div className="tag-row">
                            {product.tags.map((tag) => (
                                <span className="tag" key={tag}>
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {product.reviews?.length > 0 && (
                <div className="reviews">
                    <span className="eyebrow">Customer reviews</span>
                    <h2 className="section-title">What people say</h2>
                    <div className="reviews-grid">
                        {product.reviews.map((review) => (
                            <article className="review" key={review.reviewerEmail + review.date}>
                                <div className="review-head">
                                    <strong>{review.reviewerName}</strong>
                                    <Stars rating={review.rating} />
                                </div>
                                <p>{review.comment}</p>
                                <small>
                                    {new Date(review.date).toLocaleDateString("en-IN", {
                                        day: "numeric",
                                        month: "short",
                                        year: "numeric",
                                    })}
                                </small>
                            </article>
                        ))}
                    </div>
                </div>
            )}

            {related.length > 0 && (
                <div className="related">
                    <span className="eyebrow">Keep browsing</span>
                    <h2 className="section-title">You may also like</h2>
                    <div className="product-grid related-grid">
                        {related.map((item) => (
                            <ProductCard
                                key={item.id}
                                product={item}
                                onAddToCart={onAddToCart}
                            />
                        ))}
                    </div>
                </div>
            )}

            <div className="sticky-bar">
                <div>
                    <p className="sticky-title">{product.title}</p>
                    <p className="sticky-price">{inr(price)}</p>
                </div>
                <button className="btn" onClick={handleAdd} disabled={outOfStock}>
                    Add to bag
                </button>
            </div>
        </section>
    );
}

export default ProductDetail;