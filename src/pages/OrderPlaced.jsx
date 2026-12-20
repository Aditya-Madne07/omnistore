import { useState } from "react";
import { Link } from "react-router-dom";

const inr = (value) =>
    value.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    });

function loadOrder() {
    try {
        return JSON.parse(localStorage.getItem("deskcraft-last-order"));
    } catch {
        return null;
    }
}

function OrderPlaced() {
    const [order] = useState(loadOrder);

    if (!order) {
        return (
            <section className="notfound page">
                <p className="notfound-code">?</p>
                <h2 className="section-title">No recent order</h2>
                <p>There's no order to show yet.</p>
                <Link to="/" className="btn">
                    Back to the shop
                </Link>
            </section>
        );
    }

    // Derived: estimated delivery is 4 days after the order
    const eta = new Date(order.placedAt);
    eta.setDate(eta.getDate() + 4);
    const etaText = eta.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
    });

    return (
        <section className="placed page">
            <div className="placed-tick">✓</div>
            <span className="eyebrow">Thank you, {order.customer.name.split(" ")[0]}</span>
            <h1 className="section-title">Order placed</h1>
            <p className="placed-number">
                Order number <strong>{order.number}</strong>
            </p>
            <p className="checkout-note">
                Practice order: nothing was charged and nothing will be shipped.
            </p>

            <div className="placed-card">
                <div className="placed-meta">
                    <div>
                        <span>Estimated delivery</span>
                        <strong>{etaText}</strong>
                    </div>
                    <div>
                        <span>Delivering to</span>
                        <strong>
                            {order.customer.address}, {order.customer.pincode}
                        </strong>
                    </div>
                    <div>
                        <span>Phone</span>
                        <strong>{order.customer.phone}</strong>
                    </div>
                </div>

                <ul className="summary-list">
                    {order.items.map((item) => (
                        <li key={item.id} className="summary-item">
                            <div className="summary-thumb">
                                <img src={item.image} alt="" />
                                <span>{item.qty}</span>
                            </div>
                            <p>{item.title}</p>
                            <strong>{inr(item.price * item.qty)}</strong>
                        </li>
                    ))}
                </ul>

                <div className="summary-rows">
                    <div>
                        <span>Subtotal</span>
                        <span>{inr(order.subtotal)}</span>
                    </div>
                    {order.discount > 0 && (
                        <div className="discount-row">
                            <span>Discount ({order.coupon})</span>
                            <span>−{inr(order.discount)}</span>
                        </div>
                    )}
                    <div>
                        <span>Delivery</span>
                        <span>{order.delivery === 0 ? "Free" : inr(order.delivery)}</span>
                    </div>
                    <div className="grand">
                        <span>Total</span>
                        <strong>{inr(order.total)}</strong>
                    </div>
                </div>
            </div>

            <Link to="/" className="btn">
                Continue shopping
            </Link>
        </section>
    );
}

export default OrderPlaced;