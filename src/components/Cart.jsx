import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const FREE_DELIVERY_AT = 999;

function formatPrice(value) {
    return value.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    });
}

function Cart() {
    const {
        cart,
        cartTotal,
        isCartOpen,
        closeCart,
        increaseQty,
        decreaseQty,
        removeFromCart,
        clearCart,
    } = useCart();

    // Derived values: calculated on every render
    const remaining = Math.max(0, FREE_DELIVERY_AT - cartTotal);
    const progress = Math.min(100, (cartTotal / FREE_DELIVERY_AT) * 100);

    return (
        <>
            <div
                className={`cart-overlay ${isCartOpen ? "open" : ""}`}
                onClick={closeCart}
            />

            <aside
                className={`cart-drawer ${isCartOpen ? "open" : ""}`}
                aria-hidden={!isCartOpen}
            >
                <div className="cart-head">
                    <h2>Your bag</h2>
                    <button className="cart-close" onClick={closeCart} aria-label="Close bag">
                        ✕
                    </button>
                </div>

                {cart.length === 0 ? (
                    <div className="cart-empty">
                        <p className="cart-empty-title">Your bag is empty</p>
                        <p>Add something for your desk and it will show up here.</p>
                        <button className="btn" onClick={closeCart}>
                            Keep shopping
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="delivery">
                            <p>
                                {remaining === 0
                                    ? "You've unlocked free delivery 🎉"
                                    : `Add ${formatPrice(remaining)} more for free delivery`}
                            </p>
                            <div className="delivery-track">
                                <div
                                    className="delivery-fill"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                        </div>

                        <ul className="cart-list">
                            {cart.map((item) => (
                                <li key={item.id} className="cart-item">
                                    <img src={item.image} alt={item.title} />
                                    <div className="cart-item-body">
                                        <p className="cart-item-title">{item.title}</p>
                                        <p className="cart-item-price">{formatPrice(item.price)}</p>

                                        <div className="qty">
                                            <button
                                                onClick={() => decreaseQty(item.id)}
                                                aria-label={`Decrease ${item.title}`}
                                            >
                                                −
                                            </button>
                                            <span>{item.qty}</span>
                                            <button
                                                onClick={() => increaseQty(item.id)}
                                                aria-label={`Increase ${item.title}`}
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>

                                    <div className="cart-item-side">
                                        <p className="cart-item-subtotal">
                                            {formatPrice(item.price * item.qty)}
                                        </p>
                                        <button
                                            className="cart-remove"
                                            onClick={() => removeFromCart(item.id)}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>

                        <div className="cart-foot">
                            <div className="cart-total">
                                <span>Total</span>
                                <strong>{formatPrice(cartTotal)}</strong>
                            </div>
                            <Link to="/checkout" className="btn btn-full" onClick={closeCart}>
                                Checkout
                            </Link>
                            <button className="cart-clear" onClick={clearCart}>
                                Clear bag
                            </button>
                        </div>
                    </>
                )}
            </aside>
        </>
    );
}

export default Cart;