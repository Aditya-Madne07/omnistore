import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "deskcraft-cart";

// Reads the saved cart once. If anything goes wrong, start with an empty cart.
function loadCart() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
}

export function CartProvider({ children }) {
    // Passing a function to useState means it runs only on the first render
    const [cart, setCart] = useState(loadCart);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [toast, setToast] = useState(null);

    // Save the cart to localStorage every time it changes
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    }, [cart]);

    // ---------- Cart functions (always return a new array) ----------
    const addToCart = (product) => {
        setCart((prevCart) => {
            const existing = prevCart.find((item) => item.id === product.id);

            if (existing) {
                return prevCart.map((item) =>
                    item.id === product.id ? { ...item, qty: item.qty + 1 } : item
                );
            }

            return [
                ...prevCart,
                {
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    image: product.image,
                    qty: 1,
                },
            ];
        });

        setToast({ id: Date.now(), text: `${product.title} added to your bag` });
    };

    const increaseQty = (id) => {
        setCart((prevCart) =>
            prevCart.map((item) =>
                item.id === id ? { ...item, qty: item.qty + 1 } : item
            )
        );
    };

    const decreaseQty = (id) => {
        setCart((prevCart) =>
            prevCart
                .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
                .filter((item) => item.qty > 0)
        );
    };

    const removeFromCart = (id) => {
        setCart((prevCart) => prevCart.filter((item) => item.id !== id));
    };

    const clearCart = () => setCart([]);

    // ---------- Derived values ----------
    const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    const value = {
        cart,
        cartCount,
        cartTotal,
        addToCart,
        increaseQty,
        decreaseQty,
        removeFromCart,
        clearCart,
        isCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        toast,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// A small helper so components can write useCart() instead of useContext(CartContext)
export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used inside <CartProvider>");
    }
    return context;
}