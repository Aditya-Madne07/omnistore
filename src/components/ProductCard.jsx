import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
    const { cart, addToCart } = useCart();

    const inCart = cart.find((item) => item.id === product.id);
    const inCartQty = inCart ? inCart.qty : 0;

    const formattedPrice = product.price.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    });

    return (
        <article className="product-card">
            <Link to={`/product/${product.id}`} className="product-media">
                {product.onSale && (
                    <span className="sale-badge">Sale −{product.discount}%</span>
                )}
                {inCartQty > 0 && <span className="in-bag-badge">In bag: {inCartQty}</span>}
                <img
                    src={product.image}
                    alt={product.title}
                    className="product-image"
                    loading="lazy"
                />
            </Link>
            <div className="product-info">
                <div className="card-meta">
                    <span className="product-category">{product.category}</span>
                    <span className="card-rating">★ {Number(product.rating).toFixed(1)}</span>
                </div>
                <h3 className="product-title">
                    <Link to={`/product/${product.id}`}>{product.title}</Link>
                </h3>
                <p className="product-tagline">{product.tagline}</p>
                <p className="product-price">{formattedPrice}</p>
                <button className="add-btn" onClick={() => addToCart(product)}>
                    Add to cart
                </button>
            </div>
        </article>
    );
}

export default ProductCard;