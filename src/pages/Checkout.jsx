import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const COUPON_CODE = "SKILLME10";
const FREE_DELIVERY_AT = 999;
const DELIVERY_FEE = 99;

const inr = (value) =>
    value.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    });

const emptyForm = { name: "", phone: "", address: "", pincode: "" };

// Returns an object with one message per invalid field
function validate(form) {
    const errors = {};

    if (!form.name.trim()) errors.name = "Please enter your full name";
    else if (form.name.trim().length < 2) errors.name = "That name looks too short";

    if (!form.phone) errors.phone = "Please enter your phone number";
    else if (!/^\d{10}$/.test(form.phone))
        errors.phone = "Phone number must be exactly 10 digits";

    if (!form.address.trim()) errors.address = "Please enter your delivery address";
    else if (form.address.trim().length < 10)
        errors.address = "Please add a fuller address (house, street, area)";

    if (!form.pincode) errors.pincode = "Please enter your pincode";
    else if (!/^\d{6}$/.test(form.pincode))
        errors.pincode = "Pincode must be exactly 6 digits";

    return errors;
}

function Field({ id, label, error, children }) {
    return (
        <div className={`field ${error ? "has-error" : ""}`}>
            <label htmlFor={id}>{label}</label>
            {children}
            {error && (
                <p className="field-error" role="alert">
                    {error}
                </p>
            )}
        </div>
    );
}

function Checkout() {
    const { cart, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();

    const [form, setForm] = useState(emptyForm);
    const [errors, setErrors] = useState({});
    const [couponInput, setCouponInput] = useState("");
    const [coupon, setCoupon] = useState("");
    const [couponMsg, setCouponMsg] = useState("");

    // ---------- Derived values ----------
    const discount = coupon ? Math.round(cartTotal * 0.1) : 0;
    const delivery = cartTotal >= FREE_DELIVERY_AT ? 0 : DELIVERY_FEE;
    const grandTotal = cartTotal - discount + delivery;

    // ---------- Handlers ----------
    const handleChange = (e) => {
        const { name, value } = e.target;

        // Phone and pincode accept digits only
        const cleaned =
            name === "phone" || name === "pincode" ? value.replace(/\D/g, "") : value;

        setForm((prev) => ({ ...prev, [name]: cleaned }));

        // Clear that field's error as soon as the person starts fixing it
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const applyCoupon = () => {
        if (couponInput.trim().toUpperCase() === COUPON_CODE) {
            setCoupon(COUPON_CODE);
            setCouponMsg("");
        } else {
            setCoupon("");
            setCouponMsg("That code isn't valid. Try SKILLME10.");
        }
    };

    const removeCoupon = () => {
        setCoupon("");
        setCouponInput("");
        setCouponMsg("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const found = validate(form);
        setErrors(found);

        if (Object.keys(found).length > 0) {
            // Jump to the first field that needs attention
            const firstBad = ["name", "phone", "address", "pincode"].find((k) => found[k]);
            document.getElementById(firstBad)?.focus();
            return;
        }

        const order = {
            number: "DC-" + Math.floor(100000 + Math.random() * 900000),
            placedAt: new Date().toISOString(),
            customer: {
                name: form.name.trim(),
                phone: form.phone,
                address: form.address.trim(),
                pincode: form.pincode,
            },
            items: cart,
            subtotal: cartTotal,
            discount,
            delivery,
            total: grandTotal,
            coupon,
        };

        try {
            localStorage.setItem("deskcraft-last-order", JSON.stringify(order));
        } catch {
            // If storage is blocked, the order page will show a friendly message
        }

        clearCart();
        navigate("/order-placed");
    };

    // ---------- Empty bag ----------
    if (cart.length === 0) {
        return (
            <section className="checkout page">
                <div className="no-results">
                    <p className="no-results-title">Your bag is empty</p>
                    <p>Add something to your bag before checking out.</p>
                    <Link to="/" className="btn no-results-btn">
                        Browse products
                    </Link>
                </div>
            </section>
        );
    }

    return (
        <section className="checkout page">
            <nav className="crumbs" aria-label="Breadcrumb">
                <Link to="/">Home</Link>
                <span>/</span>
                <strong>Checkout</strong>
            </nav>

            <h1 className="section-title">Checkout</h1>
            <p className="checkout-note">
                This is a practice store. No real payment is taken.
            </p>

            <div className="checkout-grid">
                <form id="checkout-form" className="checkout-form" onSubmit={handleSubmit} noValidate>
                    <h2 className="form-heading">Delivery details</h2>

                    <Field id="name" label="Full name" error={errors.name}>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            placeholder="e.g. Aditya Madne"
                            value={form.name}
                            onChange={handleChange}
                        />
                    </Field>

                    <Field id="phone" label="Phone number" error={errors.phone}>
                        <input
                            id="phone"
                            name="phone"
                            type="tel"
                            inputMode="numeric"
                            autoComplete="tel"
                            maxLength={10}
                            placeholder="10-digit mobile number"
                            value={form.phone}
                            onChange={handleChange}
                        />
                    </Field>

                    <Field id="address" label="Delivery address" error={errors.address}>
                        <textarea
                            id="address"
                            name="address"
                            rows={3}
                            autoComplete="street-address"
                            placeholder="House no., street, area, city"
                            value={form.address}
                            onChange={handleChange}
                        />
                    </Field>

                    <Field id="pincode" label="Pincode" error={errors.pincode}>
                        <input
                            id="pincode"
                            name="pincode"
                            type="text"
                            inputMode="numeric"
                            autoComplete="postal-code"
                            maxLength={6}
                            placeholder="6-digit pincode"
                            value={form.pincode}
                            onChange={handleChange}
                        />
                    </Field>
                </form>

                <aside className="summary">
                    <h2 className="form-heading">Order summary</h2>

                    <ul className="summary-list">
                        {cart.map((item) => (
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

                    <div className="coupon">
                        {coupon ? (
                            <div className="coupon-applied">
                                <span>✓ {coupon} applied (10% off)</span>
                                <button type="button" onClick={removeCoupon}>
                                    Remove
                                </button>
                            </div>
                        ) : (
                            <>
                                <div className="coupon-row">
                                    <input
                                        type="text"
                                        placeholder="Coupon code"
                                        value={couponInput}
                                        onChange={(e) => setCouponInput(e.target.value)}
                                        aria-label="Coupon code"
                                    />
                                    <button type="button" onClick={applyCoupon}>
                                        Apply
                                    </button>
                                </div>
                                {couponMsg && <p className="field-error">{couponMsg}</p>}
                            </>
                        )}
                    </div>

                    <div className="summary-rows">
                        <div>
                            <span>Subtotal</span>
                            <span>{inr(cartTotal)}</span>
                        </div>
                        {discount > 0 && (
                            <div className="discount-row">
                                <span>Discount</span>
                                <span>−{inr(discount)}</span>
                            </div>
                        )}
                        <div>
                            <span>Delivery</span>
                            <span>{delivery === 0 ? "Free" : inr(delivery)}</span>
                        </div>
                        <div className="grand">
                            <span>Total</span>
                            <strong>{inr(grandTotal)}</strong>
                        </div>
                    </div>

                    <button
                        type="submit"
                        form="checkout-form"
                        className="btn btn-full place-btn"
                    >
                        Place order · {inr(grandTotal)}
                    </button>
                </aside>
            </div>
        </section>
    );
}

export default Checkout;