function ProductCard({ product }) {
    const formattedPrice = product.price.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    });

    return (
        <article className="product-card">
            <div className="product-media">
                {product.onSale && <span className="sale-badge">Sale</span>}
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
            </div>
        </article>
    );
}

export default ProductCard;