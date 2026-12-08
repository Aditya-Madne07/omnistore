const FREE_DELIVERY_AT = 999;

function formatPrice(value) {
    return value.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    });
}

function Cart({
    isOpen,
    onClose,
    cart,
    total,
    onIncrease,
    onDecrease,
    onRemove,
    onClear,
}) {
    // Derived values: calculated from props on every render
    const remaining = Math.max(0, FREE_DELIVERY_AT - total);
    const progress = Math.min(100, (total / FREE_DELIVERY_AT) * 100);

    return (
        <>
            <div
                className={`cart-overlay ${isOpen ? "open" : ""}`}
                onClick={onClose}
            />

            <aside
                className={`cart-drawer ${isOpen ? "open" : ""}`}
                aria-hidden={!isOpen}
            >
                <div className="cart-head">
                    <h2>Your bag</h2>
                    <button className="cart-close" onClick={onClose} aria-label="Close bag">
                        ✕
                    </button>
                </div>

                {cart.length === 0 ? (
                    <div className="cart-empty">
                        <p className="cart-empty-title">Your bag is empty</p>
                        <p>Add something for your desk and it will show up here.</p>
                        <button className="btn" onClick={onClose}>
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
                                                onClick={() => onDecrease(item.id)}
                                                aria-label={`Decrease ${item.title}`}
                                            >
                                                −
                                            </button>
                                            <span>{item.qty}</span>
                                            <button
                                                onClick={() => onIncrease(item.id)}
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
                                            onClick={() => onRemove(item.id)}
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
                                <strong>{formatPrice(total)}</strong>
                            </div>
                            <button className="btn btn-full" disabled>
                                Checkout (coming in Week 4)
                            </button>
                            <button className="cart-clear" onClick={onClear}>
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