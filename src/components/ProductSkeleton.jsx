function ProductSkeleton({ count = 8 }) {
    return (
        <div className="product-grid" aria-busy="true">
            {Array.from({ length: count }, (_, i) => (
                <div className="product-card skeleton-card" key={i}>
                    <div className="skeleton skeleton-media" />
                    <div className="product-info">
                        <div className="skeleton skeleton-line short" />
                        <div className="skeleton skeleton-line" />
                        <div className="skeleton skeleton-line medium" />
                        <div className="skeleton skeleton-btn" />
                    </div>
                </div>
            ))}
        </div>
    );
}

export default ProductSkeleton;