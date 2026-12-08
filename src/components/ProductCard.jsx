function ProductCard({ product, onAddToCart, inCartQty = 0 }) {
    const formattedPrice = product.price.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    });

    return (
        <article className="product-card">
            <div className="product-media">
                {product.onSale && <span className="sale-badge">Sale</span>}
                {inCartQty > 0 && <span className="in-bag-badge">In bag: {inCartQty}</span>}
                <img
                    src={product.image}
                    alt={product.title}
                    className="product-image"
                    loading="lazy"
                />
            </div>
            <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3 className="product-title">{product.title}</h3>
                <p className="product-tagline">{product.tagline}</p>
                <p className="product-price">{formattedPrice}</p>
                <button className="add-btn" onClick={() => onAddToCart(product)}>
                    Add to cart
                </button>
            </div>
        </article>
    );
}

export default ProductCard;