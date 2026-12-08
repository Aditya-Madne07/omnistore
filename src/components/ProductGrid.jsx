import ProductCard from "./ProductCard";

function ProductGrid({ products, onAddToCart, cart }) {
    return (
        <div className="product-grid">
            {products.map((product) => {
                const inCart = cart.find((item) => item.id === product.id);
                return (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onAddToCart={onAddToCart}
                        inCartQty={inCart ? inCart.qty : 0}
                    />
                );
            })}
        </div>
    );
}

export default ProductGrid;